// Note: This is the list of formats
// The rules that formats use are stored in data/rulesets.ts
/*
If you want to add custom formats, create a file in this folder named: "custom-formats.ts"

Paste the following code into the file and add your desired formats and their sections between the brackets:
--------------------------------------------------------------------------------
// Note: This is the list of formats
// The rules that formats use are stored in data/rulesets.ts

export const Formats: FormatList = [
];
--------------------------------------------------------------------------------

If you specify a section that already exists, your format will be added to the bottom of that section.
New sections will be added to the bottom of the specified column.
The column value will be ignored for repeat sections.
*/
export const Formats: import('../sim/dex-formats').FormatList = [
		
	//////////////////////////////////
	///// All Gens Pure Hackmons /////
	//////////////////////////////////
	{
		section: "Pure Hackmons",
		column: 1,
	},
	{
		name: "[Gen 9] Pure Hackmons",
		desc: `Anything directly hackable onto a set (EVs, IVs, forme, ability, item, and move) and is usable in local battles is allowed.`,
		mod: 'gen9',
		searchShow: false,
		ruleset: ['Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Hackmons Forme Legality', 'Species Reveal Clause', 'Endless Battle Clause'],
	},
	{
		name: "[Gen 8] Pure Hackmons",
		desc: "Anything directly hackable onto a set and usable in local battles is allowed.",
		mod: 'gen8',
		searchShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause'],
	},
	{
		name: "[Gen 7] Pure Hackmons",
		desc: `Anything that can be hacked in-game and is usable in local battles is allowed.`,
		mod: 'gen7',
		//searchShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause'],
	},
	{
		name: "[Gen 6] Pure Hackmons",
		desc: `Anything that can be hacked in-game and is usable in local battles is allowed.`,
		mod: 'gen6',
		searchShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'EV limit = 510'],
	},
	{
		name: "[Gen 5] Pure Hackmons",
		desc: "Anything directly hackable onto a set and usable in local battles is allowed.",
		mod: 'gen5',
		//searchShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause'],
	},
	{
		name: "[Gen 4] Pure Hackmons",
		desc: "Anything directly hackable onto a set and usable in local battles is allowed.",
		mod: 'gen4',
		searchShow: false,
		banlist: ['Arceus-Question', 'Question Mark Plate'],
		ruleset: ['-Nonexistent', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause'],
	},
	{
		name: "[Gen 3] Pure Hackmons",
		desc: "Anything directly hackable onto a set and usable in local battles is allowed.",
		mod: 'gen3',
		searchShow: false,
		ruleset: ['-Nonexistent', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', '+No Ability', 'Obtainable Abilities'],
	},
	{
		name: "[Gen 2] Pure Hackmons",
		desc: "Anything directly hackable onto a set and usable in local battles is allowed.",
		mod: 'gen2',
		searchShow: false,
		ruleset: ['-Nonexistent', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause'],
	},
	{
		name: "[Gen 1] Pure Hackmons",
		desc: "Anything directly hackable onto a set and usable in local battles is allowed.",
		mod: 'gen1',
		searchShow: false,
		ruleset: ['-Nonexistent', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 100'],
	},
	{
		section: "Pure Hackmons Alt Metas",
		column: 1,
	},
	{
		name: "[Gen 9] National Dex Pure Hackmons",
		desc: `Anything directly hackable onto a set (EVs, IVs, forme, ability, item, and move) and is usable in local battles is allowed.`,
		mod: 'gen9',
		searchShow: false,
		ruleset: ['Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Hackmons Forme Legality', 'Species Reveal Clause', 'Endless Battle Clause', 'NatDex Mod'],
	},
	{
		name: "[Gen 9 Champions] Pure Hackmons",
		desc: `A theoretical Pure Hackmons-based metagame in the Champions scene.`,
		mod: 'champions',
		//searchShow: false,
		ruleset: ['Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Hackmons Forme Legality', 'Species Reveal Clause', 'Endless Battle Clause',
			'Max Level = 50', 'EV Limit = 192', 'EV Limits = Atk 0-32 / Def 0-32 / SpA 0-32 / SpD 0-32 / Spe 0-32 / HP 0-32',
			'-Nonexistent', '-Past'
		],
		onValidateSet(set) {
			let allowedAbilitiesCache: Set<string> | null = null;

			// Build a list of valid Abilities, since we don't mark them nonstandard.
			function getAllowedAbilities(dex: ModdedDex): Set<string> {
				if (allowedAbilitiesCache) return allowedAbilitiesCache;
				const abilities = new Set<string>();
				for (const species of dex.species.all()) {
					// Skip mons not in Champions from adding to the Abilities.
					if (species.isNonstandard) continue;
					for (const abilityName of Object.values(species.abilities)) {
						if (abilityName) abilities.add(abilityName);
						}
					}
					allowedAbilitiesCache = abilities;
					return abilities;
			};

			const allowedAbilities = getAllowedAbilities(this.dex);
			const ability = this.dex.abilities.get(set.ability);

			if (!ability.exists) {
				return [`${set.name}'s ability "${ability.name}" doesn't exist.`];
			};
			if (!allowedAbilities.has(ability.name)) {
				return [`${set.name}'s ability ${ability.name} isn't reachable in Champions.`];
			};
		},
	},
	{
		name: "[Gen 8 BDSP] Pure Hackmons",
		desc: "Anything directly hackable onto a set and usable in local battles is allowed.",
		mod: 'gen8bdsp',
		searchShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause'],
	},
	{
		name: "[Gen 7 Let's Go] Pure Hackmons",
		desc: "Anything directly hackable onto a set and usable in local battles is allowed.",
		mod: 'gen7letsgo',
		searchShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause'],
	},
	{
		name: "[Gen 6 XY] Pure Hackmons",
		desc: "Anything direclty hackable onto a set and jsable in local battles is allowed.",
		mod: 'gen6xy',
		searchShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'EV limit = 510'],
		banlist: ['Hyperspace Fury', 'Precipice Blades', 'Origin Pulse', 'Dragon Ascent'],
		unbanlist: ['Hoopa', 'Volcanion'],
	},
	//////////////////////////////////
	////////// OM Hackmons ///////////
	//////////////////////////////////
	{
		section: "Hackmons Other Metas",
		column: 1,
	},
	{
		name: "[Gen 9] Bio Mech Mons Pure Hackmons",
		desc: `Items, abilities, and moves a Pok&eacute;mon has access to can be put in any item/move/ability slot.`,
		mod: 'biomechmons',
		searchShow: false,
		ruleset: ['Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Hackmons Forme Legality', 'Species Reveal Clause', 'Endless Battle Clause'],
		validateSet(set, teamHas) {
			const dex = this.dex;
			let species = dex.species.get(set.species);
			let requiredItems: string[] = [];
			let requiredMove = '';
			let requiredAbility = '';
			if (species.requiredItems) requiredItems = species.requiredItems;
			if (species.requiredMove) requiredMove = species.requiredMove;
			if (species.requiredAbility) requiredAbility = species.requiredAbility;
			if (species.battleOnly) {
				if (typeof species.battleOnly !== 'string') {
					return this.validateForme(set) || [`${species.name} does not start the battle in that forme.`];
				}
				species = dex.species.get(species.battleOnly);
			}

			const effectFunctions = [dex.abilities, dex.items, dex.moves];
			if (
				!effectFunctions.some(f => f.get(set.ability).exists) &&
				!(set.item && effectFunctions.some(f => f.get(set.item).exists)) &&
				!set.moves.every(move => effectFunctions.some(f => f.get(move).exists))
			) {
				return this.validateSet(set, teamHas);
			}
			const allThings = [set.ability, set.item, ...set.moves].filter(e => !!e?.length);
			for (const thing of allThings) {
				if (this.toID(thing) === 'trace' || this.toID(thing) === 'neutralizinggas') {
					return [`${thing} is currently bugged and is banned.`];
				}
				if (!dex.moves.get(thing).exists && !dex.abilities.get(thing).exists && !dex.items.get(thing).exists) {
					return [`${thing} does not exist.`];
				}
			}
			if (
				allThings.some(y => effectFunctions.some(x => x.get(y).isNonstandard &&
					!this.ruleTable.has(`+tag:${this.toID(x.get(y).isNonstandard)}`)))
			) {
				return this.validateSet(set, teamHas);
			}
			const moves = allThings.map(e => this.dex.moves.get(e)).filter(thing => thing.id !== 'metronome' && thing.exists);
			for (const m of moves) {
				if (this.ruleTable.isBanned(`move:${m.id}`)) return [`${set.species}'s move ${m.name} is banned.`];
			}

			const abilities = allThings.map(e => this.dex.abilities.get(e)).filter(thing => thing.exists);
			for (const a of abilities) {
				if (this.ruleTable.isBanned(`ability:${a.id}`)) return [`${set.species}'s ability ${a.name} is banned.`];
			}

			const items = allThings.map(e => this.dex.items.get(e)).filter(thing => thing.exists);
			for (const i of items) {
				if (this.ruleTable.isBanned(`item:${i.id}`)) return [`${set.species}'s item ${i.name} is banned.`];
			}

			const setHas: { [k: string]: true } = {};
			for (const thing of [...moves, ...items, ...abilities]) {
				if (setHas[thing.id]) return [`${set.species} has multiple copies of ${thing.name}.`];
				setHas[thing.id] = true;
			}
			const normalAbility = set.ability;
			if (!abilities.length) {
				set.ability = 'noability';
			} else {
				set.ability = abilities[0].id;
			}
			if (abilities.some(abil => !Object.values(species.abilities).map(this.toID).includes(abil.id)) &&
				this.ruleTable.has('obtainableabilities')
			) {
				if (set.ability !== 'noability') return [`${set.species} has illegal abilities.`];
			}
			if (requiredAbility && !abilities.map(a => a.id).includes(this.toID(requiredAbility))) {
				return [`${set.species} requires ${requiredAbility} on its set.`];
			}
			if (!moves.length) {
				return [`${set.species} requires at least one move.`];
			}
			if (set.moves.length > this.ruleTable.maxMoveCount) {
				return [`${set.name} has ${set.moves.length} moves, which is more than the limit of ${this.ruleTable.maxMoveCount}.`];
			}
			const normalMoves = set.moves;
			set.moves = [moves[0].id];
			if (moves.some(move => this.checkCanLearn(move, species)) && this.ruleTable.has('obtainablemoves')) {
				return [`${set.species} has illegal moves.`];
			}
			if (requiredMove && !moves.map(m => m.id).includes(this.toID(requiredMove))) {
				return [`${set.species} requires ${requiredMove} on its set.`];
			}
			if (!items.length && requiredItems.length) {
				return [`${set.species} requires ${requiredItems.join(', ')} on its set.`];
			}
			const normalItem = set.item;
			if (items.length) {
				set.item = (items.find(i => i.forcedForme || i.itemUser) || items[0]).id;
			} else {
				set.item = '';
			}
			if (!this.ruleTable.has('+ability:noability')) {
				this.ruleTable.set('+ability:noability', '');
			}
			for (const curMove of moves) {
				set.moves = [curMove.id];
				if (requiredMove && moves.map(m => m.id).includes(curMove.id) &&
					curMove.id !== this.toID(requiredMove)) {
					set.moves.push(requiredMove);
				}
				let problems = this.validateSet(set, teamHas);
				if (problems) problems = problems.filter(p => !p.endsWith('needs to have an ability.'));
				if (problems?.length) return problems;
			}
			set.ability = normalAbility;
			set.item = normalItem;
			set.moves = normalMoves;
			return null;
		},
		onBeforeSwitchIn(pokemon) {
			let ngas = false;
			for (const poke of this.getAllActive()) {
				if (this.toID(poke.ability) === ('neutralizinggas' as ID)) {
					ngas = true;
					break;
				}
			}
			if (pokemon.hasItem('abilityshield') ||
				pokemon.m.scrambled.items.some((e: { thing: string }) => this.toID(e.thing) === 'abilityshield')) {
				ngas = false;
			}
			for (const ability of pokemon.m.scrambled.abilities) {
				if (this.field.getPseudoWeather('magicroom') && ability.inSlot === 'Item') continue;
				const effect = 'ability:' + this.toID(ability.thing);
				pokemon.volatiles[effect] = this.initEffectState({ id: effect, target: pokemon });
				pokemon.volatiles[effect].inSlot = ability.inSlot;
			}
			for (const item of pokemon.m.scrambled.items) {
				if (ngas && item.inSlot === 'Ability') continue;
				const effect = 'item:' + this.toID(item.thing);
				pokemon.volatiles[effect] = this.initEffectState({ id: effect, target: pokemon });
				pokemon.volatiles[effect].inSlot = item.inSlot;
			}
			if (ngas) {
				if ((pokemon.m.scrambled.moves as { inSlot: string }[]).findIndex(e => e.inSlot === 'Ability') >= 0) {
					const isMove = (pokemon.m.scrambled.moves as { inSlot: string }[]).findIndex(e => e.inSlot === 'Ability');
					const indexOfMove = pokemon.moveSlots.findIndex(m => this.toID(pokemon.m.scrambled.moves[isMove].thing) === m.id);
					if (indexOfMove >= 0) pokemon.moveSlots.splice(indexOfMove, 1);
				}
			}
			if (this.field.getPseudoWeather('magicroom')) {
				if ((pokemon.m.scrambled.moves as { inSlot: string }[]).findIndex(e => e.inSlot === 'Item') >= 0) {
					const isMove = (pokemon.m.scrambled.moves as { inSlot: string }[]).findIndex(e => e.inSlot === 'Item');
					const indexOfMove = pokemon.moveSlots.findIndex(m => this.toID(pokemon.m.scrambled.moves[isMove].thing) === m.id);
					if (indexOfMove >= 0) pokemon.moveSlots.splice(indexOfMove, 1);
				}
			}
		},
		onBegin() {
			for (const pokemon of this.getAllPokemon()) {
				// for everything not in the correct slot
				pokemon.m.scrambled = {
					abilities: [] as object[],
					items: [] as object[],
					moves: [] as object[],
				};

				if (this.dex.items.get(pokemon.set.ability).exists) {
					pokemon.m.scrambled.items.push({ thing: this.dex.items.get(pokemon.set.ability).name, inSlot: 'Ability' });
				} else if (this.dex.moves.get(pokemon.set.ability).exists) {
					pokemon.m.scrambled.moves.push({ thing: this.dex.moves.get(pokemon.set.ability).name, inSlot: 'Ability' });
				}

				if (this.dex.abilities.get(pokemon.set.item).exists) {
					pokemon.m.scrambled.abilities.push({ thing: this.dex.abilities.get(pokemon.set.item).name, inSlot: 'Item' });
				} else if (this.dex.moves.get(pokemon.set.item).exists && this.dex.moves.get(pokemon.set.item).id !== 'metronome') {
					pokemon.m.scrambled.moves.push({ thing: this.dex.moves.get(pokemon.set.item).name, inSlot: 'Item' });
				}

				for (const move of pokemon.set.moves) {
					if (this.dex.moves.get(move).id === 'metronome') continue;
					if (this.dex.abilities.get(move).exists) {
						pokemon.m.scrambled.abilities.push({ thing: this.dex.abilities.get(move).name, inSlot: 'Move' });
					} else if (this.dex.items.get(move).exists) {
						pokemon.m.scrambled.items.push({ thing: this.dex.items.get(move).name, inSlot: 'Move' });
					}
				}

				const newMoveSlots = [];
				for (const moveSlot of pokemon.baseMoveSlots) {
					if (moveSlot.id === 'metronome') {
						const TeamValidator: typeof import('../sim/team-validator').TeamValidator =
							require('../sim/team-validator').TeamValidator;
						const cantMetronome = TeamValidator.get(this.format).checkCanLearn(this.dex.moves.get('metronome'), pokemon.species);
						if (!cantMetronome) {
							newMoveSlots.push(moveSlot);
						} else {
							pokemon.m.scrambled.items.push({ thing: this.dex.items.get('metronome').name, inSlot: 'Move' });
						}
						continue;
					}
					if (!this.dex.moves.get(moveSlot.id).exists) continue;
					newMoveSlots.push(moveSlot);
				}

				(pokemon as any).baseMoveSlots = newMoveSlots;

				for (const scrambledMove of pokemon.m.scrambled.moves) {
					const move = this.dex.moves.get(scrambledMove.thing);
					const ppUps = move.noPPBoosts ? 0 : 3;
					const basePP = this.calculatePP(move, ppUps);
					const newMove = {
						move: move.name,
						id: move.id,
						pp: basePP,
						maxpp: basePP,
						target: move.target,
						disabled: false,
						used: false,
					};
					pokemon.baseMoveSlots.push(newMove);
					pokemon.ppUps.push(ppUps);
				}
				pokemon.moveSlots = pokemon.baseMoveSlots.slice();
			}
		},
	},
	{
		name: "[Gen 9] Mix and Mega Pure Hackmons",
		desc: `Mega evolve any Pok&eacute;mon with any mega stone, or transform them with Genesect Drives, Primal orbs, Origin orbs, Rusted items, Ogerpon Masks, Arceus Plates, and Silvally Memories with no limit. Mega and Primal boosts based on form changes from gen 7.`,
		mod: 'gen9mixandmega',
		searchShow: false,
		ruleset: ['Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Hackmons Forme Legality', 'Species Reveal Clause', 'Endless Battle Clause', 'Terastal Clause'],
		onBegin() {
			for (const pokemon of this.getAllPokemon()) {
				pokemon.m.originalSpecies = pokemon.baseSpecies.name;
			}
		},
		onSwitchIn(pokemon) {
			const originalSpecies = this.dex.species.get((pokemon.species as any).originalSpecies);
			if (originalSpecies.exists) {
				// Place volatiles on the Pokémon to show its mega-evolved condition and details
				this.add('-start', pokemon, originalSpecies.requiredItems?.[0] || originalSpecies.requiredItem || originalSpecies.requiredMove, '[silent]');
				const oSpecies = this.dex.species.get(pokemon.m.originalSpecies);
				if (oSpecies.types.join('/') !== pokemon.species.types.join('/')) {
					this.add('-start', pokemon, 'typechange', pokemon.species.types.join('/'), '[silent]', '[from] format: Mix and Mega');
				}
			}
		},
		onSwitchOut(pokemon) {
			const originalSpecies = this.dex.species.get((pokemon.species as any).originalSpecies);
			if (originalSpecies.exists && pokemon.m.originalSpecies !== originalSpecies.baseSpecies) {
				this.add('-end', pokemon, originalSpecies.requiredItems?.[0] || originalSpecies.requiredItem || originalSpecies.requiredMove, '[silent]');
			}
		},
	},
	{
		name: "[Gen 9] Shared Power Pure Hackmons",
		desc: `Once a Pok&eacute;mon switches in, its ability is shared with the rest of the team.`,
		mod: 'sharedpower',
		searchShow: false,
		ruleset: ['Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Hackmons Forme Legality', 'Species Reveal Clause', 'Endless Battle Clause'],
		onValidateRule() {
			if (this.format.gameType !== 'singles') {
				throw new Error(`Shared Power currently does not support ${this.format.gameType} battles.`);
			}
		},
		getSharedPower(pokemon) {
			const sharedPower = new Set<string>();
			for (const ally of pokemon.side.pokemon) {
				if (pokemon.battle.ruleTable.isRestricted(`ability:${ally.baseAbility}`)) continue;
				if (ally.previouslySwitchedIn > 0) {
					if (pokemon.battle.dex.currentMod !== 'sharedpower' && ['trace', 'mirrorarmor'].includes(ally.baseAbility)) {
						sharedPower.add('noability');
						continue;
					}
					sharedPower.add(ally.baseAbility);
				}
			}
			sharedPower.delete(pokemon.baseAbility);
			return sharedPower;
		},
		onBeforeSwitchIn(pokemon) {
			let format = this.format;
			if (!format.getSharedPower) format = this.dex.formats.get('gen9sharedpower');
			for (const ability of format.getSharedPower!(pokemon)) {
				const effect = 'ability:' + this.toID(ability);
				pokemon.volatiles[effect] = this.initEffectState({ id: effect, target: pokemon });
				if (!pokemon.m.abils) pokemon.m.abils = [];
				if (!pokemon.m.abils.includes(effect)) pokemon.m.abils.push(effect);
			}
		},
	},
	{
		name: "[Gen 9] Pokebilities Balanced Hackmons",
		desc: `Balanced Hackmons where Pok&eacute;mon have all of their released abilities simultaneously.`,
		mod: 'pokebilities',
		searchShow: false,
		// Self-contained: the Pokebilities mechanics and the parts of upstream's [Gen 9] Pokebilities
		// banlist that BH keeps live here; the hidden base format they used to come from is gone.
		ruleset: [
			'Standard OMs', 'Sleep Moves Clause', '!Obtainable', 'Hackmons Forme Legality', 'Species Reveal Clause', 'Terastal Clause', 'AAA Restricted Abilities',
		],
		banlist: [
			'Blaziken-Mega', 'Darmanitan-Galar', 'Diancie-Mega', 'Enamorus-Base', 'Gardevoir-Mega', 'Gengar-Mega', 'Groudon-Primal', 'Gyarados-Mega', 'Hawlucha', 'Kangaskhan-Mega',
			'Kartana', 'Kyogre-Primal', 'Lucario-Mega', 'Mawile-Mega', 'Medicham-Mega', 'Mewtwo-Mega-X', 'Mewtwo-Mega-Y', 'Rayquaza-Mega', 'Shedinja',
			'Basculegion', 'Basculegion-F', 'Calyrex-Shadow', 'Deoxys-Attack', 'Excadrill', 'Gouging Fire', 'Koraidon', 'Kyurem-Black', 'Kyurem-White', 'Miraidon',
			// Both Urshifu formes were banned in practice: the old unbanlist's 'Urshifu' was a base-species unban and
			// the forme-level 'Urshifu-Single-Strike' ban outranked it. Kept as it played; lift it deliberately if wanted.
			'Ogerpon-Hearthflame', 'Porygon-Z', 'Reshiram', 'Urshifu-Single-Strike', 'Urshifu-Rapid-Strike', 'Volcarona', 'Zacian-Crowned', 'Zamazenta-Crowned', 'Zekrom',
			'Arena Trap', 'Comatose', 'Magnet Pull', 'Moody', 'Neutralizing Gas', 'Shadow Tag',
			'Regenerator + Emergency Exit', 'Regenerator + Fur Coat', 'Regenerator + Ice Scales', 'Regenerator + Wimp Out',
			'King\'s Rock', 'Razor Fang',
			'Baton Pass', 'Belly Drum', 'Burning Bulwark', 'Ceaseless Edge', 'Clangorous Soul', 'Dire Claw', 'Electro Shot', 'Fillet Away', 'Imprison', 'Last Respects', 'Lumina Crash',
			'No Retreat', 'Photon Geyser', 'Population Bomb', 'Power Trip', 'Quiver Dance', 'Rage Fist', 'Revival Blessing', 'Shed Tail', 'Substitute', 'Shell Smash', 'Tail Glow',
			'Triple Arrows', 'V-create',
		],
		// Hackmons Forme Legality only keeps a battle-only forme (Palafin-Hero, Terapagos-Terastal/Stellar,
		// Zacian-Crowned) on a set when its base species carries an explicit unban. The old unbanlist supplied
		// these three by accident; without them such sets were quietly rewritten to the base forme.
		unbanlist: ['Palafin', 'Terapagos', 'Zacian'],
		restricted: [
			'Contrary', 'Gorilla Tactics', 'Hadron Engine', 'Huge Power', 'Illusion', 'Innards Out', 'Libero', 'Liquid Ooze', 'Orichalcum Pulse', 'Parental Bond',
			'Poison Heal', 'Protean', 'Pure Power', 'Stakeout', 'Stench', 'Unburden', 'Water Bubble', 'Wonder Guard',
		],
		onValidateSet(set) {
			const species = this.dex.species.get(set.species);
			const unSeenAbilities = Object.keys(species.abilities)
				.filter(key => key !== 'S' && (key !== 'H' || !species.unreleasedHidden))
				.map(key => species.abilities[key as "0" | "1" | "H" | "S"]!)
				.filter(ability => ability !== set.ability);
			if (unSeenAbilities.length && this.toID(set.ability) !== this.toID(species.abilities['S'])) {
				for (const abilityName of unSeenAbilities) {
					const banReason = this.ruleTable.check('ability:' + this.toID(abilityName));
					if (banReason) {
						return [`${set.name}'s ability ${abilityName} is ${banReason}.`];
					}
				}
			}
		},
		onBegin() {
			for (const pokemon of this.getAllPokemon()) {
				if (pokemon.ability === this.toID(pokemon.species.abilities['S'])) {
					continue;
				}
				pokemon.m.innates = Object.keys(pokemon.species.abilities)
					.filter(key => key !== 'S' && (key !== 'H' || !pokemon.species.unreleasedHidden))
					.map(key => this.toID(pokemon.species.abilities[key as "0" | "1" | "H" | "S"]))
					.filter(ability => ability !== pokemon.ability);
			}
		},
		onBeforeSwitchIn(pokemon) {
			if (pokemon.m.innates) {
				for (const innate of pokemon.m.innates) {
					if (pokemon.hasAbility(innate)) continue;
					const effect = 'ability:' + this.toID(innate);
					pokemon.volatiles[effect] = this.initEffectState({ id: effect, target: pokemon });
				}
			}
		},
		onSwitchOut(pokemon) {
			for (const innate of Object.keys(pokemon.volatiles).filter(i => i.startsWith('ability:'))) {
				pokemon.removeVolatile(innate);
			}
		},
		onFaint(pokemon) {
			for (const innate of Object.keys(pokemon.volatiles).filter(i => i.startsWith('ability:'))) {
				const innateEffect = this.dex.conditions.get(innate) as Effect;
				this.singleEvent('End', innateEffect, null, pokemon);
			}
		},
		onAfterMega(pokemon) {
			for (const innate of Object.keys(pokemon.volatiles).filter(i => i.startsWith('ability:'))) {
				pokemon.removeVolatile(innate);
			}
			pokemon.m.innates = undefined;
		},
	},

	//////////////////////////////////
	////// Miscellaneous Tiers ///////
	//////////////////////////////////
	{
		section: "Hackmons Other Tiers",
		column: 2,
	},
	{
		name: "[Gen 2] Disguises",
		desc: "Pure Hackmons where Pokemon can disguise as any species. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen2',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Disguise Mod'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 3] Disguises",
		desc: "Pure Hackmons where Pokemon can disguise as any species. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen3',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Disguise Mod'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 4] Disguises",
		desc: "Pure Hackmons where Pokemon can disguise as any species. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen4',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Disguise Mod'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 5] Disguises",
		desc: "Pure Hackmons where Pokemon can disguise as any species. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen5',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Disguise Mod'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 6] Disguises",
		desc: "Pure Hackmons where Pokemon can disguise as any species. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen6',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Disguise Mod'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 7] Disguises",
		desc: "Pure Hackmons where Pokemon can disguise as any species. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen7',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Disguise Mod'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 7 Let's Go] Disguises",
		desc: "Pure Hackmons where Pokemon can disguise as any species. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen7letsgo',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Disguise Mod'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 8] Disguises",
		desc: "Pure Hackmons where Pokemon can disguise as any species. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen8',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Disguise Mod'],
		unbanlist: ['Past', 'Unobtainable'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 8 BDSP] Disguises",
		desc: "Pure Hackmons where Pokemon can disguise as any species. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen8bdsp',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Disguise Mod'],
		unbanlist: ['Past', 'Unobtainable'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 9] Disguises",
		desc: "Pure Hackmons where Pokemon can disguise as any species. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen9',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Disguise Mod'],
		unbanlist: ['Past', 'Unobtainable'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 9 Champions] Disguises",
		desc: "Pure Hackmons where Pokemon can disguise as any species. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'champions',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Disguise Mod', 'EV Limit = 192', 'EV Limits = Atk 0-32 / Def 0-32 / SpA 0-32 / SpD 0-32 / Spe 0-32 / HP 0-32'],
		unbanlist: ['Past', 'Unobtainable'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 9 No Nerfs] Disguises",
		desc: "Pure Hackmons where Pokemon can disguise as any species. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'phnn',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Disguise Mod'],
		unbanlist: ['Past', 'Unobtainable'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 1] Statuses",
		desc: "Pure Hackmons where Pokemon can start the battle already statused. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen1',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Prestatus'],
	},
	{
		name: "[Gen 3] Statuses",
		desc: "Pure Hackmons where Pokemon can start the battle already statused. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen3',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Prestatus'],
	},
	{
		name: "[Gen 4] Statuses",
		desc: "Pure Hackmons where Pokemon can start the battle already statused. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen4',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Prestatus'],
	},
	{
		name: "[Gen 5] Statuses",
		desc: "Pure Hackmons where Pokemon can start the battle already statused. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen5',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Prestatus'],
	},
	{
		name: "[Gen 6] Statuses",
		desc: "Pure Hackmons where Pokemon can start the battle already statused. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen6',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Prestatus'],
	},
	{
		name: "[Gen 7] Statuses",
		desc: "Pure Hackmons where Pokemon can start the battle already statused. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen7',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Prestatus'],
	},
	{
		name: "[Gen 7 Let's Go] Statuses",
		desc: "Pure Hackmons where Pokemon can start the battle already statused. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen7letsgo',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Prestatus'],
	},
	{
		name: "[Gen 8] Statuses",
		desc: "Pure Hackmons where Pokemon can start the battle already statused. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen8',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Prestatus'],
		unbanlist: ['Past', 'Unobtainable'],
	},
	{
		name: "[Gen 8 BDSP] Statuses",
		desc: "Pure Hackmons where Pokemon can start the battle already statused. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen8bdsp',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Prestatus'],
		unbanlist: ['Past', 'Unobtainable'],
	},
	{
		name: "[Gen 9] Statuses",
		desc: "Pure Hackmons where Pokemon can start the battle already statused. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen9',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Prestatus'],
		unbanlist: ['Past', 'Unobtainable'],
	},
	{
		name: "[Gen 9 Champions] Statuses",
		desc: "Pure Hackmons where Pokemon can start the battle already statused. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'champions',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Prestatus', 'EV Limit = 192', 'EV Limits = Atk 0-32 / Def 0-32 / SpA 0-32 / SpD 0-32 / Spe 0-32 / HP 0-32'],
		unbanlist: ['Past', 'Unobtainable'],
	},
	{
		name: "[Gen 9 No Nerfs] Statuses",
		desc: "Pure Hackmons where Pokemon can start the battle already statused. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'phnn',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Prestatus'],
		unbanlist: ['Past', 'Unobtainable'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 1] 255 Pure Hackmons",
		desc: "Pure Hackmons played at level 255. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen1',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255'],
	},
	{
		name: "[Gen 2] 255 Pure Hackmons",
		desc: "Pure Hackmons played at level 255. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen2',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255'],
	},
	{
		name: "[Gen 3] 255 Pure Hackmons",
		desc: "Pure Hackmons played at level 255. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen3',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255'],
	},
	{
		name: "[Gen 4] 255 Pure Hackmons",
		desc: "Pure Hackmons played at level 255. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen4',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255'],
	},
	{
		name: "[Gen 5] 255 Pure Hackmons",
		desc: "Pure Hackmons played at level 255. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen5',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255'],
	},
	{
		name: "[Gen 6] 255 Pure Hackmons",
		desc: "Pure Hackmons played at level 255. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen6',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255'],
	},
	{
		name: "[Gen 7] 255 Pure Hackmons",
		desc: "Pure Hackmons played at level 255. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen7',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255'],
	},
	{
		name: "[Gen 7 Let's Go] 255 Pure Hackmons",
		desc: "Pure Hackmons played at level 255. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen7letsgo',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255'],
	},
	{
		name: "[Gen 9] 255 Pure Hackmons",
		desc: "Pure Hackmons played at level 255. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'gen9',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255'],
		unbanlist: ['Past', 'Unobtainable'],
	},
	{
		name: "[Gen 9 Champions] 255 Pure Hackmons",
		desc: "Pure Hackmons played at level 255. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'champions',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'EV Limit = 192', 'EV Limits = Atk 0-32 / Def 0-32 / SpA 0-32 / SpD 0-32 / Spe 0-32 / HP 0-32', 'Level Clause Mod'],
		unbanlist: ['Past', 'Unobtainable'],
	},
	{
		name: "[Gen 9 No Nerfs] 255 Pure Hackmons",
		desc: "Pure Hackmons played at level 255. Listed for every generation for parity; not all of these are reproducible on a real cartridge.",
		mod: 'phnn',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255'],
		unbanlist: ['Past', 'Unobtainable'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 8] 255 Pure Hackmons Unified",
		desc: "Gen 8 Pure Hackmons at level 255. Unified merges the Sword/Shield and BDSP Pokedex and has no stat overflow glitch.",
		mod: 'gen8unified',
		searchShow: false,
		battle: {trunc: Math.trunc},
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'SwSh Plus BDSP Pokedex', 'Max Level = 255', 'Default Level = 255'],
		unbanlist: ['Past', 'Unobtainable'],
	},
	{
		name: "[Gen 8] 255 Pure Hackmons",
		desc: "Gen 8 Sword/Shield Pure Hackmons at level 255, with the stat overflow glitch.",
		mod: 'gen8',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Overflow Stat Mod', 'Max Level = 255', 'Default Level = 255'],
		unbanlist: ['Past', 'Unobtainable'],
	},
	{
		name: "[Gen 8 BDSP] 255 Pure Hackmons",
		desc: "Gen 8 Brilliant Diamond/Shining Pearl Pure Hackmons at level 255, with the stat overflow glitch.",
		mod: 'gen8bdsp',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Overflow Stat Mod', 'Max Level = 255', 'Default Level = 255'],
		unbanlist: ['Past', 'Unobtainable'],
	},
	{
		name: "[Gen 6] No EV Limit",
		desc: "Gen 6 Pure Hackmons without the 510 EV limit.",
		mod: 'gen6',
		searchShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Overflow Stat Mod', 'Max Level = 255', 'Default Level = 100'],
		onBegin() {
			this.add('rule', 'No Limits: Pokemon can max all EVs');
		},
	},
	{
		name: "[Gen 4] Glitch Anything Goes",
		desc: "Gen 4 Anything Goes with real cartridge glitches: any Pokemon that can reach the English Rage/Mimic glitch (Smeargle breeding web) or the Japanese D/P Transform faint glitch (learns Transform, Mimic, Copycat, Assist, Metronome, or Rage) can run any four moves except Chatter and Struggle. Pokemon that can reach neither glitch need fully legal movesets.",
		mod: 'gen4',
		searchShow: false,
		ruleset: ['-Nonexistent', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 100', 'Rage Glitch Move Legality'],
	},
	{
		name: "[Gen 3] BH AAA",
		desc: "Balanced Hackmons Almost Any Ability on Gen 3 mechanics: any Pokemon can have almost any ability, played with Balanced Hackmons clauses and bans. BH AAA stands for Balanced Hackmons Almost Any Ability.",
		mod: 'gen3phnn',
		searchShow: false,
		ruleset: ['[Gen 3] Pure Hackmons', '!Obtainable Abilities', 'Max Level = 255', 'Default Level = 100',
			'Species Clause', 'OHKO Clause', 'Evasion Clause', 'Sleep Moves Clause', 'Dry Pass Clause',
			'Enigma Items Mod', 'Enigma Parameters', 'Enigma Single Record Clause'],
		banlist: [
			'Slaking',
			'Huge Power', 'Pure Power', 'Shadow Tag', 'Arena Trap', 'Wonder Guard',
			'Belly Drum',
			'Shadow Rush', 'Shadow Blast', 'Shadow Blitz', 'Shadow Break', 'Shadow End',
			'Shadow Bolt', 'Shadow Chill', 'Shadow Fire', 'Shadow Storm', 'Shadow Wave', 'Shadow Rave',
			'Shadow Down', 'Shadow Mist', 'Shadow Panic', 'Shadow Hold', 'Shadow Half', 'Shadow Shed', 'Shadow Sky',
		],
		unbanlist: ['Demo'],
	},
	{
		name: "[Gen 2] Statuses (Gold/Silver)",
		desc: "Gen 2 Statuses using Gold/Silver mechanics: No Move-2 has 5 base power instead of Crystal's 9.",
		mod: 'gen2gs',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Prestatus', 'No Move Exclusivity'],
		unbanlist: ['No Move-2'],
	},
	{
		name: "[Gen 2] Statuses",
		desc: "Gen 2 Pure Hackmons, but Pokemon can start the battle pre-statused. Uses Crystal mechanics (No Move-2 has 9 base power).",
		mod: 'gen2',
		searchShow: false,
		ruleset: ['-Nonexistent', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Prestatus', 'No Move Exclusivity'],
		unbanlist: ['No Move-2'],
	},
	{
		name: "[Gen 2] SpaceWorld Disguises",
		desc: "Pure Hackmons on the 1997 SpaceWorld demo's decomp-verified battle engine, where Pokemon can disguise as any species and start the battle pre-statused. Unlike Gen 1 Disguises there is no custom typing: the demo derives a Pokemon's types from its species byte, so a disguised Pokemon takes on its disguise's typing. Engine quirks: gen 1-style Counter (any physical type, shared last-damage), gen 1-style partial trapping with Rapid Spin escape, targeted permanent Sandstorm, no-recharge Hyper Beam on KOs, the Explosion HP-byte glitch, the Fly/Dig invulnerability glitch, Special Defense stages only applying after Baton Pass, held type-boost items, and RBY movesets via the working Time Capsule. Also as in the demo: each Pokemon takes its residual damage (including Sandstorm) right after its own action, and a faint skips the rest of that turn's; fixed-damage moves, Flail, Reversal, and Bide ignore type immunity; Protect and Endure never fail and, like Destiny Bond, last until the foe's next action; Spikes, Rain Dance, Sunny Day, Safeguard, Perish Song, Metronome, Mirror Move, and Sleep Talk check accuracy against the foe; Bide adds the last damage dealt again on each turn it stores; OHKO moves fail against a faster target or one that resists them, whatever the levels; Psywave's range wraps at 8 bits (1-125 at level 255); confusion moves respect type immunity; rain and sun double Water and Fire damage and halve the other; 2-5 hit moves are close to evenly split; Thrash, Petal Dance, and Outrage last three or four turns and confuse their user even under Safeguard; every stat change recalculates the stat Gen 1-style, so a stat raise wipes the raiser's own paralysis or burn drop and reapplies the foe's; the demo's HP check bug can make Recover, Soft-Boiled, Milk Drink, and Rest fail at exactly 255 or 511 HP below full; Rest costs a single turn of sleep; Struggle is Normal-typed, so Ghost-types are immune to it; and the demo's held items work at their 30/256 values (King's Rock flinch, Quick Needle, Focus Orb, Sharp Scythe crit chance, Strange Thread accuracy drop). Known conventions: Morning Sun/Synthesis/Moonlight heal their off-hours amount (a random 25-50%), and dual status is not modeled.",
		mod: 'spaceworld',
		searchShow: false,
		ruleset: ['-Nonexistent', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Prestatus', 'SpaceWorld Disguise Mod', 'No Move Exclusivity'],
		banlist: ['No Move-2', 'No Move-SW'],
	},
	{
		name: "[Gen 2] OU",
		desc: "Standard Gold/Silver/Crystal OU. Regular Pokemon, learnsets, and mechanics with no hackmons modding; Species and Sleep clauses apply. Doubles is supported natively by choosing the doubles game type.",
		mod: 'gen2',
		searchShow: false,
		ruleset: ['Standard'],
		banlist: ['Uber', 'Mean Look + Baton Pass', 'Spider Web + Baton Pass'],
	},
	{
		name: "[Gen 2] Ubers",
		desc: "Standard Gold/Silver/Crystal Ubers: every Pokemon is legal, with the standard Species and Sleep clauses. No hackmons modding.",
		mod: 'gen2',
		searchShow: false,
		challengeShow: false,
		ruleset: ['Standard'],
	},
	{
		name: "[Gen 2] SpaceWorld OU",
		desc: "Standard OU played on the 1997 SpaceWorld demo's Pokemon, learnsets, and battle engine (no hackmons modding). Banned: the Ubers Mewtwo and Mew, Smeargle (its only move, Sketch, does nothing in link battles), all held items, Explosion, Self-Destruct, Dig, Fly, OHKO and evasion-raising moves, and moves a Pokemon could only learn from one of the demo's own TMs or HMs (Gen 1 TM and HM moves brought over through the Time Capsule are allowed). Ho-Oh, Sneasel, Togepi, and Leafeo are unavailable. Species, Sleep, and Freeze clauses apply, and PP Ups are only allowed where the Pokemon could have brought them from Gen 1. Pokemon the demo also lists under a beta name use their final name (for example Aipom, not Tail).",
		mod: 'spaceworld',
		searchShow: false,
		ruleset: ['Standard'],
		banlist: ['Uber', 'All Items', 'Explosion', 'Self-Destruct']
	},
	{
		name: "[Gen 2] SpaceWorld Ubers",
		desc: "Standard Ubers played on the 1997 SpaceWorld demo's Pokemon, learnsets, and battle engine (no hackmons modding): every available Pokemon is legal, Mewtwo and Mew included, except Smeargle (its only move, Sketch, does nothing in link battles). Ho-Oh, Sneasel, Togepi, and Leafeo are unavailable. Banned: all held items, Explosion, Self-Destruct, Dig, Fly, OHKO and evasion-raising moves, and moves a Pokemon could only learn from one of the demo's own TMs or HMs (Gen 1 TM and HM moves brought over through the Time Capsule are allowed). Species, Sleep, and Freeze clauses apply, and PP Ups are only allowed where the Pokemon could have brought them from Gen 1. Pokemon the demo also lists under a beta name use their final name (for example Aipom, not Tail).",
		mod: 'spaceworld',
		searchShow: false,
		challengeShow: false,
		ruleset: ['Standard'],
		banlist: ['All Items', 'Explosion', 'Self-Destruct']
	},
	{
		name: "[Gen 2] SpaceWorld Bricks",
		desc: "Only Brick-tier Pokemon are allowed: the 1997 SpaceWorld demo's unfinished placeholders whose base stats are all exactly 50, Smeargle included. Every Brick can use any move, which is what Sketch already allows in practice&mdash;every Brick can learn any of Smeargle's moves, and Smeargle's Sketch copies anything&mdash;so learnset checking, the TM Clause, and the SW97 PP Up restrictions are lifted. Dig, Fly, OHKO moves, and evasion-raising moves are still banned, held items are allowed, and the Species, Sleep, and Freeze clauses apply.",
		mod: 'spaceworld',
		searchShow: false,
		challengeShow: false,
		ruleset: ['Standard', '!Obtainable Moves', '!TM Clause', '!SW97 PP Up Legality', 'No Move Exclusivity'],
		banlist: ['No Move-2', 'No Move-SW'],
		onValidateSet(set) {
			const species = this.dex.species.get(set.species || set.name);
			if (species.tier !== 'Brick') {
				return [
					`${species.name} is not a Brick-tier Pokémon.`,
					`(Only the SpaceWorld demo's all-50 placeholder Pokémon are allowed in SpaceWorld Bricks.)`,
				];
			}
		},
	},
	{
		name: "[Gen 1] Disguises",
		desc: "Gen 1 Pure Hackmons, but Pokemon can have any type, disguise as any species, and even start the game pre-statused.",
		mod: 'gen1phnn',
		//searchShow: false,
		ruleset: ['-Nonexistent', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Disguise Mod', 'No Move Exclusivity', 'Crit Level Overflow'],
		banlist: ['CAP', 'No Move'],
	},
	{
		name: "[Gen 1] Disguises (English)",
		desc: "Gen 1 Disguises using the international (English) mechanics: Blizzard has a 10% chance to freeze and Substitute follows the non-Japanese rules.",
		mod: 'gen1phnneng',
		searchShow: false,
		challengeShow: false,
		ruleset: ['-Nonexistent', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Max Level = 255', 'Default Level = 255', 'Disguise Mod', 'No Move Exclusivity', 'Crit Level Overflow'],
		banlist: ['CAP', 'No Move'],
	},
	{
		name: "[Gen 1] OU",
		desc: "Standard Gen 1 (Red/Blue/Yellow) OU. Regular Pokemon, learnsets, and mechanics with no hackmons modding; Species and Sleep clauses apply. Doubles is supported natively by choosing the doubles game type.",
		mod: 'gen1',
		searchShow: false,
		challengeShow: false,
		ruleset: ['Standard'],
		banlist: ['Uber'],
	},
	{
		name: "[Gen 1] Ubers",
		desc: "Standard Gen 1 (Red/Blue/Yellow) Ubers: every Pokemon is legal, with the standard Species and Sleep clauses. No hackmons modding.",
		mod: 'gen1',
		searchShow: false,
		challengeShow: false,
		ruleset: ['Standard'],
	},
	//////////////////////////////////
	///// Pure Hackmons No Nerfs /////
	//////////////////////////////////
	{
		section: "No Nerfs",
		column: 2,
	},
	{
		name: "[Gen 9 No Nerfs] Standard",
		desc: "Pure Hackmons where Pokemon are at the highest power level across all their available generations. Only species usable in Gen 7, 8, or 9 Pure Hackmons are allowed, plus Jynx-Mega, Marowak-Lavender and the glitch Pokemon with ordinary types and a base stat total of 720 or less. Level 100.",
		mod: 'phnn',
		battle: {trunc: Math.trunc},
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Team Preview', 'Data Preview', 'Species Clause', 'Evasion Clause', 'Freeze Clause Mod', 'Sleep Moves Clause', 'Shadow Tera Clause', 'No Alphas', 'Standard Roster Clause', 'Enigma Items Mod', 'Enigma Parameters'],
		banlist: [
			'CAP',
			'Mewtwo-Shadow', 'Mewtwo-Shadow-Mega-X', 'Lugia-Shadow', 'Arceus-Shadow', 'Mewtwo-Armored',
			'Shadow Plate', 'Shadow Synergy Stone', 'Blank Plate', 'Legend Plate',
			'Question Mark Plate',
			'Shadowinium Z', 'Questinium Z', 'Shadow Cloak', 'Broken Disk', 'Dark Rock', 'Shade Warning',
			'Shadow Rift', 'Glitch Cascade',
			'Shadow Rush', 'Shadow Blast', 'Shadow Blitz', 'Shadow Break', 'Shadow End',
			'Shadow Bolt', 'Shadow Chill', 'Shadow Fire', 'Shadow Storm', 'Shadow Wave', 'Shadow Rave',
			'Shadow Down', 'Shadow Mist', 'Shadow Panic', 'Shadow Hold', 'Shadow Half', 'Shadow Shed', 'Shadow Sky',
			'Glitch',
			'Venusaur-Gmax', 'Charizard-Gmax', 'Blastoise-Gmax', 'Butterfree-Gmax', 'Pikachu-Gmax', 'Meowth-Gmax',
			'Machamp-Gmax', 'Gengar-Gmax', 'Kingler-Gmax', 'Lapras-Gmax', 'Eevee-Gmax', 'Snorlax-Gmax',
			'Garbodor-Gmax', 'Melmetal-Gmax', 'Rillaboom-Gmax', 'Cinderace-Gmax', 'Inteleon-Gmax', 'Corviknight-Gmax',
			'Orbeetle-Gmax', 'Drednaw-Gmax', 'Coalossal-Gmax', 'Flapple-Gmax', 'Appletun-Gmax', 'Sandaconda-Gmax',
			'Toxtricity-Gmax', 'Toxtricity-Low-Key-Gmax', 'Centiskorch-Gmax', 'Hatterene-Gmax', 'Grimmsnarl-Gmax',
			'Alcremie-Gmax', 'Copperajah-Gmax', 'Duraludon-Gmax', 'Urshifu-Gmax', 'Urshifu-Rapid-Strike-Gmax',
			'Raticate-Alola-Totem', 'Marowak-Alola-Totem', 'Gumshoos-Totem', 'Vikavolt-Totem', 'Ribombee-Totem',
			'Araquanid-Totem', 'Lurantis-Totem', 'Salazzle-Totem', 'Togedemaru-Totem', 'Mimikyu-Totem',
			'Mimikyu-Busted-Totem', 'Kommo-o-Totem', 'Hakamo-o-Totem', 'Wishiwashi-Totem',
			'Okidogi-Titan', 'Munkidori-Titan', 'Fezandipiti-Titan',
			'Arceus-Question', 'Xerneas-Neutral',
			'Pikachu-Cosplay', 'Pikachu-Rock-Star', 'Pikachu-Belle', 'Pikachu-Pop-Star', 'Pikachu-PhD', 'Pikachu-Libre',
			'Pichu-Spiky-eared', 'Ogerpon-Wellspring-Tera', 'Ogerpon-Hearthflame-Tera', 'Ogerpon-Cornerstone-Tera',
		],
		unbanlist: ['Past', 'Unobtainable', 'Plain Glitch'],
	},
	{
		name: "[Gen 9 No Nerfs] Extended",
		desc: "No Nerfs Standard, but up to level 255 and every banned Pokemon is allowed.",
		mod: 'phnn',
		battle: {trunc: Math.trunc},
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Team Preview', 'Data Preview', 'Max Level = 255', 'Default Level = 255', 'Prestatus', 'Totem Aura', 'Enigma Items Mod', 'Enigma Parameters'],
		unbanlist: ['Past', 'Future', 'Unobtainable', 'No Move', 'No Move-2', 'No Move-SW', 'Demo', 'Glitch'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 9 No Nerfs] Little Cup",
		desc: "No Nerfs, but only baby Pokemon! Played at level 5.",
		mod: 'phnn',
		searchShow: false,
		battle: {trunc: Math.trunc},
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Team Preview', 'Data Preview', 'Prestatus', 'Totem Aura', 'Little Cup'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 5] Pure Hackmons No Nerfs",
		desc: "Anything directly hackable onto a set and usable in local battles is allowed.",
		mod: 'gen5phnn',
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Overflow Stat Mod', 'Prestatus', 'Totem Aura', 'Max Level = 255', 'Default Level = 100'],
		unbanlist: ['Demo'],
	},
	//////////////////////////////////
	/////// Wondrous Hackmons ////////
	//////////////////////////////////
	{
		section: "Wondrous Hackmons",
		column: 2,
	},
	{
		name: "[Gen 9] Wondrous Hackmons",
		desc: "Pure Hackmons with select clauses and bans for a balanced experience. Permanent Mega formes and the LGPE partner Pikachu/Eevee are usable; Eternatus-Eternamax and the Crowned formes revert to their base formes, with the Rusted Sword/Shield still transforming Zacian/Zamazenta.",
		mod: 'gen9',
		ruleset: ['[Gen 9] Pure Hackmons',
			'Forme Clause', 'Sleep Moves Clause', 'Freeze Clause Mod', 'Dry Pass Clause', 'Evasion Clause', 'Hacked Forme Revert'],
		banlist: [
			'Arena Trap', 'Calyrex-Shadow', 'Innards Out', 'Last Respects', 'Mewtwo-Mega-X', 'Neutralizing Gas', 'Revival Blessing', 'Shadow Tag', 'Shed Tail',
		],
		unbanlist: ['Eternatus-Eternamax', 'Zacian-Crowned', 'Zamazenta-Crowned'],
	},
	{
		name: "[Gen 8] Wondrous Hackmons",
		desc: "A custom Hackmons format with select bans for a balanced experience.",
		mod: 'gen8',
		searchShow: false,
		ruleset: ['-Nonexistent', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod',
			'Endless Battle Clause', 'Freeze Clause Mod', 'Sleep Moves Clause', 'Evasion Clause', 'Forme Clause'],
		banlist: [
			'Arena Trap', 'Eternatus-Eternamax', 'Neutralizing Gas', 'Shadow Tag', 'Zacian-Crowned',
		],
	},
	
	//////////////////////////////////
	/////// Balanced Hackmons ////////
	//////////////////////////////////
	{
		section: "Balanced Hackmons",
		column: 3,
	},
	{
		name: "[Gen 9] Balanced Hackmons",
		desc: `Anything directly hackable onto a set (EVs, IVs, forme, ability, item, and move) and is usable in local battles is allowed.`,
		mod: 'gen9',
		//searchShow: false,
		ruleset: [
			'OHKO Clause', 'Evasion Clause', 'Species Clause', 'Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Sleep Moves Clause',
			'Endless Battle Clause', 'Hackmons Forme Legality', 'Species Reveal Clause', 'Terastal Clause',
		],
		banlist: [
			'Calyrex-Shadow', 'Deoxys-Attack', 'Diancie-Mega', 'Gengar-Mega', 'Mewtwo-Mega-X', 'Mewtwo-Mega-Y', 'Rayquaza-Mega', 'Regigigas', 'Shedinja', 'Slaking', 'Arena Trap',
			'Contrary', 'Gorilla Tactics', 'Hadron Engine', 'Huge Power', 'Illusion', 'Innards Out', 'Libero', 'Liquid Ooze', 'Magnet Pull', 'Moody', 'Neutralizing Gas',
			'Orichalcum Pulse', 'Parental Bond', 'Poison Heal', 'Protean', 'Pure Power', 'Shadow Tag', 'Stakeout', 'Water Bubble', 'Wonder Guard', 'King\'s Rock',
			'Razor Fang', 'Baton Pass', 'Belly Drum', 'Ceaseless Edge', 'Clangorous Soul', 'Dire Claw', 'Electro Shot', 'Fillet Away', 'Imprison', 'Last Respects',
			'Lumina Crash', 'No Retreat', 'Photon Geyser', 'Power Trip', 'Quiver Dance', 'Rage Fist', 'Revival Blessing', 'Shed Tail', 'Sleep Talk', 'Substitute',
			'Shell Smash', 'Tail Glow', 'V-create',
		],
	},
	{
		name: "[Gen 9] National Dex BH",
		desc: `Balanced Hackmons with National Dex elements mixed in.`,
		mod: 'gen9',
		searchShow: false,
		ruleset: [
			'Standard AG', 'NatDex Mod', '!Obtainable',
			'Forme Clause', 'Sleep Moves Clause', 'Ability Clause = 2', 'OHKO Clause', 'Evasion Moves Clause', 'Dynamax Clause', 'CFZ Clause', 'Terastal Clause', '-CAP',
		],
		banlist: [
			'Cramorant-Gorging', 'Calyrex-Shadow', 'Darmanitan-Galar-Zen', 'Eternatus-Eternamax', 'Greninja-Ash', 'Groudon-Primal', 'Rayquaza-Mega', 'Shedinja', 'Terapagos-Stellar', 'Arena Trap',
			'Contrary', 'Gorilla Tactics', 'Hadron Engine', 'Huge Power', 'Illusion', 'Innards Out', 'Magnet Pull', 'Moody', 'Neutralizing Gas', 'Orichalcum Pulse', 'Parental Bond', 'Pure Power',
			'Shadow Tag', 'Stakeout', 'Water Bubble', 'Wonder Guard', 'Gengarite', 'Berserk Gene', 'Belly Drum', 'Bolt Beak', 'Ceaseless Edge', 'Chatter', 'Double Iron Bash', 'Electrify', 'Imprison',
			'Last Respects', 'Octolock', 'Rage Fist', 'Revival Blessing', 'Shed Tail', 'Shell Smash', 'Sleep Talk',
			'Glitch', 'Demo', 'Custom', 'Jynx-Mega', 'Jynxite',
		],
		restricted: ['Arceus'],
		onValidateTeam(team, format) {
			// baseSpecies:count
			const restrictedPokemonCount = new this.dex.Multiset<string>();
			for (const set of team) {
				const species = this.dex.species.get(set.species);
				if (!this.ruleTable.isRestrictedSpecies(species)) continue;
				restrictedPokemonCount.add(species.baseSpecies);
			}
			for (const [baseSpecies, count] of restrictedPokemonCount) {
				if (count > 1) {
					return [
						`You are limited to one ${baseSpecies} forme.`,
						`(You have ${count} ${baseSpecies} forme${count === 1 ? '' : 's'}.)`,
					];
				}
			}
		},
	},
	{
		name: "[Gen 8] Balanced Hackmons",
		desc: `Anything that can be hacked in-game and is usable in local battles is allowed.`,
		mod: 'gen8',
		searchShow: false,
		ruleset: [
			'Standard AG', '!Obtainable',
			'OHKO Clause', 'Dynamax Clause', 'Evasion Moves Clause', 'Sleep Moves Clause', 'Forme Clause',
		],
		banlist: [
			'Future', 'Past', 'LGPE', 'CAP', 'Custom', 'Glitch', 'Demo', 'Jynx-Mega', 'Jynxite', 'Comatose + Sleep Talk',
			'Rusted Sword', 'Calyrex-Shadow', 'Cramorant-Gorging', 'Darmanitan-Galar-Zen', 'Eternatus-Eternamax', 'Shedinja', 'Zacian-Crowned',
			'Double Iron Bash', 'Octolock', 'Shell Smash', 'Bolt Beak', 'Court Change', 'Belly Drum', 'Transform',
			'Wonder Guard', 'Pure Power', 'Huge Power', 'Parental Bond', 'Protean', 'Libero', 'Shadow Tag', 'Arena Trap', 'Moody', 'Water Bubble',
			'Innards Out', 'Magnet Pull', 'Stakeout', 'Illusion', 'Contrary', 'Neutralizing Gas', 'Gorilla Tactics', 'Intrepid Sword',
		],
	},
	{
		name: "[Gen 7] Balanced Hackmons",
		desc: `Anything that can be hacked in-game and is usable in local battles is allowed.`,
		mod: 'gen7',
		searchShow: false,
		ruleset: [
			'Standard AG', '!Obtainable Moves', '!Obtainable Abilities', '!Obtainable Formes', '!EV Limit',
			'OHKO Clause', 'Ability Clause = 2', 'CFZ Clause', 'Evasion Moves Clause', 'Sleep Clause Mod', 'Forme Clause',
		],
		banlist: [
			'Comatose + Sleep Talk', 'Gengarite', 'Groudon-Primal', 'Rayquaza-Mega', 'Chatter',
			'Wonder Guard', 'Pure Power', 'Huge Power', 'Parental Bond', 'Protean', 'Shadow Tag', 'Arena Trap', 'Moody', 'Water Bubble',
			'Innards Out', 'Magnet Pull', 'Stakeout', 'Psychic Surge', 'Illusion', 'Contrary',
		],
	},
	{
		name: "[Gen 6] Balanced Hackmons",
		desc: `Anything that can be hacked in-game and is usable in local battles is allowed.`,
		mod: 'gen6',
		searchShow: false,
		ruleset: [
			'Standard AG', '!Obtainable Moves', '!Obtainable Abilities', '!Obtainable Formes',
			'OHKO Clause', 'Ability Clause = 2', 'Evasion Moves Clause', 'Ate Clause',
		],
		banlist: [
			'Assist', 'Chatter', 'Wonder Guard', 'Pure Power', 'Huge Power', 'Parental Bond', 'Protean',
			'Shadow Tag', 'Arena Trap', 'Moody', 'Groudon-Primal', 'Kyogre-Primal',
		],
	},
	{
		name: "[Gen 5] Balanced Hackmons",
		desc: `Anything that can be hacked in-game and is usable in local battles is allowed, with some bans.`,
		mod: 'gen5',
		searchShow: false,
		ruleset: [
			'Standard', 'Evasion Abilities Clause', 'Sleep Moves Clause', 'Gems Clause', 'Baton Pass Stat Clause',
			'!Obtainable Moves', '!Obtainable Abilities', '!Obtainable Formes', '!EV Limit', 'Sleep Clause Mod',
		],
		banlist: [
			'Arena Trap', 'Drizzle ++ Swift Swim', 'Drought ++ Chlorophyll', 'Sand Rush', 'Shadow Tag',
			'King\'s Rock', 'Razor Fang', 'Soul Dew', 'Assist', 'Swagger',
			'Wonder Guard', 'Pure Power', 'Huge Power',
		],
	},
	{
		name: "[Gen 4] Balanced Hackmons",
		desc: `Anything that can be hacked in-game and is usable in local battles is allowed, with some bans.`,
		mod: 'gen4',
		searchShow: false,
		ruleset: [
			'Standard', 'Evasion Abilities Clause', 'Baton Pass Stat Trap Clause', 'Freeze Clause Mod', 'Sleep Moves Clause', '!Sleep Clause Mod',
			'!Obtainable Moves', '!Obtainable Abilities', '!Obtainable Formes', '!EV Limit', 'Ability Clause = 2',
		],
		banlist: [
			'AG', 'Arena Trap', 'Quick Claw', 'Soul Dew', 'Swagger',
			'Drizzle ++ Swift Swim', 'Drought ++ Chlorophyll',
			'Wonder Guard', 'Pure Power', 'Huge Power', 'Shadow Tag',
		],
	},
	{
		name: "[Gen 1] Balanced Hackmons",
		desc: `Anything that can be hacked in-game and is usable in local battles is allowed, with some bans.`,
		mod: 'gen1',
		searchShow: false,
		ruleset: ['Standard', '!Obtainable Moves'],
		restricted: [
			'Bind', 'Clamp', 'Hypnosis', 'Lovely Kiss', 'Sing', 'Spore', 'Wrap'
		],
	},
	//////////////////////////////////
	//// Random Hackmons Formats /////
	//////////////////////////////////
	{
		section: "Random Hackmons",
		column: 3,
	},
	{
		name: "[Gen 9] Hackmons Cup",
		desc: `Randomized teams of level-balanced Pok&eacute;mon with absolutely any ability, moves, and item.`,
		mod: 'gen9',
		team: 'randomHC',
		//searchShow: false,
		bestOfDefault: true,
		ruleset: ['HP Percentage Mod', 'Cancel Mod'],
		banlist: ['CAP', 'Custom', 'Future', 'LGPE', 'Demo', 'Glitch', 'MissingNo.', 'Pikachu-Cosplay', 'Pichu-Spiky-eared', 'Xerneas-Neutral'],
	},
	{
		name: "[Gen 8] Hackmons Cup",
		desc: `Randomized teams of level-balanced Pok&eacute;mon with absolutely any ability, moves, and item.`,
		mod: 'gen8',
		team: 'randomHC',
		searchShow: false,
		bestOfDefault: true,
		ruleset: ['HP Percentage Mod', 'Cancel Mod'],
		banlist: ['Nonexistent'],
	},
	{
		name: "[Gen 7] Hackmons Cup",
		desc: `Randomized teams of level-balanced Pok&eacute;mon with absolutely any ability, moves, and item.`,
		mod: 'gen7',
		team: 'randomHC',
		searchShow: false,
		bestOfDefault: true,
		ruleset: ['HP Percentage Mod', 'Cancel Mod'],
		banlist: ['Nonexistent'],
	},
	{
		name: "[Gen 6] Hackmons Cup",
		desc: `Randomized teams of level-balanced Pok&eacute;mon with absolutely any ability, moves, and item.`,
		mod: 'gen6',
		team: 'randomHC',
		searchShow: false,
		bestOfDefault: true,
		ruleset: ['HP Percentage Mod', 'Cancel Mod'],
		banlist: ['Nonexistent'],
	},
	{
		name: "[Gen 5] Hackmons Cup",
		desc: `Randomized teams of level-balanced Pok&eacute;mon with absolutely any ability, moves, and item.`,
		mod: 'gen5',
		team: 'randomHC',
		searchShow: false,
		bestOfDefault: true,
		ruleset: ['HP Percentage Mod', 'Cancel Mod'],
		banlist: ['Nonexistent'],
	},
	{
		name: "[Gen 4] Hackmons Cup",
		desc: `Randomized teams of level-balanced Pok&eacute;mon with absolutely any ability, moves, and item.`,
		mod: 'gen4',
		team: 'randomHC',
		searchShow: false,
		bestOfDefault: true,
		ruleset: ['HP Percentage Mod', 'Cancel Mod'],
		banlist: ['Nonexistent'],
	},
	{
		name: "[Gen 3] Hackmons Cup",
		desc: `Randomized teams of level-balanced Pok&eacute;mon with absolutely any ability, moves, and item.`,
		mod: 'gen3',
		team: 'randomHC',
		searchShow: false,
		bestOfDefault: true,
		ruleset: ['HP Percentage Mod', 'Cancel Mod'],
		banlist: ['Nonexistent'],
	},
	{
		name: "[Gen 2] Hackmons Cup",
		desc: `Randomized teams of level-balanced Pok&eacute;mon with absolutely any ability, moves, and item.`,
		mod: 'gen2',
		team: 'randomHC',
		searchShow: false,
		bestOfDefault: true,
		ruleset: ['HP Percentage Mod', 'Cancel Mod'],
		banlist: ['Nonexistent'],
	},
	{
		name: "[Gen 1] Hackmons Cup",
		desc: `Randomized teams of level-balanced Pok&eacute;mon with absolutely any moves, types, and stats.`,
		mod: 'gen1',
		team: 'randomHC',
		searchShow: false,
		bestOfDefault: true,
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Desync Clause Mod', 'Sleep Clause Mod', 'Freeze Clause Mod', 'Team Type Preview'],
		banlist: ['Nonexistent'],
		onModifySpecies(species, target, source, effect) {
			if (!target) return;
			return { ...species, ...(target.set as any).hc };
		},
		onSwitchIn(pokemon) {
			this.add('-start', pokemon, 'typechange', pokemon.getTypes(true).join('/'), '[silent]');
			for (const i in pokemon.species.baseStats) {
				if (i === 'spd') continue;
				this.add('-start', pokemon, `${pokemon.species.baseStats[i as keyof StatsTable]}${i === 'spa' ? 'spc' : i}`, '[silent]');
			}
		},
	},
	{
		name: "[Gen 9] Broken Cup",
		desc: `[Gen 9] Hackmons Cup but with only the most powerful Pok&eacute;mon, moves, abilities, and items.`,
		team: 'randomHC',
		//searchShow: false,
		bestOfDefault: true,
		ruleset: ['HP Percentage Mod', 'Cancel Mod'],
		banlist: ['All Pokemon', 'All Abilities', 'All Items', 'All Moves'],
		unbanlist: [
			'10,000,000 Volt Thunderbolt', 'Abomasnow-Mega', 'Absol-Mega', 'Accelerock', 'Acid Spray', 'Adaptability', 'Aeroblast',
			'Aerodactyl-Mega', 'Aftermath', 'Aggron', 'Aggron-Mega', 'Aguav Berry', 'Air Balloon', 'Air Slash', 'Alakazam-Mega',
			'Alluring Voice', 'Altaria-Mega', 'Ampharos-Mega', 'Analytic', 'Anchor Shot', 'Anger Shell', 'Annihilape', 'Anticipation',
			'Apple Acid', 'Aqua Step', 'Arcanine', 'Arcanine-Hisui', 'Archaludon', 'Archeops', 'Arena Trap', 'Armarouge', 'Armor Cannon',
			'Aromatherapy', 'Articuno', 'Articuno-Galar', 'As One (Glastrier)', 'As One (Spectrier)', 'Assault Vest', 'Astral Barrage',
			'Attack Order', 'Audino-Mega', 'Aura Sphere', 'Axe Kick', 'Azelf', 'Baddy Bad', 'Baneful Bunker', 'Banette-Mega',
			'Barb Barrage', 'Basculegion', 'Basculegion-F', 'Baton Pass', 'Baxcalibur', 'Beads of Ruin', 'Beak Blast', 'Beast Boost',
			'Behemoth Bash', 'Behemoth Blade', 'Belly Drum', 'Berserk', 'Bitter Blade', 'Bitter Malice', 'Blacephalon', 'Blastoise',
			'Blastoise-Mega', 'Blaziken', 'Blaziken-Mega', 'Blazing Torque', 'Bleakwind Storm', 'Blissey', 'Blizzard', 'Blood Moon',
			'Blue Flare', 'Blunder Policy', 'Body Press', 'Body Slam', 'Bolt Beak', 'Bolt Strike', 'Boomburst', 'Bouncy Bubble',
			'Brave Bird', 'Bright Powder', 'Brute Bonnet', 'Bug Buzz', 'Bullet Punch', 'Burning Bulwark', 'Buzzwole', 'Buzzy Buzz',
			'Calm Mind', 'Calyrex-Ice', 'Calyrex-Shadow', 'Camerupt-Mega', 'Catastropika', 'Ceaseless Edge', 'Celebi', 'Celesteela',
			'Centiskorch', 'Ceruledge', 'Charizard', 'Charizard-Mega-X', 'Charizard-Mega-Y', 'Chatter', 'Chesnaught', 'Chesto Berry',
			'Chi-Yu', 'Chien-Pao', 'Chilan Berry', 'Chilling Neigh', 'Chilly Reception', 'Choice Band', 'Choice Scarf', 'Choice Specs',
			'Cinderace', 'Circle Throw', 'Clanging Scales', 'Clangorous Soul', 'Clangorous Soulblaze', 'Clear Amulet', 'Clear Body',
			'Clear Smog', 'Close Combat', 'Cloyster', 'Cobalion', 'Coil', 'Collision Course', 'Comatose', 'Combat Torque', 'Competitive',
			'Compound Eyes', 'Contrary', 'Core Enforcer', 'Cosmic Power', 'Cotton Guard', 'Court Change', 'Covert Cloak', 'Crabhammer',
			'Cresselia', 'Crobat', 'Cross Chop', 'Curse', 'Custap Berry', 'Dark Pulse', 'Darkest Lariat', 'Darkrai',
			'Darmanitan-Galar-Zen', 'Darmanitan-Zen', 'Decidueye', 'Decidueye-Hisui', 'Defend Order', 'Defiant', 'Defog', 'Delphox',
			'Deoxys', 'Deoxys-Attack', 'Deoxys-Defense', 'Deoxys-Speed', 'Desolate Land', 'Dialga', 'Dialga-Origin', 'Diamond Storm',
			'Diancie', 'Diancie-Mega', 'Dire Claw', 'Disable', 'Discharge', 'Dondozo', 'Doom Desire', 'Double Iron Bash', 'Download',
			'Draco Meteor', 'Draco Plate', 'Dragapult', 'Dragon Ascent', 'Dragon Dance', 'Dragon Darts', 'Dragon Energy', 'Dragon Hammer',
			'Dragon Pulse', 'Dragon Tail', 'Dragonite', 'Drain Punch', 'Dread Plate', 'Drill Peck', 'Drizzle', 'Drought', 'Drum Beating',
			'Dry Skin', 'Duraludon', 'Dusknoir', 'Dynamax Cannon', 'Earth Eater', 'Earth Plate', 'Earth Power', 'Earthquake',
			'Eerie Spell', 'Effect Spore', 'Eject Pack', 'Electivire', 'Electric Surge', 'Electro Drift', 'Emboar', 'Empoleon',
			'Enamorus', 'Enamorus-Therian', 'Encore', 'Energy Ball', 'Entei', 'Eruption', 'Espeon', 'Esper Wing', 'Eternatus',
			'Eternatus-Eternamax', 'Exeggutor', 'Exeggutor-Alola', 'Expanding Force', 'Expert Belt', 'Explosion', 'Extreme Evoboost',
			'Extreme Speed', 'Fake Out', 'Feraligatr', 'Fezandipiti', 'Fickle Beam', 'Fiery Wrath', 'Figy Berry', 'Filter',
			'Fire Blast', 'Fire Lash', 'First Impression', 'Fishious Rend', 'Fist Plate', 'Flame Body', 'Flame Charge', 'Flame Plate',
			'Flamethrower', 'Flare Blitz', 'Flareon', 'Flash Cannon', 'Fleur Cannon', 'Flip Turn', 'Floaty Fall', 'Florges',
			'Flower Trick', 'Fluffy', 'Flutter Mane', 'Focus Blast', 'Focus Sash', 'Forewarn', 'Foul Play', 'Freeze-Dry', 'Freezing Glare',
			'Freezy Frost', 'Frost Breath', 'Full Metal Body', 'Fur Coat', 'Fusion Bolt', 'Fusion Flare', 'Future Sight', 'G-Max Befuddle',
			'G-Max Cannonade', 'G-Max Centiferno', 'G-Max Resonance', 'G-Max Steelsurge', 'G-Max Stonesurge', 'G-Max Sweetness',
			'G-Max Vine Lash', 'G-Max Volcalith', 'G-Max Wildfire', 'G-Max Wind Rage', 'Gallade-Mega', 'Garchomp', 'Garchomp-Mega',
			'Gardevoir-Mega', 'Gear Grind', 'Genesect', 'Genesis Supernova', 'Gengar-Mega', 'Gholdengo', 'Giga Drain', 'Gigaton Hammer',
			'Giratina', 'Giratina-Origin', 'Glaceon', 'Glacial Lance', 'Glaive Rush', 'Glalie-Mega', 'Glare', 'Glastrier', 'Glimmora',
			'Glitzy Glow', 'Gogoat', 'Golisopod', 'Good as Gold', 'Goodra', 'Goodra-Hisui', 'Gooey', 'Gorilla Tactics', 'Gouging Fire',
			'Grassy Surge', 'Grav Apple', 'Great Tusk', 'Greninja', 'Greninja-Ash', 'Grim Neigh', 'Groudon', 'Groudon-Primal',
			'Guardian of Alola', 'Gunk Shot', 'Guzzlord', 'Gyarados', 'Gyarados-Mega', 'Hadron Engine', 'Hammer Arm', 'Haxorus',
			'Haze', 'Head Charge', 'Head Smash', 'Headlong Rush', 'Heal Bell', 'Heal Order', 'Healing Wish', 'Heart Swap', 'Heat Crash',
			'Heat Wave', 'Heatran', 'Heavy-Duty Boots', 'Heracross-Mega', 'High Horsepower', 'High Jump Kick', 'Hippowdon', 'Ho-Oh',
			'Hone Claws', 'Hoopa', 'Hoopa-Unbound', 'Horn Leech', 'Houndoom-Mega', 'Huge Power', 'Hurricane', 'Hustle', 'Hydreigon',
			'Hydrapple', 'Hydro Pump', 'Hydro Steam', 'Hyper Drill', 'Iapapa Berry', 'Ice Beam', 'Ice Hammer', 'Ice Scales', 'Ice Shard',
			'Ice Spinner', 'Icicle Plate', 'Illusion', 'Imposter', 'Incineroar', 'Infernape', 'Innards Out', 'Insect Plate', 'Inteleon',
			'Intimidate', 'Intrepid Sword', 'Iron Barbs', 'Iron Boulder', 'Iron Bundle', 'Iron Crown', 'Iron Hands', 'Iron Head',
			'Iron Jugulis', 'Iron Leaves', 'Iron Moth', 'Iron Plate', 'Iron Tail', 'Iron Thorns', 'Iron Treads', 'Iron Valiant',
			'Ivy Cudgel', 'Jet Punch', 'Jirachi', 'Jolteon', 'Judgment', 'Jungle Healing', 'Kangaskhan-Mega', 'Kartana', 'Keldeo',
			'Keldeo-Resolute', 'King\'s Rock', 'King\'s Shield', 'Kingambit', 'Kingdra', 'Knock Off', 'Kommo-o', 'Koraidon', 'Kyogre',
			'Kyogre-Primal', 'Kyurem', 'Kyurem-Black', 'Kyurem-White', 'Landorus', 'Landorus-Therian', 'Lapras', 'Last Respects', 'Latias',
			'Latias-Mega', 'Latios', 'Latios-Mega', 'Lava Plume', 'Leaf Blade', 'Leaf Storm', 'Leafeon', 'Leech Life', 'Leech Seed',
			'Leftovers', 'Leppa Berry', 'Let\'s Snuggle Forever', 'Levitate', 'Libero', 'Liechi Berry', 'Life Orb', 'Light Screen',
			'Light That Burns the Sky', 'Light of Ruin', 'Lightning Rod', 'Liquidation', 'Lopunny-Mega', 'Lovely Kiss', 'Low Kick',
			'Lucario', 'Lucario-Mega', 'Lugia', 'Lum Berry', 'Lumina Crash', 'Lunala', 'Lunar Blessing', 'Lunar Dance', 'Lunge',
			'Luster Purge', 'Mach Punch', 'Magearna', 'Magic Bounce', 'Magic Guard', 'Magical Torque', 'Magma Storm', 'Magmortar',
			'Magnezone', 'Mago Berry', 'Make It Rain', 'Malicious Moonsault', 'Malignant Chain', 'Mamoswine', 'Manaphy', 'Manectric-Mega',
			'Marshadow', 'Marvel Scale', 'Matcha Gotcha', 'Max Guard', 'Meadow Plate', 'Megahorn', 'Meganium', 'Melmetal', 'Meloetta',
			'Meloetta-Pirouette', 'Memento', 'Menacing Moonraze Maelstrom', 'Mental Herb', 'Meowscarada', 'Mesprit', 'Metagross',
			'Metagross-Mega', 'Meteor Mash', 'item: Metronome', 'Mew', 'Mewtwo', 'Mewtwo-Mega-X', 'Mewtwo-Mega-Y', 'Mighty Cleave',
			'Milk Drink', 'Milotic', 'Mind Plate', 'Mind\'s Eye', 'Minimize', 'Miraidon', 'Mirror Herb', 'Mist Ball', 'Misty Surge',
			'Mold Breaker', 'Moltres', 'Moltres-Galar', 'Moody', 'Moonblast', 'Moongeist Beam', 'Moonlight', 'Morning Sun', 'Mortal Spin',
			'Mountain Gale', 'Moxie', 'Multiscale', 'Munkidori', 'Muscle Band', 'Mystical Fire', 'Mystical Power', 'Naganadel',
			'Nasty Plot', 'Natural Cure', 'Nature\'s Madness', 'Necrozma', 'Necrozma-Dawn-Wings', 'Necrozma-Dusk-Mane', 'Necrozma-Ultra',
			'Neuroforce', 'Neutralizing Gas', 'Night Daze', 'Night Shade', 'Nihilego', 'No Retreat', 'Noivern', 'Noxious Torque',
			'Nuzzle', 'Oblivion Wing', 'Obstruct', 'Oceanic Operetta', 'Octolock', 'Ogerpon', 'Ogerpon-Cornerstone', 'Ogerpon-Hearthflame',
			'Ogerpon-Wellspring', 'Okidogi', 'Opportunist', 'Orichalcum Pulse', 'Origin Pulse', 'Outrage', 'Overdrive', 'Overheat',
			'Pain Split', 'Palafin-Hero', 'Palkia', 'Palkia-Origin', 'Parental Bond', 'Parting Shot', 'Pecharunt', 'Perish Body',
			'Perish Song', 'Petaya Berry', 'Pheromosa', 'Photon Geyser', 'Pidgeot-Mega', 'Pinsir-Mega', 'Pixie Plate', 'Plasma Fists',
			'Play Rough', 'Poison Heal', 'Poison Point', 'Poison Touch', 'Pollen Puff', 'Poltergeist', 'Population Bomb', 'Porygon-Z',
			'Power Gem', 'Power Trip', 'Power Whip', 'Prankster', 'Precipice Blades', 'Primarina', 'Primordial Sea', 'Prism Armor',
			'Probopass', 'Protean', 'Protect', 'Psyblade', 'Psychic Fangs', 'Psychic Surge', 'move:Psychic', 'Psycho Boost', 'Psyshield Bash',
			'Psystrike', 'Pulverizing Pancake', 'Pure Power', 'Purifying Salt', 'Pursuit', 'Pyro Ball', 'Quaquaval', 'Quick Claw',
			'Quiver Dance', 'Rage Fist', 'Raging Bolt', 'Raging Bull', 'Raging Fury', 'Raikou', 'Rapid Spin', 'Rayquaza', 'Rayquaza-Mega',
			'Razor Claw', 'Recover', 'Red Card', 'Reflect', 'Regenerator', 'Regice', 'Regidrago', 'Regieleki', 'Regigigas', 'Regirock',
			'Registeel', 'Reshiram', 'Rest', 'Revelation Dance', 'Revival Blessing', 'Rhyperior', 'Rillaboom', 'Roar', 'Roaring Moon',
			'Rocky Helmet', 'Roost', 'Rough Skin', 'Ruination', 'Sacred Fire', 'Sacred Sword', 'Salac Berry', 'Salamence', 'Salamence-Mega',
			'Salt Cure', 'Samurott', 'Samurott-Hisui', 'Sandsear Storm', 'Sandy Shocks', 'Sap Sipper', 'Sappy Seed', 'Scald', 'Sceptile',
			'Sceptile-Mega', 'Scizor-Mega', 'Scope Lens', 'Scream Tail', 'Searing Shot', 'Searing Sunraze Smash', 'Secret Sword',
			'Seed Flare', 'Seismic Toss', 'Serene Grace', 'Serperior', 'Shadow Ball', 'Shadow Bone', 'Shadow Shield', 'Shadow Sneak',
			'Shadow Tag', 'Sharpedo-Mega', 'Shaymin', 'Shaymin-Sky', 'Shed Skin', 'Shed Tail', 'Sheer Force', 'Shell Side Arm',
			'Shell Smash', 'Shield Dust', 'Shift Gear', 'Silk Scarf', 'Silk Trap', 'Silvally', 'Simple', 'Sinister Arrow Raid',
			'Sitrus Berry', 'Sizzly Slide', 'Skeledirge', 'Sky Plate', 'Slack Off', 'Slaking', 'Sleep Powder', 'Slither Wing',
			'Slowbro-Mega', 'Sludge Bomb', 'Sludge Wave', 'Snarl', 'Snipe Shot', 'Snorlax', 'Soft-Boiled', 'Solgaleo', 'Solid Rock',
			'Soul-Heart', 'Soul-Stealing 7-Star Strike', 'Spacial Rend', 'Sparkly Swirl', 'Spectral Thief', 'Spectrier', 'Speed Boost',
			'Spikes', 'Spiky Shield', 'Spin Out', 'Spirit Break', 'Spirit Shackle', 'Splash Plate', 'Splintered Stormshards',
			'Splishy Splash', 'Spooky Plate', 'Spore', 'Springtide Storm', 'Stakataka', 'Stakeout', 'Stamina', 'Static', 'Stealth Rock',
			'Steam Eruption', 'Steelix-Mega', 'Sticky Web', 'Stoked Sparksurfer', 'Stone Axe', 'Stone Edge', 'Stone Plate', 'Stored Power',
			'Storm Drain', 'Storm Throw', 'Strange Steam', 'Strength Sap', 'Sturdy', 'Sucker Punch', 'Suicune', 'Sunsteel Strike',
			'Super Fang', 'Supercell Slam', 'Superpower', 'Supreme Overlord', 'Surf', 'Surging Strikes', 'Swampert', 'Swampert-Mega',
			'Sword of Ruin', 'Swords Dance', 'Sylveon', 'Synthesis', 'Tablets of Ruin', 'Tachyon Cutter', 'Tail Glow', 'Tangling Hair',
			'Tangrowth', 'Tapu Bulu', 'Tapu Fini', 'Tapu Koko', 'Tapu Lele', 'Taunt', 'Techno Blast', 'Teleport', 'Tera Blast',
			'Tera Starstorm', 'Terapagos-Stellar', 'Terapagos-Terastal', 'Teravolt', 'Terrakion', 'Thermal Exchange', 'Thick Fat',
			'Thousand Arrows', 'Thousand Waves', 'Throat Spray', 'Thunder Cage', 'Thunder Wave', 'Thunder', 'Thunderbolt', 'Thunderclap',
			'Thunderous Kick', 'Thundurus', 'Thundurus-Therian', 'Tidy Up', 'Ting-Lu', 'Tinted Lens', 'Togekiss', 'Topsy-Turvy',
			'Torch Song', 'Tornadus', 'Tornadus-Therian', 'Torterra', 'Tough Claws', 'Toxic Chain', 'Toxic Debris', 'Toxic Plate',
			'Toxic Spikes', 'Toxic', 'Tri Attack', 'Triage', 'Triple Arrows', 'Triple Axel', 'Turboblaze', 'Type: Null', 'Typhlosion',
			'Typhlosion-Hisui', 'Tyranitar', 'Tyranitar-Mega', 'U-turn', 'Umbreon', 'Unaware', 'Unburden', 'Ursaluna', 'Ursaluna-Bloodmoon',
			'Urshifu', 'Urshifu-Rapid-Strike', 'Uxie', 'V-create', 'Vanilluxe', 'Vaporeon', 'Venusaur', 'Venusaur-Mega', 'Vessel of Ruin',
			'Victini', 'Victory Dance', 'Virizion', 'Volcanion', 'Volcarona', 'Volt Absorb', 'Volt Switch', 'Volt Tackle', 'Walking Wake',
			'Walrein', 'Water Absorb', 'Water Bubble', 'Water Shuriken', 'Water Spout', 'Waterfall', 'Wave Crash', 'Weakness Policy',
			'Well-Baked Body', 'Whirlwind', 'White Herb', 'Wicked Blow', 'Wicked Torque', 'Wide Lens', 'Wiki Berry', 'Wild Charge',
			'Wildbolt Storm', 'Will-O-Wisp', 'Wise Glasses', 'Wish', 'Wishiwashi-School', 'Wo-Chien', 'Wonder Guard', 'Wood Hammer',
			'Wyrdeer', 'Xerneas', 'Xurkitree', 'Yawn', 'Yveltal', 'Zacian', 'Zacian-Crowned', 'Zamazenta', 'Zamazenta-Crowned', 'Zap Plate',
			'Zapdos', 'Zapdos-Galar', 'Zarude', 'Zekrom', 'Zeraora', 'Zing Zap', 'Zippy Zap', 'Zygarde', 'Zygarde-Complete',
		],
	},
	{
		name: "[Gen 8] Broken Cup",
		desc: '',
		searchShow: false,
		team: 'randomHC',
		ruleset: ['HP Percentage Mod', 'Cancel Mod'],
		banlist: ['All Pokemon', 'All Abilities', 'All Items', 'All Moves'],
		unbanlist: [
			// Trimmed down from Gen 9 Broken Cup
			'10,000,000 Volt Thunderbolt', 'Abomasnow-Mega', 'Absol-Mega', 'Accelerock', 'Acid Spray', 'Adaptability', 'Aeroblast', 'Aerodactyl-Mega',
			'Aftermath', 'Aggron', 'Aggron-Mega', 'Aguav Berry', 'Air Balloon', 'Air Slash', 'Alakazam-Mega', 'Altaria-Mega', 'Ampharos-Mega', 'Analytic',
			'Anchor Shot', 'Anticipation', 'Arcanine', 'Arcanine-Hisui', 'Archeops', 'Arena Trap', 'Aromatherapy', 'Articuno', 'Articuno-Galar',
			'As One (Glastrier)', 'As One (Spectrier)', 'Assault Vest', 'Astral Barrage', 'Attack Order', 'Audino-Mega', 'Aura Sphere', 'Azelf', 'Baddy Bad',
			'Baneful Bunker', 'Banette-Mega', 'Basculegion', 'Basculegion-F', 'Baton Pass', 'Beak Blast', 'Beast Boost', 'Behemoth Bash', 'Behemoth Blade',
			'Belly Drum', 'Berserk', 'Blacephalon', 'Blastoise', 'Blastoise-Mega', 'Blaziken', 'Blaziken-Mega', 'Bleakwind Storm', 'Blissey', 'Blizzard',
			'Blue Flare', 'Blunder Policy', 'Body Press', 'Body Slam', 'Bolt Beak', 'Bolt Strike', 'Boomburst', 'Bouncy Bubble', 'Brave Bird', 'Bright Powder',
			'Bug Buzz', 'Bullet Punch', 'Buzzwole', 'Buzzy Buzz', 'Calm Mind', 'Calyrex-Ice', 'Calyrex-Shadow', 'Camerupt-Mega', 'Catastropika', 'Celebi',
			'Celesteela', 'Centiskorch', 'Charizard', 'Charizard-Mega-X', 'Charizard-Mega-Y', 'Chatter', 'Chesnaught', 'Chesto Berry', 'Chilan Berry',
			'Chilling Neigh', 'Choice Band', 'Choice Scarf', 'Choice Specs', 'Cinderace', 'Circle Throw', 'Clanging Scales', 'Clangorous Soul',
			'Clangorous Soulblaze', 'Clear Body', 'Clear Smog', 'Close Combat', 'Cloyster', 'Cobalion', 'Coil', 'Comatose', 'Competitive', 'Compound Eyes',
			'Contrary', 'Core Enforcer', 'Cosmic Power', 'Cotton Guard', 'Court Change', 'Crabhammer', 'Cresselia', 'Crobat', 'Cross Chop', 'Curse',
			'Custap Berry', 'Dark Pulse', 'Darkest Lariat', 'Darkrai', 'Darmanitan-Galar-Zen', 'Darmanitan-Zen', 'Decidueye', 'Decidueye-Hisui',
			'Defend Order', 'Defiant', 'Defog', 'Delphox', 'Deoxys', 'Deoxys-Attack', 'Deoxys-Defense', 'Deoxys-Speed', 'Desolate Land', 'Dialga',
			'Dialga-Origin', 'Diamond Storm', 'Diancie', 'Diancie-Mega', 'Disable', 'Discharge', 'Doom Desire', 'Double Iron Bash', 'Download', 'Draco Meteor',
			'Draco Plate', 'Dragapult', 'Dragon Ascent', 'Dragon Dance', 'Dragon Darts', 'Dragon Energy', 'Dragon Hammer', 'Dragon Pulse', 'Dragon Tail',
			'Dragonite', 'Drain Punch', 'Dread Plate', 'Drill Peck', 'Drizzle', 'Drought', 'Drum Beating', 'Dry Skin', 'Duraludon', 'Dusknoir',
			'Dynamax Cannon', 'Earth Plate', 'Earth Power', 'Earthquake', 'Eerie Spell', 'Effect Spore', 'Eject Pack', 'Electivire', 'Electric Surge',
			'Emboar', 'Empoleon', 'Enamorus', 'Enamorus-Therian', 'Encore', 'Energy Ball', 'Entei', 'Eruption', 'Espeon', 'Esper Wing', 'Eternatus',
			'Eternatus-Eternamax', 'Exeggutor', 'Exeggutor-Alola', 'Expanding Force', 'Expert Belt', 'Explosion', 'Extreme Evoboost', 'Extreme Speed',
			'Fake Out', 'Feraligatr', 'Figy Berry', 'Filter', 'Fire Blast', 'Fire Lash', 'First Impression', 'Fishious Rend', 'Fist Plate', 'Flame Body',
			'Flame Charge', 'Flame Plate', 'Flamethrower', 'Flare Blitz', 'Flareon', 'Flash Cannon', 'Fleur Cannon', 'Flip Turn', 'Floaty Fall', 'Florges',
			'Fluffy', 'Focus Blast', 'Focus Sash', 'Forewarn', 'Foul Play', 'Freeze-Dry', 'Freezing Glare', 'Freezy Frost', 'Frost Breath', 'Full Metal Body',
			'Fur Coat', 'Fusion Bolt', 'Fusion Flare', 'Future Sight', 'G-Max Befuddle', 'G-Max Cannonade', 'G-Max Centiferno', 'G-Max Resonance',
			'G-Max Steelsurge', 'G-Max Stonesurge', 'G-Max Sweetness', 'G-Max Vine Lash', 'G-Max Volcalith', 'G-Max Wildfire', 'G-Max Wind Rage',
			'Gallade-Mega', 'Garchomp', 'Garchomp-Mega', 'Gardevoir-Mega', 'Gear Grind', 'Genesect', 'Genesis Supernova', 'Gengar-Mega', 'Giga Drain',
			'Giratina', 'Giratina-Origin', 'Glaceon', 'Glacial Lance', 'Glalie-Mega', 'Glare', 'Glastrier', 'Glitzy Glow', 'Gogoat', 'Golisopod', 'Goodra',
			'Goodra-Hisui', 'Gooey', 'Gorilla Tactics', 'Grassy Surge', 'Grav Apple', 'Greninja', 'Greninja-Ash', 'Grim Neigh', 'Groudon', 'Groudon-Primal',
			'Guardian of Alola', 'Gunk Shot', 'Guzzlord', 'Gyarados', 'Gyarados-Mega', 'Hammer Arm', 'Haxorus', 'Haze', 'Head Charge', 'Head Smash',
			'Headlong Rush', 'Heal Bell', 'Heal Order', 'Healing Wish', 'Heart Swap', 'Heat Crash', 'Heat Wave', 'Heatran', 'Heavy-Duty Boots',
			'Heracross-Mega', 'High Horsepower', 'High Jump Kick', 'Hippowdon', 'Ho-Oh', 'Hone Claws', 'Hoopa', 'Hoopa-Unbound', 'Horn Leech', 'Houndoom-Mega',
			'Huge Power', 'Hurricane', 'Hustle', 'Hydreigon', 'Hydro Pump', 'Iapapa Berry', 'Ice Beam', 'Ice Hammer', 'Ice Scales', 'Ice Shard',
			'Icicle Plate', 'Illusion', 'Imposter', 'Incineroar', 'Infernape', 'Innards Out', 'Insect Plate', 'Inteleon', 'Intimidate', 'Intrepid Sword',
			'Iron Barbs', 'Iron Head', 'Iron Plate', 'Iron Tail', 'item: Metronome', 'Jirachi', 'Jolteon', 'Judgment', 'Jungle Healing', 'Kangaskhan-Mega',
			'Kartana', 'Keldeo', 'Keldeo-Resolute', 'King\'s Rock', 'King\'s Shield', 'Kingdra', 'Knock Off', 'Kommo-o', 'Kyogre', 'Kyogre-Primal', 'Kyurem',
			'Kyurem-Black', 'Kyurem-White', 'Landorus', 'Landorus-Therian', 'Lapras', 'Latias', 'Latias-Mega', 'Latios', 'Latios-Mega', 'Lava Plume',
			'Leaf Blade', 'Leaf Storm', 'Leafeon', 'Leech Life', 'Leech Seed', 'Leftovers', 'Leppa Berry', 'Let\'s Snuggle Forever', 'Levitate', 'Libero',
			'Liechi Berry', 'Life Orb', 'Light of Ruin', 'Light Screen', 'Light That Burns the Sky', 'Lightning Rod', 'Liquidation', 'Lopunny-Mega',
			'Lovely Kiss', 'Low Kick', 'Lucario', 'Lucario-Mega', 'Lugia', 'Lum Berry', 'Lunala', 'Lunar Blessing', 'Lunar Dance', 'Lunge', 'Luster Purge',
			'Mach Punch', 'Magearna', 'Magic Bounce', 'Magic Guard', 'Magma Storm', 'Magmortar', 'Magnezone', 'Mago Berry', 'Make It Rain',
			'Malicious Moonsault', 'Mamoswine', 'Manaphy', 'Manectric-Mega', 'Marshadow', 'Marvel Scale', 'Max Guard', 'Meadow Plate', 'Megahorn', 'Meganium',
			'Melmetal', 'Meloetta', 'Meloetta-Pirouette', 'Memento', 'Menacing Moonraze Maelstrom', 'Mental Herb', 'Mesprit', 'Metagross', 'Metagross-Mega',
			'Meteor Mash', 'Mew', 'Mewtwo', 'Mewtwo-Mega-X', 'Mewtwo-Mega-Y', 'Milk Drink', 'Milotic', 'Mind Plate', 'Minimize', 'Mist Ball', 'Misty Surge',
			'Mold Breaker', 'Moltres', 'Moltres-Galar', 'Moody', 'Moonblast', 'Moongeist Beam', 'Moonlight', 'Morning Sun', 'Mortal Spin', 'Moxie',
			'Multiscale', 'Muscle Band', 'Mystical Fire', 'Naganadel', 'Nasty Plot', 'Natural Cure', 'Nature\'s Madness', 'Necrozma', 'Necrozma-Dawn-Wings',
			'Necrozma-Dusk-Mane', 'Necrozma-Ultra', 'Neuroforce', 'Neutralizing Gas', 'Night Daze', 'Night Shade', 'Nihilego', 'No Retreat', 'Noivern',
			'Nuzzle', 'Oblivion Wing', 'Obstruct', 'Oceanic Operetta', 'Octolock', 'Origin Pulse', 'Outrage', 'Overdrive', 'Overheat', 'Pain Split', 'Palkia',
			'Palkia-Origin', 'Parental Bond', 'Parting Shot', 'Perish Body', 'Perish Song', 'Petaya Berry', 'Pheromosa', 'Photon Geyser', 'Pidgeot-Mega',
			'Pinsir-Mega', 'Pixie Plate', 'Plasma Fists', 'Play Rough', 'Poison Heal', 'Poison Point', 'Poison Touch', 'Pollen Puff', 'Poltergeist',
			'Porygon-Z', 'Power Gem', 'Power Trip', 'Power Whip', 'Prankster', 'Precipice Blades', 'Primarina', 'Primordial Sea', 'Prism Armor', 'Probopass',
			'Protean', 'Protect', 'move:Psychic', 'Psychic Fangs', 'Psychic Surge', 'Psycho Boost', 'Psyshield Bash', 'Psystrike', 'Pulverizing Pancake',
			'Pure Power', 'Pursuit', 'Pyro Ball', 'Quick Claw', 'Quiver Dance', 'Rage Fist', 'Raikou', 'Rapid Spin', 'Rayquaza', 'Rayquaza-Mega', 'Razor Claw',
			'Recover', 'Red Card', 'Reflect', 'Regenerator', 'Regice', 'Regidrago', 'Regieleki', 'Regigigas', 'Regirock', 'Registeel', 'Reshiram', 'Rest',
			'Revelation Dance', 'Rhyperior', 'Rillaboom', 'Roar', 'Rocky Helmet', 'Roost', 'Rough Skin', 'Sacred Fire', 'Sacred Sword', 'Salac Berry',
			'Salamence', 'Salamence-Mega', 'Samurott', 'Samurott-Hisui', 'Sandsear Storm', 'Sap Sipper', 'Sappy Seed', 'Scald', 'Sceptile', 'Sceptile-Mega',
			'Scizor-Mega', 'Scope Lens', 'Searing Shot', 'Searing Sunraze Smash', 'Secret Sword', 'Seed Flare', 'Seismic Toss', 'Serene Grace', 'Serperior',
			'Shadow Ball', 'Shadow Bone', 'Shadow Shield', 'Shadow Sneak', 'Shadow Tag', 'Sharpedo-Mega', 'Shaymin', 'Shaymin-Sky', 'Shed Skin', 'Sheer Force',
			'Shell Side Arm', 'Shell Smash', 'Shield Dust', 'Shift Gear', 'Silk Scarf', 'Silvally', 'Simple', 'Sinister Arrow Raid', 'Sitrus Berry',
			'Sizzly Slide', 'Sky Plate', 'Slack Off', 'Slaking', 'Sleep Powder', 'Slowbro-Mega', 'Sludge Bomb', 'Sludge Wave', 'Snarl', 'Snipe Shot',
			'Snorlax', 'Soft-Boiled', 'Solgaleo', 'Solid Rock', 'Soul-Heart', 'Soul-Stealing 7-Star Strike', 'Spacial Rend', 'Sparkly Swirl', 'Spectral Thief',
			'Spectrier', 'Speed Boost', 'Spikes', 'Spiky Shield', 'Spin Out', 'Spirit Break', 'Spirit Shackle', 'Splash Plate', 'Splintered Stormshards',
			'Splishy Splash', 'Spooky Plate', 'Spore', 'Springtide Storm', 'Stakataka', 'Stakeout', 'Stamina', 'Static', 'Stealth Rock', 'Steam Eruption',
			'Steelix-Mega', 'Sticky Web', 'Stoked Sparksurfer', 'Stone Edge', 'Stone Plate', 'Stored Power', 'Storm Drain', 'Storm Throw', 'Strange Steam',
			'Strength Sap', 'Sturdy', 'Sucker Punch', 'Suicune', 'Sunsteel Strike', 'Super Fang', 'Superpower', 'Surf', 'Surging Strikes', 'Swampert',
			'Swampert-Mega', 'Swords Dance', 'Sylveon', 'Synthesis', 'Tail Glow', 'Tangling Hair', 'Tangrowth', 'Tapu Bulu', 'Tapu Fini', 'Tapu Koko',
			'Tapu Lele', 'Taunt', 'Techno Blast', 'Teleport', 'Teravolt', 'Terrakion', 'Thick Fat', 'Thousand Arrows', 'Thousand Waves', 'Throat Spray',
			'Thunder', 'Thunder Cage', 'Thunder Wave', 'Thunderbolt', 'Thundurus', 'Thundurus-Therian', 'Tinted Lens', 'Togekiss', 'Topsy-Turvy', 'Tornadus',
			'Tornadus-Therian', 'Torterra', 'Tough Claws', 'Toxic', 'Toxic Plate', 'Toxic Spikes', 'Tri Attack', 'Triage', 'Triple Axel', 'Turboblaze',
			'Type: Null', 'Typhlosion', 'Typhlosion-Hisui', 'Tyranitar', 'Tyranitar-Mega', 'U-turn', 'Umbreon', 'Unaware', 'Unburden', 'Ursaluna', 'Urshifu',
			'Urshifu-Rapid-Strike', 'Uxie', 'V-create', 'Vanilluxe', 'Vaporeon', 'Venusaur', 'Venusaur-Mega', 'Victini', 'Victory Dance', 'Virizion',
			'Volcanion', 'Volcarona', 'Volt Absorb', 'Volt Switch', 'Volt Tackle', 'Walrein', 'Water Absorb', 'Water Bubble', 'Water Shuriken', 'Water Spout',
			'Waterfall', 'Wave Crash', 'Weakness Policy', 'Well-Baked Body', 'Whirlwind', 'White Herb', 'Wicked Blow', 'Wide Lens', 'Wiki Berry',
			'Wild Charge', 'Wildbolt Storm', 'Will-O-Wisp', 'Wise Glasses', 'Wish', 'Wishiwashi-School', 'Wonder Guard', 'Wood Hammer', 'Wyrdeer', 'Xerneas',
			'Xurkitree', 'Yawn', 'Yveltal', 'Zacian', 'Zacian-Crowned', 'Zamazenta', 'Zamazenta-Crowned', 'Zap Plate', 'Zapdos', 'Zapdos-Galar', 'Zarude',
			'Zekrom', 'Zeraora', 'Zing Zap', 'Zippy Zap', 'Zygarde', 'Zygarde-Complete',
			'Snorlax-Gmax', 'Charizard-Gmax', 'Pikachu-Gmax', 'Eevee-Gmax', 'Butterfree-Gmax', 'Meowth-Gmax', 'Corviknight-Gmax', 'Alcremie-Gmax',
			'Drednaw-Gmax', 'Machamp-Gmax', 'Gengar-Gmax', 'Toxtricity-Gmax', 'Melmetal-Gmax', 'Coalossal-Gmax', 'Sandaconda-Gmax', 'Centiskorch-Gmax',
			'Grimmsnarl-Gmax', 'Hatterene-Gmax', 'Copperajah-Gmax', 'Duraludon-Gmax', 'Flapple-Gmax', 'Appletun-Gmax', 'Orbeetle-Gmax', 'Garbodor-Gmax',
			'Kingler-Gmax', 'Lapras-Gmax', 'Inteleon-Gmax', 'Cinderace-Gmax', 'Rillaboom-Gmax', 'Venusaur-Gmax',
		],
	},
	//////////////////////////////////
	///// Disguises / Custom Game ////
	//////////////////////////////////
	{
		section: "Custom Games",
		column: 3,
	},
	{
		name: "[Gen 9 No Nerfs] Custom Disguises",
		mod: 'phnn',
		searchShow: true,
		battle: {trunc: Math.trunc},
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Max Team Size = 24', 'Max Move Count = 24', 'Max Level = 9999', 'Default Level = 9999', 'Disguise Mod', 'Totem Aura', 'Enigma Items Mod', 'Enigma Parameters', 'Custom Move Stats'],
		unbanlist: ['No Move', 'No Move-2', 'No Move-SW', 'Demo', 'Glitch'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 9 Champions] Custom Disguises",
		mod: 'champions',
		searchShow: false,
		battle: {trunc: Math.trunc},
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Max Team Size = 24', 'Max Move Count = 24', 'Max Level = 9999', 'Default Level = 9999', 'Disguise Mod', 'Totem Aura', 'Enigma Items Mod', 'Enigma Parameters', 'Custom Move Stats'],
		unbanlist: ['No Move', 'No Move-2', 'No Move-SW', 'Demo', 'Glitch'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 9] Custom Disguises",
		mod: 'gen9',
		searchShow: false,
		battle: {trunc: Math.trunc},
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Max Team Size = 24', 'Max Move Count = 24', 'Max Level = 9999', 'Default Level = 9999', 'Disguise Mod', 'Totem Aura', 'Enigma Items Mod', 'Enigma Parameters', 'Custom Move Stats'],
		unbanlist: ['No Move', 'No Move-2', 'No Move-SW', 'Demo', 'Glitch'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 8] Custom Disguises",
		mod: 'gen8',
		searchShow: false,
		battle: {trunc: Math.trunc},
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Max Team Size = 24', 'Max Move Count = 24', 'Max Level = 9999', 'Default Level = 9999', 'Disguise Mod', 'Totem Aura', 'Enigma Items Mod', 'Enigma Parameters', 'Custom Move Stats'],
		unbanlist: ['No Move', 'No Move-2', 'No Move-SW', 'Demo', 'Glitch'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 8] BDSP Custom Disguises",
		mod: 'gen8bdsp',
		searchShow: false,
		battle: {trunc: Math.trunc},
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Max Team Size = 24', 'Max Move Count = 24', 'Max Level = 9999', 'Default Level = 9999', 'Disguise Mod', 'Totem Aura', 'Enigma Items Mod', 'Enigma Parameters', 'Custom Move Stats'],
		unbanlist: ['No Move', 'No Move-2', 'No Move-SW', 'Demo', 'Glitch'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 7] Custom Disguises",
		mod: 'gen7',
		searchShow: false,
		battle: {trunc: Math.trunc},
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Max Team Size = 24', 'Max Move Count = 24', 'Max Level = 9999', 'Default Level = 9999', 'Disguise Mod', 'Totem Aura', 'Enigma Items Mod', 'Enigma Parameters', 'Custom Move Stats'],
		unbanlist: ['No Move', 'No Move-2', 'No Move-SW', 'Demo', 'Glitch'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 7] Let's Go Custom Disguises",
		mod: 'gen7letsgo',
		searchShow: false,
		battle: {trunc: Math.trunc},
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Max Team Size = 24', 'Max Move Count = 24', 'Max Level = 9999', 'Default Level = 9999', 'Disguise Mod', 'Totem Aura', 'Enigma Items Mod', 'Enigma Parameters', 'Custom Move Stats'],
		unbanlist: ['No Move', 'No Move-2', 'No Move-SW', 'Demo', 'Glitch'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 6] Custom Disguises",
		mod: 'gen6',
		searchShow: false,
		battle: {trunc: Math.trunc},
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Max Team Size = 24', 'Max Move Count = 24', 'Max Level = 9999', 'Default Level = 9999', 'Disguise Mod', 'Totem Aura', 'Enigma Items Mod', 'Enigma Parameters', 'Custom Move Stats'],
		unbanlist: ['No Move', 'No Move-2', 'No Move-SW', 'Demo', 'Glitch'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 5] Custom Disguises",
		mod: 'gen5',
		searchShow: false,
		battle: {trunc: Math.trunc},
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Max Team Size = 24', 'Max Move Count = 24', 'Max Level = 9999', 'Default Level = 9999', 'Disguise Mod', 'Totem Aura', 'Enigma Items Mod', 'Enigma Parameters', 'Custom Move Stats'],
		unbanlist: ['No Move', 'No Move-2', 'No Move-SW', 'Demo', 'Glitch'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 4] Custom Disguises",
		mod: 'gen4',
		searchShow: false,
		battle: {trunc: Math.trunc},
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Max Team Size = 24', 'Max Move Count = 24', 'Max Level = 9999', 'Default Level = 9999', 'Disguise Mod', 'Totem Aura', 'Enigma Items Mod', 'Enigma Parameters', 'Custom Move Stats'],
		unbanlist: ['No Move', 'No Move-2', 'No Move-SW', 'Demo', 'Glitch'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 3] Custom Disguises",
		mod: 'gen3',
		searchShow: false,
		battle: {trunc: Math.trunc},
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Desync Clause Mod', 'Max Team Size = 24', 'Max Move Count = 24', 'Max Level = 9999', 'Default Level = 9999', 'Disguise Mod', 'Totem Aura', 'Enigma Items Mod', 'Enigma Parameters', 'Custom Move Stats'],
		unbanlist: ['No Move', 'No Move-2', 'No Move-SW', 'Demo', 'Glitch Gen 3'],
		banlist: ['CAP', 'Glitch Gen 1', 'Glitch Gen 2'],
	},
	{
		name: "[Gen 2] Custom Disguises",
		mod: 'gen2',
		searchShow: false,
		battle: {trunc: Math.trunc},
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Desync Clause Mod', 'Max Team Size = 24', 'Max Move Count = 24', 'Max Level = 9999', 'Default Level = 9999', 'Disguise Mod', 'Totem Aura', 'Custom Move Stats'],
		unbanlist: ['No Move', 'No Move-2', 'No Move-SW', 'Demo', 'Glitch Gen 2'],
		banlist: ['CAP', 'Glitch Gen 1', 'Glitch Gen 3', 'Decamark', '? (00FC)', '- (019C)'],
	},
	{
		name: "[Gen 2] SpaceWorld Custom Disguises",
		desc: "Custom Disguises on the 1997 SpaceWorld demo's battle engine, with the demo's Pokemon, stats, moves, and type chart.",
		mod: 'spaceworld',
		searchShow: false,
		battle: {trunc: Math.trunc},
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Desync Clause Mod', 'Max Team Size = 24', 'Max Move Count = 24', 'Max Level = 9999', 'Default Level = 9999', 'Disguise Mod', 'Totem Aura', 'Custom Move Stats'],
		unbanlist: ['No Move', 'No Move-2', 'No Move-SW', 'Demo'],
		banlist: ['CAP', 'Glitch', 'Decamark', '? (00FC)', '- (019C)'],
	},
	{
		name: "[Gen 1] Custom Disguises",
		mod: 'gen1',
		searchShow: false,
		battle: {trunc: Math.trunc},
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Desync Clause Mod', 'Max Team Size = 24', 'Max Move Count = 24', 'Max Level = 9999', 'Default Level = 9999', 'Disguise Mod', 'Totem Aura', 'No Move Exclusivity', 'Custom Move Stats'],
		unbanlist: ['No Move', 'Glitch Gen 1'],
		banlist: ['CAP', 'Glitch Gen 2', 'Glitch Gen 3', '????? (GS 00)', '????? (GS FC)', '????? (GS FE)', '????? (GS FF)', '????? (Crystal 00)', '????? (Crystal FC)', '????? (Crystal FE)', '????? (Crystal FF)', 'Decamark', '? (00FC)', '- (019C)'],
	},
	{
		name: "[Gen 9] ROM Hacks Regular [EXPERIMENTAL]",
		desc: "A ROM hack played the way the game allows: each Pokemon only has moves it learns and an ability it has in the hack. Upload the hack's patch file in the teambuilder; you can only battle someone who uploaded the identical patch.",
		mod: 'gen9',
		searchShow: false,
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', '-Nonexistent', 'Obtainable Formes', 'ROM Hack Legality', 'ROM Hack Regular'],
	},
	{
		name: "[Gen 9] ROM Hacks Hackmons [EXPERIMENTAL]",
		desc: "Pure Hackmons inside a ROM hack: any move, ability and item of the hack on any of its Pokemon, with the Pure Hackmons limits of the hack's generation. Upload the hack's patch file in the teambuilder; you can only battle someone who uploaded the identical patch.",
		mod: 'gen9',
		searchShow: false,
		ruleset: ['ROM Hack Legality'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 9] ROM Hacks Disguises [EXPERIMENTAL]",
		desc: "Custom Disguises with the Pokemon, moves, abilities and items of a ROM hack. Upload the hack's patch file in the teambuilder; you can only battle someone who uploaded the identical patch.",
		mod: 'gen9',
		searchShow: false,
		battle: {trunc: Math.trunc},
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Max Team Size = 24', 'Max Move Count = 24', 'Max Level = 9999', 'Default Level = 100', 'Disguise Mod', 'Totem Aura', 'ROM Hack Legality', 'Custom Move Stats'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 9] ROM Hacks [EXPERIMENTAL]",
		desc: "The earlier name of ROM Hacks Disguises, kept so saved teams, challenges and replays still work.",
		mod: 'gen9',
		searchShow: false,
		challengeShow: false,
		tournamentShow: false,
		battle: {trunc: Math.trunc},
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Max Team Size = 24', 'Max Move Count = 24', 'Max Level = 9999', 'Default Level = 100', 'Disguise Mod', 'Totem Aura', 'ROM Hack Legality', 'Custom Move Stats'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 9] Custom Game",
		mod: 'gen9',
		searchShow: false,
		debug: true,
		battle: {trunc: Math.trunc},
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Max Team Size = 24', 'Max Move Count = 24', 'Max Level = 9999', 'Default Level = 100'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 8] Custom Game",
		mod: 'gen8',
		searchShow: false,
		debug: true,
		battle: {trunc: Math.trunc},
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Max Team Size = 24', 'Max Move Count = 24', 'Max Level = 9999', 'Default Level = 100'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 7] Custom Game",
		mod: 'gen7',
		searchShow: false,
		debug: true,
		battle: {trunc: Math.trunc},
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Max Team Size = 24', 'Max Move Count = 24', 'Max Level = 9999', 'Default Level = 100'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 6] Custom Game",
		mod: 'gen6',
		searchShow: false,
		debug: true,
		battle: {trunc: Math.trunc},
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Max Team Size = 24', 'Max Move Count = 24', 'Max Level = 9999', 'Default Level = 100'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 5] Custom Game",
		mod: 'gen5',
		searchShow: false,
		debug: true,
		battle: {trunc: Math.trunc},
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Max Team Size = 24', 'Max Move Count = 24', 'Max Level = 9999', 'Default Level = 100'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 4] Custom Game",
		mod: 'gen4',
		searchShow: false,
		debug: true,
		battle: {trunc: Math.trunc},
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Max Team Size = 24', 'Max Move Count = 24', 'Max Level = 9999', 'Default Level = 100'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 3] Custom Game",
		mod: 'gen3',
		searchShow: false,
		debug: true,
		battle: {trunc: Math.trunc},
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Desync Clause Mod', 'Max Team Size = 24', 'Max Move Count = 24', 'Max Level = 9999', 'Default Level = 100'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 2] Custom Game",
		mod: 'gen2',
		searchShow: false,
		debug: true,
		battle: {trunc: Math.trunc},
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Max Team Size = 24', 'Max Move Count = 24', 'Max Level = 9999', 'Default Level = 100'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 1] Custom Game",
		mod: 'gen1',
		searchShow: false,
		debug: true,
		battle: {trunc: Math.trunc},
		ruleset: ['HP Percentage Mod', 'Cancel Mod', 'Max Team Size = 24', 'Max Move Count = 24', 'Max Level = 9999', 'Default Level = 100'],
		banlist: ['CAP'],
	},
	{
		name: "[Gen 9] OM Mashup",
		mod: 'gen9',
		searchShow: false,
		challengeShow: false,
		ruleset: [
			'NatDex Mod', 'Inverse Mod', 'OM Unobtainable Moves', 'Alphabet Cup Move Legality',
			'Camomons Mod', '350 Cup Mod', 'Flipped Mod', 'Scalemons Mod', 'Bonus Type Mod',
			'Tier Shift Mod', 'Revelationmons Mod', 'Re-Evolution Mod', 'Broken Record Mod',
			'Force of the Fallen Mod', 'Category Swap Mod', 'Godly Gift Mod', 'Bad \'n Boosted Mod', 'Data Preview',
		],
		banlist: ['CAP'],
	},
];

const overlayDir = process.env.PHNN_BETA_CONTENT;
if (overlayDir) {
	try {
		require(overlayDir + '/formats.js').apply(Formats);
	} catch (err) {
		console.error(`PHNN_BETA_CONTENT formats overlay failed: ${err}`);
	}
}

const formatNames = new Set(Formats.map(format => 'name' in format ? format.name : ''));
for (const format of Formats) {
	if (!('name' in format)) continue;
	if (format.ruleset?.some(rule => formatNames.has(rule))) continue;
	(format as { ruleset?: string[] }).ruleset = [...(format.ruleset || []), 'Custom Disguises Exclusives'];
}
