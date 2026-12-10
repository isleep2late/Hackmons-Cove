import type { ModdedDex } from './dex';

export function addZStatusMoves(dex: ModdedDex, parentMoves?: AnyObject) {
	const moves = dex.data.Moves as AnyObject;
	if (parentMoves && moves === parentMoves) return;
	for (const id of Object.keys(moves)) {
		const move = moves[id];
		if (move.category !== 'Status' || !move.zMove || move.isZ || move.isMax) continue;
		if (move.isNonstandard === 'Custom' || move.name.startsWith('Z-')) continue;
		const zid = 'z' + id;
		if (moves[zid] && !moves[zid].zStatusOf) continue;
		const baseName = move.name;
		const baseTryMove = move.onTryMove;
		const statNames: { [k: string]: string } = {
			atk: 'Atk', def: 'Def', spa: 'SpA', spd: 'SpD', spe: 'Spe', accuracy: 'accuracy', evasion: 'evasion',
		};
		const zEffects: { [k: string]: string } = {
			heal: 'fully heals the user',
			clearnegativeboost: "clears the user's lowered stats",
			crit2: "raises the user's critical hit ratio by 2",
			redirect: 'makes the user the center of attention',
			healreplacement: 'fully heals the Pokemon that next switches into this slot',
			curse: 'fully heals a Ghost-type user, or raises any other user\'s Atk by 1',
		};
		let zText = '';
		if (move.zMove.boost) {
			zText = 'raises ' + Object.entries(move.zMove.boost)
				.map(([stat, n]) => `${statNames[stat] || stat} by ${n}`).join(', ');
		} else if (move.zMove.effect) {
			zText = zEffects[move.zMove.effect] || move.zMove.effect;
		}
		const zData: any = {
			...move,
			name: `Z-${baseName}`,
			isNonstandard: 'Custom',
			zStatusOf: id,
			shortDesc: `Z-Power ${zText}, then ${baseName}.`,
			desc: `The Z-Power version of ${baseName}, usable as a regular move without a Z-Crystal and any number of times. Before the move takes effect, its Z-Power ${zText}; then it works exactly like ${baseName}, and its animation is ${baseName}'s. Custom Disguises only.`,
		};
		delete zData.condition;
		delete zData.inherit;
		zData.onTryMove = function (this: Battle, source: Pokemon, target: Pokemon, active: ActiveMove) {
			this.attrLastMove(`[anim]${baseName}`);
			if (!active.isZ) this.actions.runZPower(active, source);
			if (baseTryMove) return (baseTryMove as any).call(this, source, target, active);
		};
		moves[zid] = zData;
	}
	for (const id of Object.keys(moves)) {
		const base = moves[id]?.zStatusOf ? moves[moves[id].zStatusOf] : null;
		if (moves[id]?.zStatusOf && (!base || base.category !== 'Status' || !base.zMove)) delete moves[id];
	}
}
