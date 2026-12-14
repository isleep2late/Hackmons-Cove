import * as fs from 'fs';
import { importPatch, lastImportWasFresh } from './index';

try {
	const hack = importPatch(fs.readFileSync(process.argv[2]), process.argv[3] || '');
	process.stdout.write(JSON.stringify({ sha256: hack.sha256, fresh: lastImportWasFresh() }));
} catch (e: any) {
	process.stdout.write(JSON.stringify({ error: String(e?.message || e), code: e?.code, bases: e?.bases }));
}
process.exit(0);
