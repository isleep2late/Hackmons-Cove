/**
 * Teams
 * Pokemon Showdown - http://pokemonshowdown.com/
 *
 * Functions for converting and generating teams.
 *
 * @license MIT
 */

import { Dex, toID } from './dex';
import { splitMoveSuffix } from './move-suffix';
import type { PRNG, PRNGSeed } from './prng';

interface ExportOptions {
	hideStats?: boolean;
	removeNicknames?: boolean | ((nickname: string) => string | null);
	useStatPoints?: boolean;
}

export interface PokemonSet {
	/**
	 * Nickname. Should be identical to its base species if not specified
	 * by the player, e.g. "Minior".
	 */
	name: string;
	/**
	 * Species name (including forme if applicable), e.g. "Minior-Red".
	 * This should always be converted to an id before use.
	 */
	species: string;
	/**
	 * This can be an id, e.g. "whiteherb" or a full name, e.g. "White Herb".
	 * This should always be converted to an id before use.
	 */
	item: string;
	/**
	 * This can be an id, e.g. "shieldsdown" or a full name,
	 * e.g. "Shields Down".
	 * This should always be converted to an id before use.
	 */
	ability: string;
	/**
	 * Each move can be an id, e.g. "shellsmash" or a full name,
	 * e.g. "Shell Smash"
	 * These should always be converted to ids before use.
	 */
	moves: string[];
	/**
	 * This can be an id, e.g. "adamant" or a full name, e.g. "Adamant".
	 * This should always be converted to an id before use.
	 */
	nature: string;
	gender: string;
	/**
	 * Effort Values, used in stat calculation.
	 * These must be between 0 and 255, inclusive.
	 *
	 * Also used to store AVs for Let's Go and Stat Points for Champions
	 */
	evs: StatsTable;
	/**
	 * Individual Values, used in stat calculation.
	 * These must be between 0 and 31, inclusive.
	 *
	 * These are also used as DVs, or determinant values, in Gens
	 * 1 and 2, which are represented as even numbers from 0 to 30.
	 *
	 * In Gen 2-6, these must match the Hidden Power type.
	 *
	 * In Gen 7+, Bottle Caps means these can either match the
	 * Hidden Power type or 31.
	 */
	ivs: StatsTable;
	/**
	 * This is usually between 1 and 100, inclusive,
	 * but the simulator supports levels up to 9999 for testing purposes.
	 */
	level: number;
	/**
	 * While having no direct competitive effect, certain Pokemon cannot
	 * be legally obtained as shiny, either as a whole or with certain
	 * event-only abilities or moves.
	 */
	shiny?: boolean;
	/**
	 * This is technically "Friendship", but the community calls this
	 * "Happiness".
	 *
	 * It's used to calculate the power of the moves Return and Frustration.
	 * This value must be between 0 and 255, inclusive.
	 */
	happiness?: number;
	/**
	 * The pokeball this Pokemon is in. Like shininess, this property
	 * has no direct competitive effects, but has implications for
	 * event legality. For example, any Rayquaza that knows V-Create
	 * must be sent out from a Cherish Ball.
	 *
	 * TODO: actually support this in the validator, switching animations,
	 * and the teambuilder.
	 */
	pokeball?: string;
	/**
	 * Hidden Power type. Optional in older gens, but used in Gen 7+
	 * because `ivs` contain post-Battle-Cap values.
	 */
	hpType?: string;
	/**
	 * Dynamax Level. Affects the amount of HP gained when Dynamaxed.
	 * This value must be between 0 and 10, inclusive.
	 */
	dynamaxLevel?: number;
	gigantamax?: boolean;
	/**
	 * Tera Type
	 */
	teraType?: string;
	phType?: string;
	disguise?: string;
	startStatus?: string;
	startHp?: number;
	phAbilities?: string;
	phItems?: string;
	phStats?: Partial<StatsTable>;
	/**
	 * Custom Disguises only: the species' own base stats, overridden per set (0-255).
	 * EVs, IVs, level and nature are applied on top of these, so unlike `phStats` -
	 * which replaces the FINAL stat and therefore wins over this - a base stat here
	 * still goes through the normal stat formula.
	 */
	phBaseStats?: Partial<StatsTable>;
}

export const Teams = new class Teams {
	pack(team: PokemonSet[] | null): string {
		if (!team) return '';

		function getIv(ivs: StatsTable, s: keyof StatsTable): string {
			return ivs[s] === 31 || ivs[s] === undefined ? '' : ivs[s].toString();
		}

		let buf = '';
		for (const set of team) {
			if (buf) buf += ']';

			// name
			buf += (set.name || set.species);

			// species
			const id = this.packName(set.species || set.name);
			buf += `|${this.packName(set.name || set.species) === id ? '' : id}`;

			// item
			buf += `|${this.packName(set.item)}`;

			// ability
			buf += `|${this.packName(set.ability)}`;

			// moves
			buf += '|' + set.moves.map(this.packMoveName).join(',');

			// nature
			buf += `|${set.nature || ''}`;

			// evs
			let evs = '|';
			if (set.evs) {
				evs = `|${set.evs['hp'] || ''},${set.evs['atk'] || ''},${set.evs['def'] || ''},` +
					`${set.evs['spa'] || ''},${set.evs['spd'] || ''},${set.evs['spe'] || ''}`;
			}
			if (evs === '|,,,,,') {
				buf += '|';
			} else {
				buf += evs;
			}

			// gender
			if (set.gender) {
				buf += `|${set.gender}`;
			} else {
				buf += '|';
			}

			// ivs
			let ivs = '|';
			if (set.ivs) {
				ivs = `|${getIv(set.ivs, 'hp')},${getIv(set.ivs, 'atk')},${getIv(set.ivs, 'def')},` +
					`${getIv(set.ivs, 'spa')},${getIv(set.ivs, 'spd')},${getIv(set.ivs, 'spe')}`;
			}
			if (ivs === '|,,,,,') {
				buf += '|';
			} else {
				buf += ivs;
			}

			// shiny
			if (set.shiny) {
				buf += '|S';
			} else {
				buf += '|';
			}

			// level
			if (set.level && set.level !== 100) {
				buf += `|${set.level}`;
			} else {
				buf += '|';
			}

			// happiness
			if (set.happiness !== undefined && set.happiness !== 255) {
				buf += `|${set.happiness}`;
			} else {
				buf += '|';
			}

			if (set.pokeball || set.hpType || set.gigantamax ||
				(set.dynamaxLevel !== undefined && set.dynamaxLevel !== 10) || set.teraType ||
				set.phType || set.disguise || set.startStatus || set.startHp !== undefined || set.phAbilities || set.phItems ||
				set.phStats || set.phBaseStats) {
				buf += `,${set.hpType || ''}`;
				buf += `,${this.packName(set.pokeball || '')}`;
				buf += `,${set.gigantamax ? 'G' : ''}`;
				buf += `,${set.dynamaxLevel !== undefined && set.dynamaxLevel !== 10 ? set.dynamaxLevel : ''}`;
				buf += `,${set.teraType ? set.teraType.replace(/\//g, '-') : ''}`;
				if (set.phType || set.disguise || set.startStatus || set.startHp !== undefined || set.phAbilities || set.phItems ||
					set.phStats || set.phBaseStats) {
					buf += `,${(set.phType || '').replace(/\//g, '-')}`;
					buf += `,${this.packName(set.disguise || '')}`;
					buf += `,${set.startStatus || ''}`;
					if (set.startHp !== undefined || set.phAbilities || set.phItems || set.phStats || set.phBaseStats) buf += `,${set.startHp !== undefined ? set.startHp : ''}`;
					if (set.phAbilities || set.phItems || set.phStats || set.phBaseStats) {
						buf += `,${(set.phAbilities || '').split('/').filter(Boolean).map(a => this.packName(a)).join('-')}`;
					}
					if (set.phItems || set.phStats || set.phBaseStats) {
						buf += `,${(set.phItems || '').split('/').filter(Boolean).map(a => this.packName(a)).join('-')}`;
					}
					// slot 12 - phStats, and slot 13 - phBaseStats. Slot 12 has to be written
					// whenever slot 13 is, or the base stats land in the wrong field.
					// Both stat slots are six values joined by '.', so a NON-INTEGER would contribute a
					// second '.' and shift every later stat one field to the right - and because
					// unpack runs before validateSet, the pieces arrive as whole numbers and the
					// validator's integer check never fires. Round here so the slot can only ever
					// hold six fields.
					const packStats = (stats: Partial<StatsTable> | undefined) => {
						const order = ['hp', 'atk', 'def', 'spa', 'spd', 'spe'] as const;
						let out = '';
						for (const statName of order) {
							if (statName !== 'hp') out += '.';
							const value = stats?.[statName];
							out += typeof value === 'number' && isFinite(value) ? `${Math.round(value)}` : '';
						}
						return out;
					};
					if (set.phStats || set.phBaseStats) buf += `,${packStats(set.phStats)}`;
					if (set.phBaseStats) buf += `,${packStats(set.phBaseStats)}`;
				}
			}
		}

		return buf;
	}

	unpack(buf: string): PokemonSet[] | null {
		if (!buf) return null;
		if (typeof buf !== 'string') return buf;
		if (buf.startsWith('[') && buf.endsWith(']')) {
			try {
				buf = this.pack(JSON.parse(buf));
			} catch {
				return null;
			}
		}

		const team = [];
		let i = 0;
		let j = 0;

		// limit to 24
		for (let count = 0; count < 24; count++) {
			const set: PokemonSet = {} as PokemonSet;
			team.push(set);

			// name
			j = buf.indexOf('|', i);
			if (j < 0) return null;
			set.name = buf.substring(i, j);
			i = j + 1;

			// species
			j = buf.indexOf('|', i);
			if (j < 0) return null;
			set.species = this.unpackName(buf.substring(i, j), Dex.species) || set.name;
			i = j + 1;

			// item
			j = buf.indexOf('|', i);
			if (j < 0) return null;
			set.item = this.unpackName(buf.substring(i, j), Dex.items);
			i = j + 1;

			// ability
			j = buf.indexOf('|', i);
			if (j < 0) return null;
			const ability = buf.substring(i, j);
			const species = Dex.species.get(set.species);
			set.ability = ['', '0', '1', 'H', 'S'].includes(ability) ?
				species.abilities[ability as '0' || '0'] || (ability === '' ? '' : '!!!ERROR!!!') :
				this.unpackName(ability, Dex.abilities);
			i = j + 1;

			// moves
			j = buf.indexOf('|', i);
			if (j < 0) return null;
			set.moves = buf.substring(i, j).split(',', 24).map(name => {
				const suffix = splitMoveSuffix(name);
				const tail = [suffix.ppText, suffix.overrideText].filter(Boolean).join(' ');
				if (tail) return this.unpackName(suffix.name, Dex.moves) + ' ' + tail;
				return this.unpackName(name, Dex.moves);
			});
			i = j + 1;

			// nature
			j = buf.indexOf('|', i);
			if (j < 0) return null;
			set.nature = this.unpackName(buf.substring(i, j), Dex.natures);
			i = j + 1;

			// evs
			j = buf.indexOf('|', i);
			if (j < 0) return null;
			if (j !== i) {
				const evs = buf.substring(i, j).split(',', 6);
				set.evs = {
					hp: Number(evs[0]) || 0,
					atk: Number(evs[1]) || 0,
					def: Number(evs[2]) || 0,
					spa: Number(evs[3]) || 0,
					spd: Number(evs[4]) || 0,
					spe: Number(evs[5]) || 0,
				};
			}
			i = j + 1;

			// gender
			j = buf.indexOf('|', i);
			if (j < 0) return null;
			if (i !== j) set.gender = buf.substring(i, j);
			i = j + 1;

			// ivs
			j = buf.indexOf('|', i);
			if (j < 0) return null;
			if (j !== i) {
				const ivs = buf.substring(i, j).split(',', 6);
				set.ivs = {
					hp: ivs[0] === '' ? 31 : Number(ivs[0]) || 0,
					atk: ivs[1] === '' ? 31 : Number(ivs[1]) || 0,
					def: ivs[2] === '' ? 31 : Number(ivs[2]) || 0,
					spa: ivs[3] === '' ? 31 : Number(ivs[3]) || 0,
					spd: ivs[4] === '' ? 31 : Number(ivs[4]) || 0,
					spe: ivs[5] === '' ? 31 : Number(ivs[5]) || 0,
				};
			}
			i = j + 1;

			// shiny
			j = buf.indexOf('|', i);
			if (j < 0) return null;
			if (i !== j) set.shiny = true;
			i = j + 1;

			// level
			j = buf.indexOf('|', i);
			if (j < 0) return null;
			if (i !== j) set.level = parseInt(buf.substring(i, j));
			i = j + 1;

			// happiness
			j = buf.indexOf(']', i);
			let misc;
			if (j < 0) {
				if (i < buf.length) misc = buf.substring(i).split(',', 14);
			} else {
				if (i !== j) misc = buf.substring(i, j).split(',', 14);
			}
			if (misc) {
				set.happiness = (misc[0] ? Number(misc[0]) : 255);
				set.hpType = misc[1] || '';
				set.pokeball = this.unpackName(misc[2] || '', Dex.items);
				set.gigantamax = !!misc[3];
				set.dynamaxLevel = (misc[4] ? Number(misc[4]) : 10);
				set.teraType = misc[5] ? misc[5].replace(/-/g, '/') : misc[5];
				if (misc[6]) set.phType = misc[6].replace(/-/g, '/');
				if (misc[7]) set.disguise = this.unpackName(misc[7], Dex.species);
				if (misc[8]) set.startStatus = misc[8];
				if (misc[9]) set.startHp = Number(misc[9]);
				if (misc[10]) {
					set.phAbilities = misc[10].split('-').map(id => this.unpackName(id, Dex.abilities)).join('/');
				}
				if (misc[11]) {
					set.phItems = misc[11].split('-').map(id => this.unpackName(id, Dex.items)).join('/');
				}
				if (misc[12]) {
					const parts = misc[12].split('.');
					const order = ['hp', 'atk', 'def', 'spa', 'spd', 'spe'] as const;
					const phStats: Partial<StatsTable> = {};
					let any = false;
					for (const [statIndex, statName] of order.entries()) {
						const num = parseInt(parts[statIndex]);
						if (!isNaN(num) && num >= 1) {
							phStats[statName] = num;
							any = true;
						}
					}
					if (any) set.phStats = phStats;
				}
				if (misc[13]) {
					// base stats, unlike the final-stat overrides above, are allowed to be 0
					const parts = misc[13].split('.');
					const order = ['hp', 'atk', 'def', 'spa', 'spd', 'spe'] as const;
					const phBaseStats: Partial<StatsTable> = {};
					let any = false;
					for (const [statIndex, statName] of order.entries()) {
						const num = parseInt(parts[statIndex]);
						if (!isNaN(num) && num >= 0 && num <= 255) {
							phBaseStats[statName] = num;
							any = true;
						}
					}
					if (any) set.phBaseStats = phBaseStats;
				}
			}
			if (j < 0) break;
			i = j + 1;
		}

		return team;
	}

	packMoveName(this: void, name: string | undefined | null) {
		if (!name) return '';
		const suffix = splitMoveSuffix(name);
		const tail = [suffix.ppText, suffix.overrideText].filter(Boolean).join('');
		return suffix.name.replace(/[^A-Za-z0-9]+/g, '') + tail.replace(/\s+/g, '');
	}

	/** Very similar to toID but without the lowercase conversion */
	packName(this: void, name: string | undefined | null) {
		if (!name) return '';
		const match = /(.*)\s+(\((?:\d+|inf)(?:\/\d+)?\))$/i.exec(name);
		if (match) {
			return match[1].replace(/[^A-Za-z0-9]+/g, '') + match[2];
		}
		return name.replace(/[^A-Za-z0-9]+/g, '');
	}

	/** Will not entirely recover a packed name, but will be a pretty readable guess */
	unpackName(name: string, dexTable?: { get: (name: string) => AnyObject }) {
		if (!name) return '';
		if (dexTable) {
			const obj = dexTable.get(name);
			if (obj.exists) return obj.name;
		}
		return name.replace(/([0-9]+)/g, ' $1 ').replace(/([A-Z])/g, ' $1').replace(/[ ][ ]/g, ' ').trim();
	}

	/**
	 * Exports a team in human-readable PS export format
	 */
	export(team: PokemonSet[], options?: ExportOptions) {
		let output = '';
		for (const set of team) {
			output += this.exportSet(set, options) + `\n`;
		}
		return output;
	}

	exportSet(set: PokemonSet, { hideStats, removeNicknames, useStatPoints }: ExportOptions = {}) {
		let out = ``;

		// core
		if (typeof removeNicknames === 'function' && set.name && set.name !== set.species) {
			set.name = removeNicknames(set.name) || set.species;
		}
		if (set.name && set.name !== set.species && removeNicknames !== true) {
			out += `${set.name} (${set.species})`;
		} else {
			out += set.species;
		}
		if (set.gender === 'M') out += ` (M)`;
		if (set.gender === 'F') out += ` (F)`;
		if (set.item) out += ` @ ${set.item}`;
		out += `  \n`;

		if (set.phAbilities) {
			out += `Abilities: ${[set.ability || 'No Ability', ...set.phAbilities.split('/')].join(' / ')}  \n`;
		} else if (set.ability) {
			out += `Ability: ${set.ability}  \n`;
		}
		if (set.phItems) {
			out += `Items: ${[set.item || '(none)', ...set.phItems.split('/')].join(' / ')}  \n`;
		}
		if (set.phStats) {
			const statNames = { hp: 'HP', atk: 'Atk', def: 'Def', spa: 'SpA', spd: 'SpD', spe: 'Spe' };
			const parts = Object.entries(set.phStats).map(([statName, value]) => `${value} ${statNames[statName as StatID]}`);
			if (parts.length) out += `Overrides: ${parts.join(' / ')}  \n`;
		}
		if (set.phBaseStats) {
			const statNames = { hp: 'HP', atk: 'Atk', def: 'Def', spa: 'SpA', spd: 'SpD', spe: 'Spe' };
			const parts = Object.entries(set.phBaseStats).map(([statName, value]) => `${value} ${statNames[statName as StatID]}`);
			if (parts.length) out += `Base Stats: ${parts.join(' / ')}  \n`;
		}
		if (set.disguise) {
			out += `Sprite: ${set.disguise}  \n`;
		}
		if (set.phType) {
			out += `Types: ${set.phType.split('/').join(' / ')}  \n`;
		}
		if (set.startStatus) {
			const statusNames: { [k: string]: string } = {
				brn: 'Burn', par: 'Paralysis', slp: 'Sleep', psn: 'Poison', tox: 'Toxic', frz: 'Freeze',
				confusion: 'Confusion', attract: 'Infatuation', wildmight: 'Wild Might',
			};
			out += `Status: ${set.startStatus.split('/').map(part => statusNames[part] || part).join(' / ')}  \n`;
		}

		// details
		if (set.level && set.level !== 100) {
			out += `Level: ${set.level}  \n`;
		}
		if (set.startHp !== undefined) {
			out += `HP: ${set.startHp}  \n`;
		}
		if (set.shiny) {
			out += `Shiny: Yes  \n`;
		}
		if (typeof set.happiness === 'number' && set.happiness !== 255 && !isNaN(set.happiness)) {
			out += `Happiness: ${set.happiness}  \n`;
		}
		if (set.pokeball) {
			out += `Pokeball: ${set.pokeball}  \n`;
		}
		if (set.hpType) {
			out += `Hidden Power: ${set.hpType}  \n`;
		}
		if (typeof set.dynamaxLevel === 'number' && set.dynamaxLevel !== 10 && !isNaN(set.dynamaxLevel)) {
			out += `Dynamax Level: ${set.dynamaxLevel}  \n`;
		}
		if (set.gigantamax) {
			out += `Gigantamax: Yes  \n`;
		}
		if (set.teraType && !useStatPoints) {
			out += `Tera Type: ${set.teraType}  \n`;
		}

		// stats
		if (!hideStats) {
			if (set.evs) {
				const stats = Dex.stats.ids().map(
					stat => set.evs[stat] ?
						`${set.evs[stat]} ${Dex.stats.shortNames[stat]}` : ``
				).filter(Boolean);
				if (stats.length) {
					out += `EVs: ${stats.join(" / ")}  \n`;
				}
			}
			if (set.nature) {
				out += `${set.nature} Nature  \n`;
			}
			if (set.ivs) {
				const stats = Dex.stats.ids().map(
					stat => (set.ivs[stat] !== 31 && set.ivs[stat] !== undefined) ?
						`${set.ivs[stat] || 0} ${Dex.stats.shortNames[stat]}` : ``
				).filter(Boolean);
				if (stats.length) {
					out += `IVs: ${stats.join(" / ")}  \n`;
				}
			}
		}

		// moves
		for (let move of set.moves) {
			if (move.startsWith(`Hidden Power `) && move.charAt(13) !== '[') {
				const suffix = splitMoveSuffix(move);
				const tail = [suffix.ppText, suffix.overrideText].filter(Boolean).join(' ');
				move = `Hidden Power [${suffix.name.slice(13)}]${tail ? ' ' + tail : ''}`;
			}
			out += `- ${move}  \n`;
		}

		return out;
	}

	parseExportedTeamLine(line: string, isFirstLine: boolean, set: PokemonSet, aggressive?: boolean) {
		if (isFirstLine) {
			let item;
			[line, item] = line.split(' @ ');
			if (item) {
				set.item = item;
				if (toID(set.item) === 'noitem') set.item = '';
			}
			if (line.endsWith(' (M)')) {
				set.gender = 'M';
				line = line.slice(0, -4);
			}
			if (line.endsWith(' (F)')) {
				set.gender = 'F';
				line = line.slice(0, -4);
			}
			if (line.endsWith(')') && line.includes('(')) {
				const [name, species] = line.slice(0, -1).split('(');
				set.species = Dex.species.get(species).name;
				set.name = name.trim();
			} else {
				set.species = Dex.species.get(line).name;
				set.name = '';
			}
		} else if (line.startsWith('Trait: ')) {
			line = line.slice(7);
			set.ability = aggressive ? toID(line) : line;
		} else if (line.startsWith('Ability: ')) {
			line = line.slice(9);
			set.ability = aggressive ? toID(line) : line;
		} else if (line.startsWith('Abilities: ')) {
			const names = line.slice(11).split('/').map(part => part.trim()).filter(Boolean);
			set.ability = names[0] ? (aggressive ? toID(names[0]) : names[0]) : '';
			if (names.length > 1) {
				set.phAbilities = names.slice(1).map(part => aggressive ? toID(part) : part).join('/');
			}
		} else if (line.startsWith('Overrides: ')) {
			const statIds: { [k: string]: StatID } = { hp: 'hp', atk: 'atk', def: 'def', spa: 'spa', spd: 'spd', spe: 'spe' };
			const phStats: Partial<StatsTable> = {};
			let any = false;
			for (const part of line.slice(11).split('/')) {
				const m = /^\s*(\d+)\s+([A-Za-z]+)\s*$/.exec(part);
				if (!m) continue;
				const statId = statIds[m[2].toLowerCase()];
				const num = parseInt(m[1]);
				if (statId && num >= 1) {
					phStats[statId] = Math.min(num, 65535);
					any = true;
				}
			}
			if (any) set.phStats = phStats;
		} else if (line.startsWith('Base Stats: ')) {
			const statIds: { [k: string]: StatID } = { hp: 'hp', atk: 'atk', def: 'def', spa: 'spa', spd: 'spd', spe: 'spe' };
			const phBaseStats: Partial<StatsTable> = {};
			let any = false;
			for (const part of line.slice(12).split('/')) {
				const m = /^\s*(\d+)\s+([A-Za-z]+)\s*$/.exec(part);
				if (!m) continue;
				const statId = statIds[m[2].toLowerCase()];
				const num = parseInt(m[1]);
				if (statId && num >= 0) {
					phBaseStats[statId] = Math.min(num, 255);
					any = true;
				}
			}
			if (any) set.phBaseStats = phBaseStats;
		} else if (line.startsWith('Items: ')) {
			const itemParts = line.slice(7).split('/').map(part => part.trim()).filter(part => part && part !== '(none)');
			if (itemParts[0]) set.item = aggressive ? toID(itemParts[0]) : itemParts[0];
			if (itemParts.length > 1) {
				set.phItems = itemParts.slice(1).map(part => aggressive ? toID(part) : part).join('/');
			}
		} else if (line.startsWith('Sprite: ')) {
			set.disguise = line.slice(8).trim();
		} else if (line.startsWith('Types: ')) {
			set.phType = line.slice(7).split('/').map(part => part.trim()).filter(Boolean).join('/');
		} else if (line === 'Shiny: Yes') {
			set.shiny = true;
		} else if (line.startsWith('Level: ')) {
			line = line.slice(7);
			set.level = +line;
		} else if (line.startsWith('HP: ')) {
			line = line.slice(4);
			set.startHp = +line;
		} else if (line.startsWith('Happiness: ')) {
			line = line.slice(11);
			set.happiness = +line;
		} else if (line.startsWith('Pokeball: ')) {
			line = line.slice(10);
			set.pokeball = aggressive ? toID(line) : line;
		} else if (line.startsWith('Hidden Power: ')) {
			line = line.slice(14);
			set.hpType = aggressive ? toID(line) : line;
		} else if (line.startsWith('Tera Type: ')) {
			line = line.slice(11).split('/').map(part => part.trim()).filter(Boolean).join('/');
			set.teraType = aggressive && !line.includes('/') ? line.replace(/[^a-zA-Z0-9]/g, '') : line;
		} else if (line === 'Gigantamax: Yes') {
			set.gigantamax = true;
		} else if (line.startsWith('Status: ')) {
			const raw = line.slice(8).trim().toLowerCase();
			const STATUS_MAP: Record<string, string> = {
				par: 'par', paralysis: 'par', paralyzed: 'par',
				brn: 'brn', burn: 'brn', burned: 'brn',
				slp: 'slp', sleep: 'slp', asleep: 'slp',
				psn: 'psn', poison: 'psn', poisoned: 'psn',
				tox: 'tox', toxic: 'tox', badlypoison: 'tox', badlypoisoned: 'tox',
				frz: 'frz', freeze: 'frz', frozen: 'frz',
				confusion: 'confusion', confused: 'confusion',
				attract: 'attract', infatuation: 'attract', infatuated: 'attract', inlove: 'attract',
				wildmight: 'wildmight',
			};
			const parts = raw.split('/').map(part => STATUS_MAP[part.trim().replace(/[^a-z]/g, '')]).filter(Boolean);
			if (parts.length) set.startStatus = parts.join('/');
		} else if (line.startsWith('EVs: ')) {
			line = line.slice(5);
			const evLines = line.split('/');
			set.evs = { hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0 };
			for (const evLine of evLines) {
				const [statValue, statName] = evLine.trim().split(' ');
				const statid = Dex.stats.getID(statName);
				if (!statid) continue;
				const value = parseInt(statValue);
				set.evs[statid] = value;
			}
		} else if (line.startsWith('IVs: ')) {
			line = line.slice(5);
			const ivLines = line.split('/');
			set.ivs = { hp: 31, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 };
			for (const ivLine of ivLines) {
				const [statValue, statName] = ivLine.trim().split(' ');
				const statid = Dex.stats.getID(statName);
				if (!statid) continue;
				let value = parseInt(statValue);
				if (isNaN(value)) value = 31;
				set.ivs[statid] = value;
			}
		} else if (/^[A-Za-z]+ (N|n)ature/.test(line)) {
			let natureIndex = line.indexOf(' Nature');
			if (natureIndex === -1) natureIndex = line.indexOf(' nature');
			if (natureIndex === -1) return;
			line = line.substr(0, natureIndex);
			if (line !== 'undefined') set.nature = aggressive ? toID(line) : line;
		} else if (line.startsWith('-') || line.startsWith('~')) {
			line = line.slice(line.charAt(1) === ' ' ? 2 : 1);
			if (/^Hidden Power \[(?!\d+\])/.test(line) && line.includes(']')) {
				const hpType = line.slice(14, line.indexOf(']'));
				line = ('Hidden Power ' + hpType + ' ' + line.slice(line.indexOf(']') + 1).trim()).trim();
				if (!set.ivs && Dex.types.isName(hpType)) {
					set.ivs = { hp: 31, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 };
					const hpIVs = Dex.types.get(hpType).HPivs || {};
					for (const statid in hpIVs) {
						set.ivs[statid as StatID] = hpIVs[statid as StatID]!;
					}
				}
			}
			if (line === 'Frustration' && set.happiness === undefined) {
				set.happiness = 0;
			}
			set.moves.push(line);
		}
	}
	/** Accepts a team in any format (JSON, packed, or exported) */
	import(buffer: string, aggressive?: boolean): PokemonSet[] | null {
		const sanitize = aggressive ? toID : Dex.getName;
		if (buffer.startsWith('[')) {
			try {
				const team = JSON.parse(buffer);
				if (!Array.isArray(team)) throw new Error(`Team should be an Array but isn't`);
				for (const set of team) {
					set.name = sanitize(set.name);
					set.species = sanitize(set.species);
					set.item = sanitize(set.item);
					set.ability = sanitize(set.ability);
					set.gender = sanitize(set.gender);
					set.nature = sanitize(set.nature);
					const evs = { hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0 };
					if (set.evs) {
						for (const statid in evs) {
							if (typeof set.evs[statid] === 'number') evs[statid as StatID] = set.evs[statid];
						}
					}
					set.evs = evs;
					const ivs = { hp: 31, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 };
					if (set.ivs) {
						for (const statid in ivs) {
							if (typeof set.ivs[statid] === 'number') ivs[statid as StatID] = set.ivs[statid];
						}
					}
					set.ivs = ivs;
					if (!Array.isArray(set.moves)) {
						set.moves = [];
					} else {
						set.moves = set.moves.map(sanitize);
					}
				}
				return team;
			} catch {}
		}

		const lines = buffer.split("\n");

		const sets: PokemonSet[] = [];
		let curSet: PokemonSet | null = null;

		while (lines.length && !lines[0]) lines.shift();
		while (lines.length && !lines[lines.length - 1]) lines.pop();

		if (lines.length === 1 && lines[0].includes('|')) {
			return this.unpack(lines[0]);
		}
		for (let line of lines) {
			line = line.trim();
			if (line === '' || line === '---') {
				curSet = null;
			} else if (line.startsWith('===')) {
				// team backup format; ignore
			} else if (!curSet) {
				curSet = {
					name: '', species: '', item: '', ability: '', gender: '',
					nature: '',
					evs: { hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0 },
					ivs: { hp: 31, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 },
					level: 100,
					moves: [],
				};
				sets.push(curSet);
				this.parseExportedTeamLine(line, true, curSet, aggressive);
			} else {
				this.parseExportedTeamLine(line, false, curSet, aggressive);
			}
		}
		return sets;
	}

	getGenerator(format: Format | string, seed: PRNG | PRNGSeed | null = null) {
		let TeamGenerator;
		format = Dex.formats.get(format);
		let mod = format.mod;
		if (format.mod === 'monkeyspaw') mod = 'gen9';
		const formatID = toID(format);
		if (mod === 'gen9ssb') {
			TeamGenerator = require(`../data/mods/gen9ssb/random-teams`).default;
		} else if (formatID.includes('gen9babyrandombattle')) {
			TeamGenerator = require(`../data/random-battles/gen9baby/teams`).default;
		} else if (formatID.includes('gen9randombattle') && format.ruleTable?.has('+tag:cap')) {
			TeamGenerator = require(`../data/random-battles/gen9cap/teams`).default;
		} else if (formatID.includes('gen9freeforallrandombattle')) {
			TeamGenerator = require(`../data/random-battles/gen9ffa/teams`).default;
		} else {
			TeamGenerator = require(`../data/random-battles/${mod}/teams`).default;
		}

		return new TeamGenerator(format, seed);
	}

	generate(format: Format | string, options: PlayerOptions | null = null): PokemonSet[] {
		return this.getGenerator(format, options?.seed).getTeam(options);
	}
};

export default Teams;
