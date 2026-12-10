export type MoveOverrideCategory = 'Physical' | 'Special' | 'Status';

export interface MoveOverrides {
	basePower?: number;
	category?: MoveOverrideCategory;
	type?: string;
	target?: string;
	accuracy?: number | true;
}

export interface MoveSuffix {
	name: string;
	pp?: number | 'inf';
	ppUps?: number;
	ppText: string;
	overrides: MoveOverrides | null;
	overrideText: string;
	errors: string[];
}

export const MOVE_TARGET_NAMES: { [k: string]: string } = {
	self: 'self',
	foe: 'normal',
	ally: 'adjacentAlly',
	all: 'allAdjacent',
	foes: 'allAdjacentFoes',
	longfoe: 'any',
	longally: 'adjacentAllyOrSelf',
	longall: 'all',
	longfoes: 'foeSide',
	allyside: 'allySide',
	foeside: 'foeSide',
	normal: 'normal',
	any: 'any',
	adjacentally: 'adjacentAlly',
	adjacentallyorself: 'adjacentAllyOrSelf',
	adjacentfoe: 'adjacentFoe',
	alladjacent: 'allAdjacent',
	alladjacentfoes: 'allAdjacentFoes',
	allies: 'allies',
	randomnormal: 'randomNormal',
	scripted: 'scripted',
};

const TARGET_LABELS: { [k: string]: string } = {
	self: 'Self',
	normal: 'Foe',
	adjacentAlly: 'Ally',
	allAdjacent: 'All',
	allAdjacentFoes: 'Foes',
	any: 'LongFoe',
	adjacentAllyOrSelf: 'LongAlly',
	all: 'LongAll',
	foeSide: 'FoeSide',
	allySide: 'AllySide',
	adjacentFoe: 'AdjacentFoe',
	allies: 'Allies',
	randomNormal: 'RandomNormal',
	scripted: 'Scripted',
};

const GROUP_RE = /\s*(\((?:\d+|inf)(?:\/\d+)?\)|\[\d+\]|\{[A-Za-z]+\}|<[^<>,|]+>|@[A-Za-z]+|%(?:\d+|always))\s*$/i;

function toKey(s: string) {
	return s.toLowerCase().replace(/[^a-z0-9?]+/g, '');
}

export function splitMoveSuffix(raw: string): MoveSuffix {
	let rest = String(raw ?? '');
	const groups: string[] = [];
	for (let i = 0; i < 8; i++) {
		const m = GROUP_RE.exec(rest);
		if (!m || m.index === 0) break;
		groups.unshift(m[1]);
		rest = rest.slice(0, m.index);
	}
	const result: MoveSuffix = { name: rest.trim(), ppText: '', overrides: null, overrideText: '', errors: [] };
	if (!result.name) {
		return { name: String(raw ?? '').trim(), ppText: '', overrides: null, overrideText: '', errors: [] };
	}
	const overrides: MoveOverrides = {};
	const seen = new Set<string>();
	for (const g of groups) {
		const kind = g.charAt(0);
		if (seen.has(kind)) result.errors.push(`more than one ${g.charAt(0)} group`);
		seen.add(kind);
		const body = g.slice(1, kind === '@' || kind === '%' ? undefined : -1);
		if (kind === '(') {
			const [pp, ups] = body.split('/');
			result.pp = pp.toLowerCase() === 'inf' ? 'inf' : parseInt(pp);
			if (ups !== undefined) result.ppUps = parseInt(ups);
			result.ppText = g;
		} else if (kind === '[') {
			overrides.basePower = parseInt(body);
		} else if (kind === '{') {
			const cat = body.charAt(0).toUpperCase() + body.slice(1).toLowerCase();
			if (cat === 'Physical' || cat === 'Special' || cat === 'Status') {
				overrides.category = cat;
			} else {
				result.errors.push(`unknown category "${body}"`);
			}
		} else if (kind === '<') {
			overrides.type = body.trim();
		} else if (kind === '@') {
			const target = MOVE_TARGET_NAMES[toKey(body)];
			if (target) {
				overrides.target = target;
			} else {
				result.errors.push(`unknown target "${body}"`);
			}
		} else if (kind === '%') {
			overrides.accuracy = body.toLowerCase() === 'always' ? true : parseInt(body);
		}
	}
	if (Object.keys(overrides).length) {
		result.overrides = overrides;
		result.overrideText = formatMoveOverrides(overrides);
	}
	return result;
}

export function formatMoveOverrides(o: MoveOverrides | null | undefined) {
	if (!o) return '';
	const parts: string[] = [];
	if (o.basePower !== undefined) parts.push(`[${o.basePower}]`);
	if (o.category) parts.push(`{${o.category}}`);
	if (o.type) parts.push(`<${o.type}>`);
	if (o.target) parts.push(`@${TARGET_LABELS[o.target] || o.target}`);
	if (o.accuracy !== undefined) parts.push(`%${o.accuracy === true ? 'always' : o.accuracy}`);
	return parts.join(' ');
}

export function moveOverrideProblems(dex: AnyObject, name: string, suffix: MoveSuffix, gameTypeName: string) {
	const move = dex.moves.get(suffix.name);
	const label = move.exists ? move.name : suffix.name;
	const problems: string[] = [];
	for (const error of suffix.errors) problems.push(`${name}'s ${label}: ${error}.`);
	const o = suffix.overrides;
	if (!o) return problems;
	if (o.type !== undefined) {
		const type = dex.types.get(o.type);
		if (!type.exists) {
			problems.push(`${name}'s ${label} has an unknown type "${o.type}".`);
		} else {
			o.type = type.name;
		}
	}
	if (o.basePower !== undefined && (o.basePower < 0 || o.basePower > 999)) {
		problems.push(`${name}'s ${label} has a power of ${o.basePower}; custom power must be 1 to 999.`);
	}
	if (o.accuracy !== undefined && o.accuracy !== true && (o.accuracy < 1 || o.accuracy > 100)) {
		problems.push(`${name}'s ${label} has an accuracy of ${o.accuracy}; custom accuracy must be 1 to 100 or "always".`);
	}
	const category = o.category || move.category;
	const power = o.basePower ?? move.basePower;
	if (category !== 'Status' && !power && !move.basePowerCallback && !move.damage && !move.damageCallback && !move.ohko) {
		problems.push(`${name}'s ${label} is ${category} but has no power; give it one with [power].`);
	}
	if (category === 'Status' && o.basePower) {
		problems.push(`${name}'s ${label} is a Status move, so it cannot have a power.`);
	}
	const gameType = toKey(gameTypeName || 'singles');
	if (o.target && gameType === 'singles' && !['self', 'normal'].includes(o.target)) {
		problems.push(`${name}'s ${label} targets @${formatMoveOverrides({ target: o.target }).slice(1)}; in a singles battle a move can only target @Self or @Foe.`);
	} else if (category !== 'Status' && o.target && ['all', 'allySide', 'foeSide'].includes(o.target)) {
		problems.push(`${name}'s ${label} is a damaging move, so it cannot target a whole side or the field.`);
	}
	if (move.callsMove && (o.basePower !== undefined || o.category || o.type || o.target)) {
		problems.push(`${name}'s ${label} calls another move, so only its accuracy can be changed.`);
	}
	const baseId = (move as AnyObject).zStatusOf || move.id;
	if (baseId === 'beatup' && o.basePower !== undefined) {
		problems.push(`${name}'s ${label} takes its power from the party, so its power cannot be changed.`);
	}
	const ownTargeting = ['transform', 'sketch', 'mimic', 'snatch', 'magiccoat', 'beatup', 'revivalblessing'];
	if (dex.gen === 1) ownTargeting.push('magnetrise');
	if (o.target && (ownTargeting.includes(baseId) || move.stallingMove)) {
		problems.push(`${name}'s ${label} has its own targeting rules, so its target cannot be changed.`);
	}
	if (move.ohko && typeof o.accuracy === 'number') {
		problems.push(`${name}'s ${label} is a one-hit KO move; its accuracy can only be changed to %always.`);
	}
	return problems;
}

export function joinMoveSuffix(name: string, ppText: string, overrides: MoveOverrides | null | undefined) {
	return [name, ppText, formatMoveOverrides(overrides)].filter(Boolean).join(' ');
}

export function stripMoveSuffix(raw: string) {
	return splitMoveSuffix(raw).name;
}

const Z_POWER = (bp: number) => bp <= 55 ? 100 : bp <= 65 ? 120 : bp <= 75 ? 140 : bp <= 85 ? 160 :
	bp <= 95 ? 175 : bp <= 100 ? 180 : bp <= 110 ? 185 : bp <= 125 ? 190 : bp <= 130 ? 195 : 200;

function maxPower(bp: number, type: string) {
	if (type === 'Fighting' || type === 'Poison') {
		return bp <= 40 ? 70 : bp <= 50 ? 75 : bp <= 60 ? 80 : bp <= 70 ? 85 : bp <= 100 ? 90 : bp <= 140 ? 95 : 100;
	}
	return bp <= 40 ? 90 : bp <= 50 ? 100 : bp <= 60 ? 110 : bp <= 70 ? 120 : bp <= 100 ? 130 : bp <= 140 ? 140 : 150;
}

export function moveOverridesFor(dex: AnyObject, pokemon: AnyObject, id: string): MoveOverrides | null {
	if (pokemon.transformed) return null;
	if (!pokemon.baseMoveSlots.some((slot: AnyObject) => slot.id === id)) return null;
	const stash: { [k: string]: string } | undefined = pokemon.set.moveOverrideText;
	if (stash) {
		const key = id === 'hiddenpower' ? Object.keys(stash).find(k => k.startsWith('hiddenpower')) : id;
		if (key && stash[key]) return splitMoveSuffix(stash[key]).overrides;
	}
	for (const raw of pokemon.set.moves || []) {
		const suffix = splitMoveSuffix(raw);
		if (!suffix.overrides) continue;
		const moveId = dex.moves.get(suffix.name).id;
		if (moveId === id || (id === 'hiddenpower' && moveId.startsWith('hiddenpower'))) return suffix.overrides;
	}
	return null;
}

export function installMoveOverrides(battle: AnyObject) {
	const actions = battle.actions;
	if (actions.moveOverridesInstalled) return;
	actions.moveOverridesInstalled = true;
	const runMove = actions.runMove;
	const getZMove = actions.getZMove;
	const getMaxMove = actions.getMaxMove;
	actions.runMove = function (this: AnyObject, moveOrMoveName: any, pokemon: AnyObject, targetLoc: number, options?: AnyObject) {
		if (!options?.sourceEffect && !options?.externalMove) {
			const requested = this.dex.getActiveMove(moveOrMoveName);
			const overrides = moveOverridesFor(this.dex, pokemon, requested.id);
			if (overrides) moveOrMoveName = applyMoveOverrides(requested, overrides, battle.gen);
		}
		return runMove.call(this, moveOrMoveName, pokemon, targetLoc, options);
	};
	actions.getZMove = function (this: AnyObject, move: AnyObject, pokemon: AnyObject, skipChecks?: boolean) {
		const overrides = move.isZ ? null : moveOverridesFor(this.dex, pokemon, move.id);
		if (overrides) move = applyMoveOverrides(this.dex.getActiveMove(move), overrides, battle.gen);
		return getZMove.call(this, move, pokemon, skipChecks);
	};
	actions.getMaxMove = function (this: AnyObject, move: any, pokemon: AnyObject) {
		if (typeof move === 'string') move = this.dex.moves.get(move);
		const overrides = move.isMax ? null : moveOverridesFor(this.dex, pokemon, move.id);
		if (overrides) move = applyMoveOverrides(this.dex.getActiveMove(move), overrides, battle.gen);
		return getMaxMove.call(this, move, pokemon);
	};
	const useMove = actions.useMove;
	actions.useMove = function (this: AnyObject, move: any, pokemon: AnyObject, options?: AnyObject) {
		let caller = options?.sourceEffect || (battle.effect?.id ? battle.effect : null);
		if (caller && ['instruct', 'custapberry'].includes(caller.id)) caller = null;
		if (caller) {
			const zBase = (this.dex.moves.get(typeof move === 'string' ? move : move?.id) as AnyObject).zStatusOf;
			if (zBase) {
				const base = this.dex.moves.get(zBase);
				if (base.callsMove) {
					battle.add('-fail', pokemon);
					return false;
				}
				move = base.id;
			}
		}
		if (!caller && !(typeof move === 'object' && move.customOverrides)) {
			const active = this.dex.getActiveMove(move);
			const overrides = active.isZ || active.isMax ? null : moveOverridesFor(this.dex, pokemon, active.id);
			if (overrides) move = applyMoveOverrides(active, overrides, battle.gen);
		}
		const result = useMove.call(this, move, pokemon, options);
		if (typeof move === 'object' && move.customOverrides && move.flags?.futuremove) {
			patchFutureMove(battle, pokemon, move);
		}
		return result;
	};
	if (typeof battle.onEvent === 'function' && battle.format) {
		battle.onEvent('ModifyType', battle.format, 100, (move: AnyObject) => {
			const type = move?.customOverrides?.type;
			if (type) move.type = type;
		});
	}
}

function patchFutureMove(battle: AnyObject, pokemon: AnyObject, move: AnyObject) {
	for (const side of battle.sides) {
		for (const slot of side.slotConditions || []) {
			const data = slot?.futuremove;
			if (!data || data.source !== pokemon || !data.moveData || data.moveData.customOverrides) continue;
			if (data.moveData.id && data.moveData.id !== move.id) continue;
			applyMoveOverrides(data.moveData, move.customOverrides, battle.gen);
		}
	}
}

const GEN3_SPECIAL_TYPES = ['Fire', 'Water', 'Grass', 'Ice', 'Electric', 'Dark', 'Psychic', 'Dragon'];

export function applyMoveOverrides(move: AnyObject, o: MoveOverrides, gen = 9) {
	const wasStatus = move.category === 'Status';
	if (o.type) move.type = o.type;
	if (o.category) move.category = o.category;
	if (gen <= 3 && o.type && !o.category && move.category !== 'Status') {
		move.category = GEN3_SPECIAL_TYPES.includes(o.type) ? 'Special' : 'Physical';
	}
	if (o.basePower !== undefined) {
		move.basePower = o.basePower;
		if (move.basePowerCallback) delete move.basePowerCallback;
	}
	if (o.accuracy !== undefined) move.accuracy = o.accuracy;
	if (o.accuracy === true && move.ohko) move.alwaysHit = true;
	if (o.target) {
		move.target = o.target;
		delete move.smartTarget;
	}
	if (move.category === 'Status' && !wasStatus) move.basePower = 0;
	if (o.basePower === undefined && o.category === undefined) {
		move.customOverrides = { ...o };
		return move;
	}
	if (move.category === 'Status') {
		if (!wasStatus) move.zMove = { boost: { atk: 1 } };
	} else if (move.basePower > 0) {
		move.zMove = { basePower: Z_POWER(move.basePower) };
		move.maxMove = { basePower: maxPower(move.basePower, move.type) };
	}
	move.customOverrides = { ...o };
	return move;
}
