interface SaveFileSets { text: string; count: number; name?: string; index?: number }
interface SaveFileInfo {
	game: string; kind: string; generation: number; trainer: string; hasParty: boolean;
	boxCount: number; boxSlotCount: number; teamKind: string; teamCount: number;
	party: SaveFileSets; battleTeams: SaveFileSets[]; boxes: SaveFileSets[]; eggsSkipped: number;
	unnerf: boolean; unnerfApplies: boolean; unnerfWhy: string;
}
interface SaveFileTeam { name: string; format: string; packed: string; isBox: boolean; folder: string }

const SaveFiles = new class {
	readonly maxSize = 24 * 1024 * 1024;
	readonly extensions = [
		'sav', 'dsv', 'srm', 'gci', 'bin', 'dat', 'bak', 'main', 'sa1', 'sa2', 'fla', 'n64', 'eep', 'raw', 'gcs', 'sps',
	];
	root: HTMLElement | null = null;
	file: File | null = null;
	bytes: Uint8Array | null = null;
	info: SaveFileInfo | null = null;
	busy = false;
	message = '';
	error = '';
	boxRows = 1;
	notes: string[] = [];
	kept: { [name: string]: string } = {};
	keptMode = 'legal';
	understood = false;
	unnerf = false;

	looksLikeSave(file: File | null | undefined): boolean {
		if (!file || file.size < 0x2000 || file.size > this.maxSize) return false;
		if (file.type && /^(image|text|video|audio)\//.test(file.type)) return false;
		const name = file.name.toLowerCase();
		const dot = name.lastIndexOf('.');
		if (dot < 0) return true;
		const ext = name.slice(dot + 1);
		return this.extensions.includes(ext) || /^\d+$/.test(ext) || name.includes('.main') || name.includes('.sav');
	}

	serverUrl(): string {
		const hacks = (window as any).RomHacks;
		if (hacks?.serverUrl) return hacks.serverUrl();
		return location.origin;
	}

	escape(text: string | number | null | undefined): string {
		return `${text ?? ''}`.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
	}

	count(value: unknown): number {
		const number = Math.floor(Number(value));
		return number > 0 && number < 100000 ? number : 0;
	}

	cleanName(text: string | null | undefined): string {
		return `${text ?? ''}`.replace(/[^\P{C}]|[|[\]/\\]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 60);
	}

	cleanSets(text: string | null | undefined): string {
		return `${text ?? ''}`.replace(/\r/g, '').replace(/[^\P{C}\n]|[|\]]/gu, ' ');
	}

	tidy(result: any): SaveFileInfo {
		const sets = (entry: any): SaveFileSets => ({
			text: this.cleanSets(entry?.text), count: this.count(entry?.count), name: this.cleanName(entry?.name),
		});
		const list = (entries: any): SaveFileSets[] => (Array.isArray(entries) ? entries.slice(0, 200).map(sets) : []);
		const gens: { [kind: string]: number } = {
			stadium1: 1, stadium2: 2, spaceworld: 2, colosseum: 3, xd: 3, rsbox: 3, pbr: 4, lgpe: 7, swsh: 8, bdsp: 8, la: 8, sv: 9, za: 9,
		};
		const kind = `${result?.kind ?? ''}`.replace(/[^a-z0-9]/g, '');
		const generation = this.count(result?.generation);
		return {
			game: this.cleanName(result?.game) || 'Pokémon', kind,
			generation: gens[kind] || (generation >= 1 && generation <= 9 ? generation : 9),
			trainer: this.cleanName(result?.trainer), hasParty: !!result?.hasParty,
			boxCount: Math.min(this.count(result?.boxCount), 200), boxSlotCount: this.count(result?.boxSlotCount),
			teamKind: `${result?.teamKind ?? ''}`.replace(/[^a-z]/g, ''), teamCount: Math.min(this.count(result?.teamCount), 12),
			party: sets(result?.party), battleTeams: list(result?.battleTeams), boxes: list(result?.boxes),
			eggsSkipped: this.count(result?.eggsSkipped),
			unnerf: result?.unnerf === true, unnerfApplies: result?.unnerfApplies === true,
			unnerfWhy: `${result?.unnerfWhy ?? ''}`.replace(/[^\P{C}]/gu, ' ').slice(0, 120),
		};
	}

	formatFor(info: SaveFileInfo): string {
		if (info.kind === 'spaceworld') return 'gen2spaceworlddisguises';
		if (info.generation === 1) {
			const all = [info.party, ...info.battleTeams, ...info.boxes];
			if (all.some(entry => /^(Sprite|Types|Status): /m.test(entry.text))) return 'gen1disguises';
		}
		return `gen${info.generation}purehackmons`;
	}

	teams(): SaveFileTeam[] {
		const w = window as any;
		if (w.PS?.teams?.list) {
			return w.PS.teams.list.map((team: any) => ({
				name: team.name, format: team.format, packed: team.packedTeam || '', isBox: !!team.isBox, folder: team.folder || '',
			}));
		}
		if (w.Storage?.teams) {
			return w.Storage.teams.map((team: any) => ({
				name: team.name, format: team.format, packed: typeof team.team === 'string' ? team.team : w.Storage.packTeam(team.team),
				isBox: team.capacity > 6, folder: team.folder || '',
			}));
		}
		return [];
	}

	addTeams(list: SaveFileTeam[]) {
		const w = window as any;
		if (w.PS?.teams?.push) {
			for (const team of list) {
				w.PS.teams.push({
					name: team.name, format: team.format, folder: team.folder, packedTeam: team.packed,
					iconCache: null, key: '', isBox: team.isBox,
				});
			}
			w.PS.teams.save();
			w.PS.update?.();
			return;
		}
		if (w.Storage?.teams) {
			for (const team of list) {
				w.Storage.teams.push({
					name: team.name, format: team.format, team: team.packed, capacity: team.isBox ? 24 : 6,
					folder: team.folder, iconCache: '',
				});
			}
			w.Storage.saveTeams();
			w.app?.rooms?.teambuilder?.update?.();
		}
	}

	statusCode(word: string): string {
		const codes: { [word: string]: string } = {
			burn: 'brn', paralysis: 'par', sleep: 'slp', poison: 'psn', toxic: 'tox', freeze: 'frz',
			brn: 'brn', par: 'par', slp: 'slp', psn: 'psn', tox: 'tox', frz: 'frz',
		};
		return codes[word.toLowerCase().replace(/[^a-z]/g, '')] || '';
	}

	statusWord(code: string): string {
		const words: { [code: string]: string } = {
			brn: 'Burn', par: 'Paralysis', slp: 'Sleep', psn: 'Poison', tox: 'Poison', frz: 'Freeze',
		};
		return words[code] || '';
	}

	pack(text: string): string {
		const teams = (window as any).Teams;
		const sets: any[] = teams.import(text);
		const blocks = text.split(/\n[ \t]*\n/).filter(block => block.trim());
		if (blocks.length === sets.length) {
			blocks.forEach((block, i) => {
				for (const line of block.split('\n')) {
					if (line.startsWith('Sprite: ')) {
						const disguise = line.slice(8).replace(/[^\p{L}\p{N} .'’:%-]/gu, '').trim().slice(0, 30);
						if (disguise) sets[i].disguise = disguise;
					} else if (line.startsWith('Types: ')) {
						const types = line.slice(7).split('/').map(type => type.replace(/[^A-Za-z?]/g, '')).filter(Boolean).slice(0, 2);
						if (types.length) sets[i].phType = types.join('/');
					} else if (line.startsWith('Status: ')) {
						const status = this.statusCode(line.slice(8).split('/')[0]);
						if (status) sets[i].startStatus = status;
					}
				}
			});
		}
		return teams.pack(sets);
	}

	exportText(packed: string): string {
		const teams = (window as any).Teams;
		if (!packed) return '';
		const sets: any[] = teams.unpack(packed) || [];
		return sets.map(set => {
			let text: string = teams.export([set]).trim();
			if (set.disguise) text += `\nSprite: ${set.disguise}`;
			if (set.phType) text += `\nTypes: ${`${set.phType}`.split('/').join(' / ')}`;
			const status = this.statusWord(`${set.startStatus || ''}`.split('/')[0]);
			if (status) text += `\nStatus: ${status}`;
			return text;
		}).join('\n\n');
	}

	open(file?: File | null) {
		this.close();
		this.file = null;
		this.bytes = null;
		this.info = null;
		this.message = '';
		this.error = '';
		this.boxRows = 1;
		this.notes = [];
		this.kept = {};
		this.keptMode = 'legal';
		this.understood = false;
		this.unnerf = false;
		const root = document.createElement('div');
		root.className = 'ps-overlay phnn-savefiles';
		root.style.position = 'fixed';
		root.style.zIndex = '1000';
		root.addEventListener('click', ev => {
			if (ev.target === root && !this.busy) this.close();
		});
		root.addEventListener('dragover', ev => ev.preventDefault());
		root.addEventListener('drop', ev => {
			ev.preventDefault();
			ev.stopPropagation();
			const dropped = ev.dataTransfer?.files?.[0];
			if (dropped && !this.busy) void this.load(dropped);
		});
		document.body.appendChild(root);
		this.root = root;
		this.render();
		if (file) void this.load(file);
	}

	close() {
		this.root?.remove();
		this.root = null;
	}

	async load(file: File) {
		this.error = '';
		this.message = '';
		this.info = null;
		if (file.size > this.maxSize) {
			this.error = 'That file is too large to be a save file.';
			this.render();
			return;
		}
		this.busy = true;
		this.file = file;
		this.render();
		try {
			this.bytes = new Uint8Array(await file.arrayBuffer());
			const response = await fetch(`${this.serverUrl()}/saves/read?name=${encodeURIComponent(file.name)}`, {
				method: 'POST', headers: { 'Content-Type': 'application/octet-stream' }, body: file,
			});
			const result = await response.json();
			if (!response.ok || result.error) throw new Error(result.error || 'That save file could not be read.');
			this.info = this.tidy(result);
			this.unnerf = this.info.unnerf;
		} catch (err: any) {
			this.error = err?.message || 'That save file could not be read.';
			this.file = null;
			this.bytes = null;
		}
		this.busy = false;
		this.render();
	}

	importAll() {
		const info = this.info;
		const root = this.root;
		if (!info || !root) return;
		const want = (name: string) => root.querySelector<HTMLInputElement>(`input[name=${name}]`)?.checked;
		const format = this.formatFor(info);
		const short = info.game.replace(/^Pokémon /, '');
		const folder = this.cleanName(`${short} save (${info.trainer || 'no name'})`);
		const list: SaveFileTeam[] = [];
		try {
			if (want('party') && info.party.count) {
				list.push({ name: `${short} party`, format, folder, isBox: false, packed: this.pack(info.party.text) });
			}
			if (want('teams')) {
				for (const team of info.battleTeams) {
					if (!team.count) continue;
					const name = `${short} ${team.name || 'Battle Team'}`;
					list.push({ name, format, folder, isBox: false, packed: this.pack(team.text) });
				}
			}
			if (want('boxes')) {
				for (const box of info.boxes) {
					if (!box.count) continue;
					list.push({ name: `${short} ${box.name || 'Box'}`, format, folder, isBox: true, packed: this.pack(box.text) });
				}
			}
		} catch {
			this.error = 'Some Pokémon in that save could not be turned into teams.';
			this.render();
			return;
		}
		if (!list.length) {
			this.error = 'There was nothing to import with those boxes ticked.';
			this.render();
			return;
		}
		this.addTeams(list);
		const teams = list.filter(team => !team.isBox).length;
		const boxes = list.length - teams;
		this.error = '';
		this.message = `Imported ${teams} team${teams === 1 ? '' : 's'} and ${boxes} box${boxes === 1 ? '' : 'es'} ` +
			`into the folder "${folder}".`;
		this.render();
	}

	async exportAll() {
		const info = this.info;
		const root = this.root;
		if (!info || !root || !this.bytes || !this.file || this.busy) return;
		const teams = this.teams();
		const value = (name: string) => root.querySelector<HTMLSelectElement>(`[name="${name}"]`)?.value || '';
		const textOf = (name: string) => {
			const index = value(name);
			return index === '' ? '' : this.exportText(teams[Number(index)]?.packed || '');
		};
		const mode = root.querySelector<HTMLInputElement>('input[name=mode]:checked')?.value || 'legal';
		const plan: any = { mode, party: textOf('party-team') || null, battleTeams: [], boxes: [] };
		if (info.unnerfApplies) plan.unnerf = !!root.querySelector<HTMLInputElement>('input[name=unnerf]')?.checked;
		const losses: string[] = [];
		if (plan.party) losses.push('- Your whole party is replaced.');
		for (let i = 0; i < info.teamCount; i++) {
			const text = textOf(`battle-team-${i}`);
			if (!text) continue;
			plan.battleTeams.push({ index: i, text });
			losses.push(info.teamKind === 'box' ? '- Your whole Battle Box is replaced.' : `- Battle Team ${i + 1} is replaced.`);
		}
		for (let i = 0; i < this.boxRows; i++) {
			const text = textOf(`box-team-${i}`);
			if (!text) continue;
			const index = Number(value(`box-target-${i}`));
			const how = value(`box-how-${i}`) === 'fill' ? 'fill' : 'replace';
			plan.boxes.push({ index, how, text });
			const label = `Box ${index + 1}${info.boxes[index]?.name ? ` (${info.boxes[index].name})` : ''}`;
			const effect = how === 'fill' ? 'only its empty slots are filled.' : 'EVERY Pokémon in it is replaced.';
			losses.push(`- ${label}: ${effect}`);
		}
		if (!plan.party && !plan.battleTeams.length && !plan.boxes.length) {
			this.error = 'Pick at least one team or box to write into the save.';
			this.message = '';
			this.render();
			return;
		}
		if (!root.querySelector<HTMLInputElement>('input[name=understood]')?.checked) {
			this.error = 'Tick the box under the warning first, to say you have a backup of your save.';
			this.message = '';
			this.render();
			return;
		}
		if (!confirm('DESTRUCTIVE: THIS WILL RESULT IN LOST POKÉMON FROM YOUR SAVE.\n\n' + losses.join('\n') +
			'\n\nThe Pokémon that were in those slots are gone from the save you get back, and this cannot be undone. ' +
			'Your original file on your device is not touched, so keep it as your backup.\n\nWrite the save?')) return;
		this.busy = true;
		this.error = '';
		this.message = '';
		this.render();
		try {
			const planBytes = new TextEncoder().encode(JSON.stringify(plan));
			const body = new Uint8Array(4 + planBytes.length + this.bytes.length);
			new DataView(body.buffer).setUint32(0, planBytes.length, true);
			body.set(planBytes, 4);
			body.set(this.bytes, 4 + planBytes.length);
			const response = await fetch(`${this.serverUrl()}/saves/write?name=${encodeURIComponent(this.file.name)}`, {
				method: 'POST', headers: { 'Content-Type': 'application/octet-stream' }, body: new Blob([body.buffer]),
			});
			const result = await response.json();
			if (!response.ok || result.error || typeof result.save !== 'string' || !result.save) {
				throw new Error(result.error || 'The save file could not be written.');
			}
			const binary = atob(result.save);
			const out = new Uint8Array(binary.length);
			for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
			const link = document.createElement('a');
			link.href = URL.createObjectURL(new Blob([out.buffer], { type: 'application/octet-stream' }));
			link.download = this.file.name;
			document.body.appendChild(link);
			link.click();
			link.remove();
			setTimeout(() => URL.revokeObjectURL(link.href), 60000);
			let summary = `Wrote ${result.written} Pokémon. Your browser is downloading the new save as "${this.file.name}".`;
			if (mode !== 'maxhax') summary += ` ${result.legal} came out fully legal and ${result.notLegal} did not.`;
			if (result.events) summary += ` ${result.events} used an event's own trainer details.`;
			this.message = summary;
			this.notes = Array.isArray(result.notes) ? result.notes : [];
		} catch (err: any) {
			this.error = err?.message || 'The save file could not be written.';
		}
		this.busy = false;
		this.render();
	}
	teamOptions(teams: SaveFileTeam[], boxes: boolean | null, none: string): string {
		let buf = `<option value="">${this.escape(none)}</option>`;
		teams.forEach((team, i) => {
			if (!team.packed) return;
			if (boxes !== null && team.isBox !== boxes) return;
			const label = `${team.isBox ? '[Box] ' : ''}${team.folder ? team.folder + '/' : ''}${team.name} [${team.format}]`;
			buf += `<option value="${i}">${this.escape(label)}</option>`;
		});
		return buf;
	}

	remember() {
		const root = this.root;
		if (!root) return;
		root.querySelectorAll('select').forEach(select => {
			this.kept[select.name] = select.value;
		});
		const mode = root.querySelector<HTMLInputElement>('input[name=mode]:checked')?.value;
		if (mode === 'legal' || mode === 'ribbons' || mode === 'maxhax') this.keptMode = mode;
		const understood = root.querySelector<HTMLInputElement>('input[name=understood]');
		if (understood) this.understood = understood.checked;
		const unnerf = root.querySelector<HTMLInputElement>('input[name=unnerf]');
		if (unnerf) this.unnerf = unnerf.checked;
	}

	render() {
		const root = this.root;
		if (!root) return;
		this.remember();
		const info = this.info;
		const esc = (text: string | number | null | undefined) => this.escape(text);
		let buf = '<div class="ps-popup" style="max-width:560px;margin-top:40px">';
		buf += '<p style="float:right;margin:0"><button class="button" name="close"><i class="fa fa-times"></i> Close</button></p>';
		buf += '<h3>Game save file</h3>';
		if (this.error) buf += `<p class="error">${esc(this.error)}</p>`;
		if (this.message) buf += `<p><strong>${esc(this.message)}</strong></p>`;
		if (this.message && this.notes.length) {
			buf += '<details><summary>Notes on individual Pokémon</summary><ul>';
			for (const note of this.notes) buf += `<li>${esc(note)}</li>`;
			buf += '</ul></details>';
		}
		if (this.busy) {
			buf += `<p><i class="fa fa-spinner fa-spin"></i> Working on ${esc(this.file?.name || 'the save file')}...</p></div>`;
			root.innerHTML = buf;
			this.bind();
			return;
		}
		if (!info) {
			buf += '<p>Drop a save file here, or pick one. The game is worked out from the file.</p>';
			buf += '<p><input type="file" name="savefile" /></p>';
			buf += '<p><small>Main series games from Generation 1 to 9, Let\'s Go, Brilliant Diamond and Shining Pearl, ' +
				'the Legends games, Stadium, Colosseum, XD, Battle Revolution and the SpaceWorld \'97 demo. ' +
				'ROM hack saves are not supported. ' +
				'The file is read by this server and is not kept.</small></p></div>';
			root.innerHTML = buf;
			this.bind();
			return;
		}
		const boxed = info.boxes.reduce((sum, box) => sum + box.count, 0);
		const filled = info.boxes.filter(box => box.count).length;
		const teamsFound = info.battleTeams.filter(team => team.count).length;
		buf += `<p><strong>${esc(info.game)}</strong>, trainer ${esc(info.trainer || '(no name)')} ` +
			`<small>(${esc(this.file?.name)})</small></p>`;
		buf += `<p>Party: ${info.party.count}. Battle teams: ${teamsFound}. ` +
			`PC: ${boxed} Pokémon in ${filled} of ${info.boxCount} boxes.` +
			(info.eggsSkipped ? ` ${info.eggsSkipped} egg${info.eggsSkipped === 1 ? ' is' : 's are'} left out.` : '') + '</p>';
		buf += '<p><button class="button" name="another">Use a different save file</button></p>';

		buf += '<hr /><h3>Import into the teambuilder</h3>';
		buf += `<p><label><input type="checkbox" name="party" checked /> Party as a team</label><br />`;
		if (info.teamCount) {
			buf += `<label><input type="checkbox" name="teams" checked /> Battle Box and Battle Teams as teams</label><br />`;
		}
		buf += `<label><input type="checkbox" name="boxes" checked /> PC boxes as boxes (empty ones are skipped)</label></p>`;
		buf += `<p><button class="button big" name="import"><strong>Import</strong></button> ` +
			`<small>Teams are made for ${esc(this.formatFor(info))}; change the format afterwards if you like.</small></p>`;

		const teams = this.teams();
		buf += '<hr /><h3>Export teams into this save</h3>';
		buf += '<div class="error" style="border:2px solid #c22;border-radius:6px;padding:6px 10px;margin:8px 0">' +
			'<p style="margin:4px 0"><strong><i class="fa fa-exclamation-triangle"></i> THIS IS A DESTRUCTIVE FEATURE AND WILL ' +
			'RESULT IN LOST POKÉMON FROM YOUR SAVE.</strong></p>' +
			'<p style="margin:4px 0">Whatever is already in the party, Battle Box, Battle Teams or box slots you write to is ' +
			'overwritten in the save you get back, and it cannot be undone. Keep a copy of your original save file.</p>' +
			'<p style="margin:4px 0"><label><input type="checkbox" name="understood" /> I have a backup of my original save ' +
			'and understand the Pokémon in those slots will be lost.</label></p></div>';
		if (info.hasParty) {
			buf += `<p><label>Party: <select name="party-team" class="button">` +
				`${this.teamOptions(teams, false, '(leave the party alone)')}</select></label></p>`;
		}
		for (let i = 0; i < info.teamCount; i++) {
			const label = info.teamKind === 'box' ? 'Battle Box' : `Battle Team ${i + 1}`;
			buf += `<p><label>${label}: <select name="battle-team-${i}" class="button">` +
				`${this.teamOptions(teams, false, '(leave it alone)')}</select></label></p>`;
		}
		if (info.teamKind === 'pointers') {
			buf += '<p><small>In this game a Battle Team is made of Pokémon in the PC, so each one is also placed in an ' +
				'empty PC slot, starting from the last box.</small></p>';
		}
		if (info.boxCount) {
			let targets = '';
			info.boxes.forEach((box, i) => {
				targets += `<option value="${i}">${esc(`${i + 1}: ${box.name || 'Box'} (${box.count}/${info.boxSlotCount})`)}</option>`;
			});
			for (let i = 0; i < this.boxRows; i++) {
				buf += `<p>PC: <select name="box-team-${i}" class="button">${this.teamOptions(teams, null, '(nothing)')}</select> ` +
					`into <select name="box-target-${i}" class="button">${targets}</select> ` +
					`<select name="box-how-${i}" class="button"><option value="replace">replacing the whole box</option>` +
					`<option value="fill">in its empty slots only</option></select></p>`;
			}
			buf += '<p><button class="button" name="morebox"><i class="fa fa-plus"></i> Another box</button> ' +
				`<small>A box in this game holds ${info.boxSlotCount}.</small></p>`;
		}
		buf += '<p><label><input type="radio" name="mode" value="legal" checked /> <strong>As legal as possible.</strong> ' +
			'Your trainer is the original trainer. No ribbons, no Pokérus. Shiny only when the set is shiny. A Pokémon that ' +
			'only exists as an event, or whose moves only that event has, gets that event\'s trainer details and nothing more.' +
			'</label></p>';
		buf += '<p><label><input type="radio" name="mode" value="ribbons" /> <strong>Legal, with everything maxed.</strong> ' +
			'The same, plus Pokérus, top friendship, top contest stats, memories, and every ribbon it can hold while staying ' +
			'legal.</label></p>';
		buf += '<p><label><input type="radio" name="mode" value="maxhax" /> <strong>MAX HAX.</strong> Everything shiny, ' +
			'Pokérus, top stats and EVs, and every ribbon and mark there is, legal or not.</label></p>';
		if (info.unnerfApplies) {
			buf += '<p><label><input type="checkbox" name="unnerf" /> <strong>This save is from an Un-Nerfed (UNC) game.</strong> ' +
				'Keeps levels above 100, up to 255, and lets EVs go past 510 in total. Leave it off for an unpatched game, where ' +
				'levels above 100 are written as 100.' +
				(info.unnerf ? ` <em>Ticked for you: ${esc(info.unnerfWhy || 'this save looks Un-Nerfed.')}</em>` : '') +
				'</label></p>';
		}
		buf += '<p><button class="button big" name="export"><strong>Write and download the save</strong></button></p>';
		buf += '</div>';

		this.remember();
		root.innerHTML = buf;
		root.querySelectorAll('select').forEach(select => {
			if (this.kept[select.name] !== undefined) select.value = this.kept[select.name];
		});
		const radio = root.querySelector<HTMLInputElement>(`input[name=mode][value=${this.keptMode}]`);
		if (radio) radio.checked = true;
		const understood = root.querySelector<HTMLInputElement>('input[name=understood]');
		if (understood) understood.checked = this.understood;
		const unnerf = root.querySelector<HTMLInputElement>('input[name=unnerf]');
		if (unnerf) unnerf.checked = this.unnerf;
		this.bind();
	}

	bind() {
		const root = this.root;
		if (!root) return;
		const on = (name: string, handler: () => void) => {
			root.querySelector(`button[name=${name}]`)?.addEventListener('click', ev => {
				ev.preventDefault();
				handler();
			});
		};
		on('close', () => {
			if (!this.busy) this.close();
		});
		on('another', () => this.open());
		on('import', () => this.importAll());
		on('export', () => void this.exportAll());
		on('morebox', () => {
			this.boxRows = Math.min(this.boxRows + 1, 40);
			this.render();
		});
		const input = root.querySelector<HTMLInputElement>('input[name=savefile]');
		input?.addEventListener('change', () => {
			const file = input.files?.[0];
			if (file) void this.load(file);
		});
	}
};

(window as any).SaveFiles = SaveFiles;
