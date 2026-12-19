import * as child_process from 'child_process';
import * as crypto from 'crypto';
import * as fs from 'fs';
import type * as http from 'http';
import * as os from 'os';
import * as path from 'path';
import { addressKey, originAllowed } from '../romhacks';

export const MAX_SAVE_SIZE = 24 * 1024 * 1024;
export const MAX_PLAN_SIZE = 2 * 1024 * 1024;
const BODY_MILLIS = 120 * 1000;
const READ_MILLIS = 30 * 1000;
const WRITE_MILLIS = 110 * 1000;
const WINDOW_MILLIS = 10 * 60 * 1000;
const REQUESTS_PER_WINDOW = 30;
const MAX_TRACKED_ADDRESSES = 5000;
const MAX_RUNNING = 3;
const MAX_INCOMING = 8;
const NOT_SET_UP = 'Save files are not set up on this server yet.';
const BUSY = 'The server is busy with other save files. Try again in a minute.';
const UNREADABLE = 'That save file could not be read.';
const BWRAP = '/usr/bin/bwrap';
const SAVE_FILE = 'save.bin';
const PLAN_FILE = 'plan.json';
const OUT_FILE = 'out.bin';

const TOOL = process.env.PHNN_SAVETOOL || path.resolve(__dirname, '../../..', 'config/save-tools/savetool');

const recent = new Map<string, number[]>();
const incoming = new Set<string>();
let running = 0;

function send(res: http.ServerResponse, status: number, body: string) {
	res.writeHead(status, {
		'Content-Type': 'application/json; charset=utf-8',
		'Access-Control-Allow-Origin': '*',
		'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
		'Access-Control-Allow-Headers': 'Content-Type',
		'Cache-Control': 'no-store',
	});
	res.end(body);
}

function refuse(res: http.ServerResponse, status: number, error: string, code?: string) {
	send(res, status, JSON.stringify({ error, code }));
}

function allowed(key: string): string | null {
	const now = Date.now();
	const times = (recent.get(key) || []).filter(time => now - time < WINDOW_MILLIS);
	if (times.length >= REQUESTS_PER_WINDOW) return 'Too many save files from this address. Try again in a few minutes.';
	if (incoming.has(key)) return 'Another save file from this address is still arriving. Wait for it to finish.';
	if (incoming.size >= MAX_INCOMING) return BUSY;
	if (!recent.has(key) && recent.size >= MAX_TRACKED_ADDRESSES) {
		for (const [other, stamps] of recent) {
			if (!stamps.length || now - stamps[stamps.length - 1] >= WINDOW_MILLIS) recent.delete(other);
		}
		if (recent.size >= MAX_TRACKED_ADDRESSES) return BUSY;
	}
	times.push(now);
	recent.delete(key);
	recent.set(key, times);
	return null;
}

function saveName(req: http.IncomingMessage): string {
	const raw = new URLSearchParams((req.url || '').split('?').slice(1).join('?')).get('name') || '';
	const base = raw.split(/[\\/]/).pop() || '';
	const clean = base.replace(/[^A-Za-z0-9 ._()[\]-]/g, '').replace(/^[ .-]+/, '').slice(0, 80);
	return clean || 'save';
}

const SCRATCH_PREFIX = 'phnn-save-';
const STALE_MILLIS = 15 * 60 * 1000;

function scratch(): string {
	return fs.mkdtempSync(path.join(os.tmpdir(), `${SCRATCH_PREFIX}${process.pid}-${crypto.randomBytes(6).toString('hex')}-`));
}

function sweep() {
	try {
		const now = Date.now();
		for (const entry of fs.readdirSync(os.tmpdir())) {
			if (!entry.startsWith(SCRATCH_PREFIX)) continue;
			const dir = path.join(os.tmpdir(), entry);
			try {
				const stat = fs.lstatSync(dir);
				if (stat.isDirectory() && now - stat.mtimeMs > STALE_MILLIS) fs.rmSync(dir, { recursive: true, force: true });
			} catch {}
		}
	} catch {}
}

sweep();
setInterval(sweep, STALE_MILLIS).unref();

function toolReady(): boolean {
	return fs.existsSync(TOOL) && fs.existsSync(BWRAP);
}

function runTool(dir: string, args: string[], millis: number, done: (result: AnyObject) => void) {
	running++;
	child_process.execFile(BWRAP, [
		'--unshare-all', '--die-with-parent', '--new-session',
		'--ro-bind', '/usr', '/usr', '--ro-bind', '/lib', '/lib', '--ro-bind', '/lib64', '/lib64',
		'--ro-bind', fs.realpathSync(path.dirname(TOOL)), '/tool', '--bind', dir, '/work',
		'--proc', '/proc', '--dev', '/dev', '--tmpfs', '/tmp', '--chdir', '/work',
		`/tool/${path.basename(TOOL)}`, ...args,
	], {
		maxBuffer: 64 * 1024 * 1024, timeout: millis, killSignal: 'SIGKILL',
		env: {
			HOME: '/tmp', DOTNET_gcServer: '0', DOTNET_GCHeapHardLimit: '0x60000000', DOTNET_TieredPGO: '0',
			DOTNET_EnableDiagnostics: '0', DOTNET_CLI_TELEMETRY_OPTOUT: '1',
		},
	}, (err, stdout) => {
		running--;
		let result: AnyObject = {};
		try {
			result = JSON.parse(stdout);
		} catch {}
		if (!result || typeof result !== 'object' || Array.isArray(result) || (!result.error && !result.game)) {
			result = { error: err?.killed ? 'That save file took too long to read.' : UNREADABLE };
		} else if (result.code === 'CRASH') {
			result = { error: UNREADABLE };
		}
		done(result);
	});
}

type ScratchFiles = { [name: string]: Buffer | string };

function withScratch(res: http.ServerResponse, files: ScratchFiles, run: (dir: string, finish: () => void) => void) {
	if (running >= MAX_RUNNING) {
		refuse(res, 429, BUSY);
		return;
	}
	let dir = '';
	const finish = () => {
		if (dir) fs.rmSync(dir, { recursive: true, force: true });
	};
	try {
		dir = scratch();
		for (const name in files) fs.writeFileSync(path.join(dir, name), files[name], { mode: 0o600 });
		run(dir, finish);
	} catch {
		finish();
		if (!res.headersSent) refuse(res, 500, UNREADABLE);
	}
}

type BodyDone = (body: Buffer) => void;

function readBody(req: http.IncomingMessage, res: http.ServerResponse, key: string, limit: number, done: BodyDone) {
	incoming.add(key);
	const chunks: Buffer[] = [];
	let size = 0;
	let settled = false;
	const settle = () => {
		if (settled) return false;
		settled = true;
		clearTimeout(deadline);
		incoming.delete(key);
		return true;
	};
	const fail = (status: number, error: string) => {
		if (!settle()) return;
		if (!res.headersSent) refuse(res, status, error);
		req.destroy();
	};
	const deadline = setTimeout(() => fail(408, 'The save file took too long to arrive.'), BODY_MILLIS);
	req.on('data', (chunk: Buffer) => {
		size += chunk.length;
		if (size > limit) {
			fail(413, 'That file is too large to be a save file.');
			return;
		}
		chunks.push(chunk);
	});
	req.on('close', () => {
		if (!req.complete) fail(400, 'The save file did not arrive.');
	});
	req.on('end', () => {
		if (!settle()) return;
		done(Buffer.concat(chunks));
	});
}

function begin(req: http.IncomingMessage, res: http.ServerResponse): string | null {
	if (!originAllowed(req)) {
		req.resume();
		refuse(res, 403, 'Save files can only be sent from this site.');
		return null;
	}
	if (!toolReady()) {
		req.resume();
		refuse(res, 503, NOT_SET_UP, 'NOT_SET_UP');
		return null;
	}
	const key = addressKey(req);
	const refusal = running >= MAX_RUNNING ? BUSY : allowed(key);
	if (refusal) {
		req.resume();
		refuse(res, 429, refusal);
		return null;
	}
	return key;
}

export function handleRequest(req: http.IncomingMessage, res: http.ServerResponse): boolean {
	const url = (req.url || '').split('?')[0];
	if (!url.startsWith('/saves/')) return false;
	if (req.method === 'OPTIONS') {
		req.resume();
		send(res, 204, '');
		return true;
	}
	if (req.method === 'POST' && url === '/saves/read') {
		const key = begin(req, res);
		if (!key) return true;
		const name = saveName(req);
		readBody(req, res, key, MAX_SAVE_SIZE, body => {
			if (!body.length) {
				refuse(res, 400, 'That file is empty.');
				return;
			}
			withScratch(res, { [SAVE_FILE]: body }, (dir, finish) => {
				runTool(dir, ['read', `/work/${SAVE_FILE}`, name], READ_MILLIS, result => {
					finish();
					send(res, result.error ? 400 : 200, JSON.stringify(result));
				});
			});
		});
		return true;
	}
	if (req.method === 'POST' && url === '/saves/write') {
		const key = begin(req, res);
		if (!key) return true;
		const name = saveName(req);
		readBody(req, res, key, MAX_SAVE_SIZE + MAX_PLAN_SIZE + 4, body => {
			const planLength = body.length >= 4 ? body.readUInt32LE(0) : 0;
			if (!planLength || planLength > MAX_PLAN_SIZE || body.length <= 4 + planLength) {
				refuse(res, 400, 'That request was not a save file and a list of what to write.');
				return;
			}
			let plan: AnyObject | null = null;
			try {
				plan = JSON.parse(body.subarray(4, 4 + planLength).toString('utf8'));
			} catch {}
			if (!plan || typeof plan !== 'object' || Array.isArray(plan)) {
				refuse(res, 400, 'That request was not a save file and a list of what to write.');
				return;
			}
			const files = { [SAVE_FILE]: body.subarray(4 + planLength), [PLAN_FILE]: JSON.stringify(plan) };
			withScratch(res, files, (dir, finish) => {
				const args = ['write', `/work/${SAVE_FILE}`, `/work/${PLAN_FILE}`, `/work/${OUT_FILE}`, name];
				runTool(dir, args, WRITE_MILLIS, result => {
					let save = '';
					if (!result.error) {
						try {
							const out = path.join(dir, OUT_FILE);
							const stat = fs.lstatSync(out);
							if (!stat.isFile() || stat.size > MAX_SAVE_SIZE * 2) throw new Error('bad output');
							save = fs.readFileSync(out).toString('base64');
						} catch {
							result = { error: 'The save file could not be written.' };
						}
					}
					finish();
					if (result.error) {
						send(res, 400, JSON.stringify(result));
					} else {
						send(res, 200, `${JSON.stringify(result).slice(0, -1)},"save":"${save}"}`);
					}
				});
			});
		});
		return true;
	}
	req.resume();
	refuse(res, 404, 'Not found.');
	return true;
}
