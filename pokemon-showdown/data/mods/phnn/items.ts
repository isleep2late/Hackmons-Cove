const SW_EVIOLITE: string[] = ['ballerine', 'ditto', 'farfetchd', 'farfetchdsw', 'golppy', 'hanamogura', 'happa', 'minicorn', 'pachimee', 'paon', 'para', 'pinsir', 'pinsirmega', 'pinsirsw', 'puku', 'shuckle', 'slowbro', 'slowbromega', 'slowbrosw', 'tangel', 'trifox', 'twinz'];

export const Items: import('../../../sim/dex-items').ModdedItemDataTable = {
	drashberry: null,
	eggantberry: null,
	ginemaberry: null,
	pumkinberry: null,
	tougaberry: null,
	yagoberry: null,

	souldew: {
		inherit: true,
		onBasePower: undefined, // no inherit
		onModifySpAPriority: 1,
		onModifySpA(spa, pokemon) {
			if (pokemon.baseSpecies.num === 380 || pokemon.baseSpecies.num === 381) {
				return this.chainModify(1.5);
			}
		},
		onModifySpDPriority: 2,
		onModifySpD(spd, pokemon) {
			if (pokemon.baseSpecies.num === 380 || pokemon.baseSpecies.num === 381) {
				return this.chainModify(1.5);
			}
		},
		shortDesc: "If holder is a Latias or Latios, its Sp. Atk and Sp. Def are 1.5x.",
		desc: "If held by a Latias or Latios, this item raises the holder's Special Attack and Special Defense by 50% each (Pre-Gen 7 mechanics).",
	},
	berserkgene: {
		inherit: true,
		isNonstandard: null,
		shortDesc: "On switch-in, raises holder's Attack by 2 and confuses it. Single use.",
		desc: "On switch-in, raises the holder's Attack by 2 stages and confuses it. This item is consumed on use.",
	},
	pinkbow: {
		inherit: true,
		isNonstandard: null,
		shortDesc: "Holder's Normal-type moves have 1.1x power.",
		desc: "The power of the holder's Normal-type moves is multiplied by 1.1.",
	},
	polkadotbow: {
		inherit: true,
		isNonstandard: null,
		shortDesc: "Holder's Normal-type moves have 1.1x power.",
		desc: "The power of the holder's Normal-type moves is multiplied by 1.1.",
	},
	shadowsynergystone: {
		name: "Shadow Synergy Stone",
		spritenum: 345,
		megaStone: {"Mewtwo": "Mewtwo-Shadow-Mega-X"},
		itemUser: ["Mewtwo", "Mewtwo-Shadow"],
		onTakeItem(item, source) {
			return !item.megaStone?.[source.baseSpecies.baseSpecies];
		},
		num: 0,
		gen: 9,
		shortDesc: "Mega Evolves Mewtwo or Shadow Mewtwo into Shadow Mega Mewtwo X.",
	},
	shadowiniumz: {
		name: "Shadowinium Z",
		spritenum: 642,
		onTakeItem: false,
		zMove: true,
		zMoveType: "Shadow",
		num: 0,
		gen: 9,
		shortDesc: "If holder has a Shadow move, this item allows it to use a Shadow Z-Move.",
	},
	questiniumz: {
		name: "Questinium Z",
		spritenum: 642,
		onTakeItem: false,
		zMove: true,
		zMoveType: "???",
		num: 0,
		gen: 9,
		shortDesc: "If holder has a ??? move, this item allows it to use a typeless Z-Move.",
	},
	shadowcloak: {
		name: "Shadow Cloak",
		spritenum: 444,
		fling: {
			basePower: 10,
		},
		onBasePowerPriority: 15,
		onBasePower(basePower, user, target, move) {
			if (move.type === 'Shadow') {
				return this.chainModify([4915, 4096]);
			}
		},
		num: 0,
		gen: 9,
		shortDesc: "Holder's Shadow-type moves have 1.2x power.",
	},
	brokendisk: {
		name: "Broken Disk",
		spritenum: 444,
		fling: {
			basePower: 10,
		},
		onBasePowerPriority: 15,
		onBasePower(basePower, user, target, move) {
			if (move.type === '???') {
				return this.chainModify([4915, 4096]);
			}
		},
		num: 0,
		gen: 9,
		shortDesc: "Holder's ???-type moves have 1.2x power.",
	},
	darkrock: {
		name: "Dark Rock",
		// The item sheet's generic Poke Ball tile, on purpose: a placeholder until someone draws it
		// (then add the png under sprites/phnn/ and map it in the client's getItemIcon).
		spritenum: 0,
		fling: {
			basePower: 60,
		},
		num: 0,
		gen: 9,
		shortDesc: "Holder's use of Shadow Sky lasts 8 turns instead of 5.",
	},
	shadowplate: {
		name: "Shadow Plate",
		spritenum: 8,
		onPlate: 'Shadow',
		onBasePowerPriority: 15,
		onBasePower(basePower, user, target, move) {
			if (move && move.type === 'Shadow') {
				return this.chainModify([4915, 4096]);
			}
		},
		onTakeItem(item, pokemon, source) {
			if ((source && source.baseSpecies.num === 493) || pokemon.baseSpecies.num === 493) {
				return false;
			}
			return true;
		},
		forcedForme: "Arceus-Shadow",
		num: 0,
		gen: 9,
		shortDesc: "Holder's Shadow-type moves have 1.2x power; Judgment is Shadow type; turns Arceus into its Shadow forme.",
	},
	questionmarkplate: {
		name: "Question Mark Plate",
		spritenum: 8,
		onPlate: '???',
		onBasePowerPriority: 15,
		onBasePower(basePower, user, target, move) {
			if (move && move.type === '???') {
				return this.chainModify([4915, 4096]);
			}
		},
		onTakeItem(item, pokemon, source) {
			if ((source && source.baseSpecies.num === 493) || pokemon.baseSpecies.num === 493) {
				return false;
			}
			return true;
		},
		forcedForme: "Arceus-Question",
		num: 0,
		gen: 9,
		shortDesc: "Holder's ???-type moves have 1.2x power; Judgment is typeless; turns Arceus into its ??? forme.",
	},

	eviolite: {
		inherit: true,
		onModifyDef(def, pokemon) {
			if (pokemon.baseSpecies.nfe || SW_EVIOLITE.includes(pokemon.baseSpecies.id)) {
				return this.chainModify(1.5);
			}
		},
		onModifySpD(spd, pokemon) {
			if (pokemon.baseSpecies.nfe || SW_EVIOLITE.includes(pokemon.baseSpecies.id)) {
				return this.chainModify(1.5);
			}
		},
		shortDesc: "If holder's species can evolve, or could in the SpaceWorld demo or GS prototypes, its Def and Sp. Def are 1.5x.",
		desc: "If the holder's species can evolve, its Defense and Special Defense are multiplied by 1.5. This also applies to species that could evolve in the Space World '97 demo or the leaked Gold/Silver prototypes: Ballerine, Ditto, Farfetch'd, Golppy, Minicorn, Para, Pinsir, Shuckle, Slowbro, Tangel, Trifox, and Twinz, including their SW formes and even after Mega Evolution. Shuckle qualifies because the prototypes contain a cut Shuckle evolution (Pending 06).",
	},

	blankplate: {
		name: "Blank Plate",
		spritenum: 463,
		onPlate: 'Normal',
		onTakeItem(item, pokemon, source) {
			if ((source && source.baseSpecies.num === 493) || pokemon.baseSpecies.num === 493) {
				return false;
			}
			return true;
		},
		num: 0,
		gen: 9,
		shortDesc: "Judgment is Normal type. Arceus stays its base Normal forme.",
		desc: "A common stone tablet. The holder's Judgment becomes Normal type, and Arceus keeps its base Normal-type forme. Engraving: Three beings whose power can hold both time and space fixed.",
	},
	legendplate: {
		name: "Legend Plate",
		spritenum: 610,
		fling: {
			basePower: 90,
		},
		onTakeItem(item, pokemon, source) {
			if ((source && source.baseSpecies.num === 493) || pokemon.baseSpecies.num === 493) {
				return false;
			}
			return true;
		},
		num: 0,
		gen: 9,
		shortDesc: "Judgment becomes the type that hits the target hardest and changes the holder to that type.",
		desc: "When the holder uses Judgment, the move becomes a type that is super effective against the selected target, prioritizing double weaknesses; ties are broken by which type best resists the target's primary type (immunities first), then its secondary type, then at random. The holder's own type changes to match before the attack. Engraving: From all creations, over all creations, does the Original One watch over all.",
	},
	metalpowder: {
		inherit: true,
		isNonstandard: null,
		onModifyDef(def, pokemon) {
			if (pokemon.baseSpecies.id === 'ditto' || pokemon.species.id === 'ditto') {
				return this.chainModify(2);
			}
		},
		onModifySpDPriority: 2,
		onModifySpD(spd, pokemon) {
			if (pokemon.baseSpecies.id === 'ditto' || pokemon.species.id === 'ditto') {
				return this.chainModify(1.5);
			}
		},
		shortDesc: "If holder is a Ditto: 2x Defense, 1.5x Sp. Def, even while transformed.",
		desc: "If held by a Ditto, its Defense is doubled and its Special Defense is raised by 50%. This works even while the holder is transformed, and for Pokemon that have transformed into a Ditto.",
	},
	kingsrock: {
		inherit: true,
		onModifyMove(move) {
			if (move.category !== 'Status') {
				if (!move.secondaries) move.secondaries = [];
				for (const secondary of move.secondaries) {
					if (secondary.volatileStatus === 'flinch') return;
				}
				move.secondaries.push({
					chance: 12,
					volatileStatus: 'flinch',
				});
			}
		},
		shortDesc: "Holder's attacks without a flinch chance gain a 12% chance to flinch.",
		desc: "Holder's attacks without a chance to make the target flinch gain a 12% chance to make the target flinch, the Generation 2 rate of 30/256.",
	},
	quickclaw: {
		inherit: true,
		onFractionalPriority(priority, pokemon, target, move) {
			if (move.category === 'Status' && pokemon.hasAbility('myceliummight')) return;
			if (priority <= 0 && this.randomChance(60, 256)) {
				this.add('-activate', pokemon, this.effect.fullname);
				return 0.1;
			}
		},
		shortDesc: "Each turn, holder has a 23.4% chance to move first in its priority bracket.",
		desc: "Each turn, this item has a 23.4% chance, the Generation 2 rate of 60/256, to allow the holder to move first in its priority bracket.",
	},
	focusband: {
		inherit: true,
		onDamage(damage, target, source, effect) {
			if (this.randomChance(30, 256) && damage >= target.hp && effect && effect.effectType === 'Move') {
				this.add('-activate', target, this.effect.fullname);
				return target.hp - 1;
			}
		},
		shortDesc: "Holder has a 11.7% chance to survive an attack that would KO it with 1 HP.",
		desc: "If the holder is about to be knocked out by an attack, it has a 11.7% chance, the Generation 2 rate of 30/256, to survive with 1 HP.",
	},
	brightpowder: {
		inherit: true,
		onModifyAccuracy(accuracy) {
			if (typeof accuracy !== 'number') return;
			return accuracy - 20;
		},
		shortDesc: "The accuracy of attacks against the holder is decreased by a flat 20%.",
		desc: "The accuracy of attacks against the holder is decreased by a flat 20 percentage points, as in Generation 2, instead of the modern 0.9x multiplier.",
	},
	focussash: {
		inherit: true,
		onDamage: undefined,
		onTryHit(target, source, move) {
			if (target !== source && target.hp === target.maxhp) {
				target.addVolatile('focussash');
			}
		},
		condition: {
			duration: 1,
			onDamage(damage, target, source, effect) {
				if (effect && effect.effectType === 'Move' && damage >= target.hp) {
					this.effectState.activated = true;
					return target.hp - 1;
				}
			},
			onAnyAfterMove() {
				this.effectState.target.removeVolatile('focussash');
			},
			onEnd(target) {
				if (this.effectState.activated) target.useItem(undefined, this.effectState.sourceEffect);
			},
		},
		shortDesc: "If holder is at full HP, it survives every hit of that one move with 1 HP. Single use.",
		desc: "If the holder is at full HP when a move first strikes it, every hit of that same move that would knock it out instead leaves it with 1 HP, and hits after the first deal no damage; the Focus Sash is then consumed. This is Generation 4 behavior: the full-HP check only arms the effect, and the survival clamp is keyed to that armed state rather than to current HP, which is why one Sash absorbs an entire multi-hit move. The nuance is that this protection is scoped to the single move that armed it, exactly as in Generation 4, so a different attacker's move later in the same turn is not survived.",
	},
	griseousorb: {
		inherit: true,
		onTakeItem: false,
		shortDesc: "If holder is a Giratina, its Ghost/Dragon moves are 1.2x. Cannot be removed.",
		desc: "If held by a Giratina, its Ghost- and Dragon-type moves have 1.2x power. This item cannot be removed from any holder or knocked off, as in Generation 4.",
	},
	dragonscale: {
		inherit: true,
		onBasePower(basePower, user, target, move) {
			if (move.type === 'Dragon') {
				return this.chainModify([4915, 4096]);
			}
		},
		shortDesc: "Holder's Dragon-type attacks have 1.2x power.",
		desc: "Holder's Dragon-type attacks have 1.2x power, restoring its Generation 2 role as a held Dragon booster.",
	},
	figyberry: {
		inherit: true,
		onUpdate(pokemon) {
			if (pokemon.hp <= pokemon.maxhp / 2) {
				pokemon.eatItem();
			}
		},
		onTryEatItem(item, pokemon) {
			if (!this.runEvent('TryHeal', pokemon, null, this.effect, pokemon.baseMaxhp / 2)) return false;
		},
		onEat(pokemon) {
			this.heal(pokemon.baseMaxhp / 2);
			if (pokemon.getNature().minus === 'atk') {
				pokemon.addVolatile('confusion');
			}
		},
		shortDesc: "Restores 1/2 max HP at 1/2 max HP or less; confuses if -Atk Nature. Single use.",
		desc: "Restores 1/2 of the holder's maximum HP when it falls to 1/2 of its maximum HP or less, combining the Generation 3 trigger point with the Generation 7 heal amount. Confuses the holder if its Nature lowers Attack. Single use.",
	},
	wikiberry: {
		inherit: true,
		onUpdate(pokemon) {
			if (pokemon.hp <= pokemon.maxhp / 2) {
				pokemon.eatItem();
			}
		},
		onTryEatItem(item, pokemon) {
			if (!this.runEvent('TryHeal', pokemon, null, this.effect, pokemon.baseMaxhp / 2)) return false;
		},
		onEat(pokemon) {
			this.heal(pokemon.baseMaxhp / 2);
			if (pokemon.getNature().minus === 'spa') {
				pokemon.addVolatile('confusion');
			}
		},
		shortDesc: "Restores 1/2 max HP at 1/2 max HP or less; confuses if -SpA Nature. Single use.",
		desc: "Restores 1/2 of the holder's maximum HP when it falls to 1/2 of its maximum HP or less, combining the Generation 3 trigger point with the Generation 7 heal amount. Confuses the holder if its Nature lowers Special Attack. Single use.",
	},
	magoberry: {
		inherit: true,
		onUpdate(pokemon) {
			if (pokemon.hp <= pokemon.maxhp / 2) {
				pokemon.eatItem();
			}
		},
		onTryEatItem(item, pokemon) {
			if (!this.runEvent('TryHeal', pokemon, null, this.effect, pokemon.baseMaxhp / 2)) return false;
		},
		onEat(pokemon) {
			this.heal(pokemon.baseMaxhp / 2);
			if (pokemon.getNature().minus === 'spe') {
				pokemon.addVolatile('confusion');
			}
		},
		shortDesc: "Restores 1/2 max HP at 1/2 max HP or less; confuses if -Spe Nature. Single use.",
		desc: "Restores 1/2 of the holder's maximum HP when it falls to 1/2 of its maximum HP or less, combining the Generation 3 trigger point with the Generation 7 heal amount. Confuses the holder if its Nature lowers Speed. Single use.",
	},
	aguavberry: {
		inherit: true,
		onUpdate(pokemon) {
			if (pokemon.hp <= pokemon.maxhp / 2) {
				pokemon.eatItem();
			}
		},
		onTryEatItem(item, pokemon) {
			if (!this.runEvent('TryHeal', pokemon, null, this.effect, pokemon.baseMaxhp / 2)) return false;
		},
		onEat(pokemon) {
			this.heal(pokemon.baseMaxhp / 2);
			if (pokemon.getNature().minus === 'spd') {
				pokemon.addVolatile('confusion');
			}
		},
		shortDesc: "Restores 1/2 max HP at 1/2 max HP or less; confuses if -SpD Nature. Single use.",
		desc: "Restores 1/2 of the holder's maximum HP when it falls to 1/2 of its maximum HP or less, combining the Generation 3 trigger point with the Generation 7 heal amount. Confuses the holder if its Nature lowers Special Defense. Single use.",
	},
	iapapaberry: {
		inherit: true,
		onUpdate(pokemon) {
			if (pokemon.hp <= pokemon.maxhp / 2) {
				pokemon.eatItem();
			}
		},
		onTryEatItem(item, pokemon) {
			if (!this.runEvent('TryHeal', pokemon, null, this.effect, pokemon.baseMaxhp / 2)) return false;
		},
		onEat(pokemon) {
			this.heal(pokemon.baseMaxhp / 2);
			if (pokemon.getNature().minus === 'def') {
				pokemon.addVolatile('confusion');
			}
		},
		shortDesc: "Restores 1/2 max HP at 1/2 max HP or less; confuses if -Def Nature. Single use.",
		desc: "Restores 1/2 of the holder's maximum HP when it falls to 1/2 of its maximum HP or less, combining the Generation 3 trigger point with the Generation 7 heal amount. Confuses the holder if its Nature lowers Defense. Single use.",
	},
	aloraichiumz: {
		inherit: true,
		itemUser: undefined,
		shortDesc: "If held by a Pokemon with Thunderbolt, it can use Stoked Sparksurfer.",
	},
	decidiumz: {
		inherit: true,
		itemUser: undefined,
		shortDesc: "If held by a Pokemon with Spirit Shackle, it can use Sinister Arrow Raid.",
	},
	eeviumz: {
		inherit: true,
		itemUser: undefined,
		shortDesc: "If held by a Pokemon with Last Resort, it can use Extreme Evoboost.",
	},
	inciniumz: {
		inherit: true,
		itemUser: undefined,
		shortDesc: "If held by a Pokemon with Darkest Lariat, it can use Malicious Moonsault.",
	},
	kommoniumz: {
		inherit: true,
		itemUser: undefined,
		shortDesc: "If held by a Pokemon with Clanging Scales, it can use Clangorous Soulblaze.",
	},
	lunaliumz: {
		inherit: true,
		itemUser: undefined,
		shortDesc: "If held by a Pokemon with Moongeist Beam, it can use Menacing Moonraze Maelstrom.",
	},
	lycaniumz: {
		inherit: true,
		itemUser: undefined,
		shortDesc: "If held by a Pokemon with Stone Edge, it can use Splintered Stormshards.",
	},
	marshadiumz: {
		inherit: true,
		itemUser: undefined,
		shortDesc: "If held by a Pokemon with Spectral Thief, it can use Soul-Stealing 7-Star Strike.",
	},
	mewniumz: {
		inherit: true,
		itemUser: undefined,
		shortDesc: "If held by a Pokemon with Psychic, it can use Genesis Supernova.",
	},
	mimikiumz: {
		inherit: true,
		itemUser: undefined,
		shortDesc: "If held by a Pokemon with Play Rough, it can use Let's Snuggle Forever.",
	},
	pikaniumz: {
		inherit: true,
		itemUser: undefined,
		shortDesc: "If held by a Pokemon with Volt Tackle, it can use Catastropika.",
	},
	pikashuniumz: {
		inherit: true,
		itemUser: undefined,
		shortDesc: "If held by a Pokemon with Thunderbolt, it can use 10,000,000 Volt Thunderbolt.",
	},
	primariumz: {
		inherit: true,
		itemUser: undefined,
		shortDesc: "If held by a Pokemon with Sparkling Aria, it can use Oceanic Operetta.",
	},
	snorliumz: {
		inherit: true,
		itemUser: undefined,
		shortDesc: "If held by a Pokemon with Giga Impact, it can use Pulverizing Pancake.",
	},
	solganiumz: {
		inherit: true,
		itemUser: undefined,
		shortDesc: "If held by a Pokemon with Sunsteel Strike, it can use Searing Sunraze Smash.",
	},
	tapuniumz: {
		inherit: true,
		itemUser: undefined,
		shortDesc: "If held by a Pokemon with Nature's Madness, it can use Guardian of Alola.",
	},
	ultranecroziumz: {
		inherit: true,
		itemUser: undefined,
		shortDesc: "Any holder with Photon Geyser: Light That Burns the Sky. Necrozma-DM/DW: Ultra Burst.",
		desc: "If held by a Pokemon with Photon Geyser, it can use Light That Burns the Sky. If held by Dusk Mane or Dawn Wings Necrozma, it can also Ultra Burst into Ultra Necrozma.",
	},
	bigleaf: {
		inherit: true,
		onBasePowerPriority: 15,
		onBasePower(basePower, user, target, move) {
			if (move?.type === 'Grass') {
				return this.chainModify([4915, 4096]);
			}
		},
		shortDesc: "SpaceWorld '97 demo item. Holder's Grass-type attacks have 1.2x power.",
		desc: "SpaceWorld '97 demo item. Holder's Grass-type attacks have 1.2x power.",
	},
	sharpstone: {
		inherit: true,
		onBasePowerPriority: 15,
		onBasePower(basePower, user, target, move) {
			if (move?.type === 'Rock') {
				return this.chainModify([4915, 4096]);
			}
		},
		shortDesc: "SpaceWorld '97 demo item. Holder's Rock-type attacks have 1.2x power.",
		desc: "SpaceWorld '97 demo item. Holder's Rock-type attacks have 1.2x power.",
	},
	blackfeather: {
		inherit: true,
		onBasePowerPriority: 15,
		onBasePower(basePower, user, target, move) {
			if (move?.type === 'Flying') {
				return this.chainModify([4915, 4096]);
			}
		},
		shortDesc: "SpaceWorld '97 demo item. Holder's Flying-type attacks have 1.2x power.",
		desc: "SpaceWorld '97 demo item. Holder's Flying-type attacks have 1.2x power.",
	},
	sharpfang: {
		inherit: true,
		onBasePowerPriority: 15,
		onBasePower(basePower, user, target, move) {
			if (move?.type === 'Normal') {
				return this.chainModify([4915, 4096]);
			}
		},
		shortDesc: "SpaceWorld '97 demo item. Holder's Normal-type attacks have 1.2x power.",
		desc: "SpaceWorld '97 demo item. Holder's Normal-type attacks have 1.2x power.",
	},
	toxicneedle: {
		inherit: true,
		onBasePowerPriority: 15,
		onBasePower(basePower, user, target, move) {
			if (move?.type === 'Poison') {
				return this.chainModify([4915, 4096]);
			}
		},
		shortDesc: "SpaceWorld '97 demo item. Holder's Poison-type attacks have 1.2x power.",
		desc: "SpaceWorld '97 demo item. Holder's Poison-type attacks have 1.2x power.",
	},
	poisonfang: {
		inherit: true,
		onBasePowerPriority: 15,
		onBasePower(basePower, user, target, move) {
			if (move?.type === 'Poison') {
				return this.chainModify([4915, 4096]);
			}
		},
		shortDesc: "SpaceWorld '97 demo item. Holder's Poison-type attacks have 1.2x power.",
		desc: "SpaceWorld '97 demo item. Holder's Poison-type attacks have 1.2x power.",
	},
	migraineseed: {
		inherit: true,
		onBasePowerPriority: 15,
		onBasePower(basePower, user, target, move) {
			if (move?.type === 'Psychic') {
				return this.chainModify([4915, 4096]);
			}
		},
		shortDesc: "SpaceWorld '97 demo item. Holder's Psychic-type attacks have 1.2x power.",
		desc: "SpaceWorld '97 demo item. Holder's Psychic-type attacks have 1.2x power.",
	},
	attackneedle: {
		inherit: true,
		onBasePowerPriority: 15,
		onBasePower(basePower, user, target, move) {
			if (move?.type === 'Bug') {
				return this.chainModify([4915, 4096]);
			}
		},
		shortDesc: "SpaceWorld '97 demo item. Holder's Bug-type attacks have 1.2x power.",
		desc: "SpaceWorld '97 demo item. Holder's Bug-type attacks have 1.2x power.",
	},
	powerbracersw: {
		inherit: true,
		onBasePowerPriority: 15,
		onBasePower(basePower, user, target, move) {
			if (move?.type === 'Fighting') {
				return this.chainModify([4915, 4096]);
			}
		},
		shortDesc: "SpaceWorld '97 demo item. Holder's Fighting-type attacks have 1.2x power.",
		desc: "SpaceWorld '97 demo item. Holder's Fighting-type attacks have 1.2x power.",
	},
	icefang: {
		inherit: true,
		onBasePowerPriority: 15,
		onBasePower(basePower, user, target, move) {
			if (move?.type === 'Ice') {
				return this.chainModify([4915, 4096]);
			}
		},
		shortDesc: "SpaceWorld '97 demo item. Holder's Ice-type attacks have 1.2x power.",
		desc: "SpaceWorld '97 demo item. Holder's Ice-type attacks have 1.2x power.",
	},
	wethorn: {
		inherit: true,
		onBasePowerPriority: 15,
		onBasePower(basePower, user, target, move) {
			if (move?.type === 'Water') {
				return this.chainModify([4915, 4096]);
			}
		},
		shortDesc: "SpaceWorld '97 demo item. Holder's Water-type attacks have 1.2x power.",
		desc: "SpaceWorld '97 demo item. Holder's Water-type attacks have 1.2x power.",
	},
	thunderfang: {
		inherit: true,
		onBasePowerPriority: 15,
		onBasePower(basePower, user, target, move) {
			if (move?.type === 'Electric') {
				return this.chainModify([4915, 4096]);
			}
		},
		shortDesc: "SpaceWorld '97 demo item. Holder's Electric-type attacks have 1.2x power.",
		desc: "SpaceWorld '97 demo item. Holder's Electric-type attacks have 1.2x power.",
	},
	fireclaw: {
		inherit: true,
		onBasePowerPriority: 15,
		onBasePower(basePower, user, target, move) {
			if (move?.type === 'Fire') {
				return this.chainModify([4915, 4096]);
			}
		},
		shortDesc: "SpaceWorld '97 demo item. Holder's Fire-type attacks have 1.2x power.",
		desc: "SpaceWorld '97 demo item. Holder's Fire-type attacks have 1.2x power.",
	},
	spike: {
		inherit: true,
		onBasePowerPriority: 15,
		onBasePower(basePower, user, target, move) {
			if (move?.type === 'Ghost') {
				return this.chainModify([4915, 4096]);
			}
		},
		shortDesc: "SpaceWorld '97 demo item. Holder's Ghost-type attacks have 1.2x power.",
		desc: "SpaceWorld '97 demo item. Holder's Ghost-type attacks have 1.2x power.",
	},
	buggem: {
		inherit: true,
		shortDesc: "Holder's first successful Bug-type attack will have 1.5x power. Single use.",
		desc: "Holder's first successful Bug-type attack will have 1.5x power. Single use.",
	},
	darkgem: {
		inherit: true,
		shortDesc: "Holder's first successful Dark-type attack will have 1.5x power. Single use.",
		desc: "Holder's first successful Dark-type attack will have 1.5x power. Single use.",
	},
	dragongem: {
		inherit: true,
		shortDesc: "Holder's first successful Dragon-type attack will have 1.5x power. Single use.",
		desc: "Holder's first successful Dragon-type attack will have 1.5x power. Single use.",
	},
	electricgem: {
		inherit: true,
		shortDesc: "Holder's first successful Electric-type attack will have 1.5x power. Single use.",
		desc: "Holder's first successful Electric-type attack will have 1.5x power. Single use.",
	},
	fairygem: {
		inherit: true,
		shortDesc: "Holder's first successful Fairy-type attack will have 1.5x power. Single use.",
		desc: "Holder's first successful Fairy-type attack will have 1.5x power. Single use.",
	},
	fightinggem: {
		inherit: true,
		shortDesc: "Holder's first successful Fighting-type attack will have 1.5x power. Single use.",
		desc: "Holder's first successful Fighting-type attack will have 1.5x power. Single use.",
	},
	firegem: {
		inherit: true,
		shortDesc: "Holder's first successful Fire-type attack will have 1.5x power. Single use.",
		desc: "Holder's first successful Fire-type attack will have 1.5x power. Single use.",
	},
	flyinggem: {
		inherit: true,
		shortDesc: "Holder's first successful Flying-type attack will have 1.5x power. Single use.",
		desc: "Holder's first successful Flying-type attack will have 1.5x power. Single use.",
	},
	ghostgem: {
		inherit: true,
		shortDesc: "Holder's first successful Ghost-type attack will have 1.5x power. Single use.",
		desc: "Holder's first successful Ghost-type attack will have 1.5x power. Single use.",
	},
	grassgem: {
		inherit: true,
		shortDesc: "Holder's first successful Grass-type attack will have 1.5x power. Single use.",
		desc: "Holder's first successful Grass-type attack will have 1.5x power. Single use.",
	},
	groundgem: {
		inherit: true,
		shortDesc: "Holder's first successful Ground-type attack will have 1.5x power. Single use.",
		desc: "Holder's first successful Ground-type attack will have 1.5x power. Single use.",
	},
	icegem: {
		inherit: true,
		shortDesc: "Holder's first successful Ice-type attack will have 1.5x power. Single use.",
		desc: "Holder's first successful Ice-type attack will have 1.5x power. Single use.",
	},
	normalgem: {
		inherit: true,
		shortDesc: "Holder's first successful Normal-type attack will have 1.5x power. Single use.",
		desc: "Holder's first successful Normal-type attack will have 1.5x power. Single use.",
	},
	poisongem: {
		inherit: true,
		shortDesc: "Holder's first successful Poison-type attack will have 1.5x power. Single use.",
		desc: "Holder's first successful Poison-type attack will have 1.5x power. Single use.",
	},
	psychicgem: {
		inherit: true,
		shortDesc: "Holder's first successful Psychic-type attack will have 1.5x power. Single use.",
		desc: "Holder's first successful Psychic-type attack will have 1.5x power. Single use.",
	},
	rockgem: {
		inherit: true,
		shortDesc: "Holder's first successful Rock-type attack will have 1.5x power. Single use.",
		desc: "Holder's first successful Rock-type attack will have 1.5x power. Single use.",
	},
	steelgem: {
		inherit: true,
		shortDesc: "Holder's first successful Steel-type attack will have 1.5x power. Single use.",
		desc: "Holder's first successful Steel-type attack will have 1.5x power. Single use.",
	},
	watergem: {
		inherit: true,
		shortDesc: "Holder's first successful Water-type attack will have 1.5x power. Single use.",
		desc: "Holder's first successful Water-type attack will have 1.5x power. Single use.",
	},
};
