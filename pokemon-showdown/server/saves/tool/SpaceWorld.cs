using System.Text;
using System.Text.Json.Nodes;
using PKHeX.Core;

namespace Phnn.SaveTool;

public static class SpaceWorld
{
	private const string Game = "Pokémon Gold/Silver SpaceWorld '97 demo";
	private const int MaxSets = 60;

	private static readonly string[] Species =
	[
		"", "Bulbasaur", "Ivysaur", "Venusaur", "Charmander", "Charmeleon", "Charizard", "Squirtle",
		"Wartortle", "Blastoise", "Caterpie", "Metapod", "Butterfree", "Weedle", "Kakuna", "Beedrill",
		"Pidgey", "Pidgeotto", "Pidgeot", "Rattata", "Raticate", "Spearow", "Fearow", "Ekans",
		"Arbok", "Pikachu", "Raichu", "Sandshrew", "Sandslash", "Nidoran-F", "Nidorina", "Nidoqueen",
		"Nidoran-M", "Nidorino", "Nidoking", "Clefairy", "Clefable", "Vulpix", "Ninetales", "Jigglypuff",
		"Wigglytuff", "Zubat", "Golbat", "Oddish", "Gloom", "Vileplume", "Paras", "Parasect",
		"Venonat", "Venomoth", "Diglett", "Dugtrio", "Meowth", "Persian", "Psyduck", "Golduck",
		"Mankey", "Primeape", "Growlithe", "Arcanine", "Poliwag", "Poliwhirl", "Poliwrath", "Abra",
		"Kadabra", "Alakazam", "Machop", "Machoke", "Machamp", "Bellsprout", "Weepinbell", "Victreebel",
		"Tentacool", "Tentacruel", "Geodude", "Graveler", "Golem", "Ponyta", "Rapidash", "Slowpoke",
		"Slowbro", "Magnemite", "Magneton", "Farfetch’d", "Doduo", "Dodrio", "Seel", "Dewgong",
		"Grimer", "Muk", "Shellder", "Cloyster", "Gastly", "Haunter", "Gengar", "Onix",
		"Drowzee", "Hypno", "Krabby", "Kingler", "Voltorb", "Electrode", "Exeggcute", "Exeggutor",
		"Cubone", "Marowak", "Hitmonlee", "Hitmonchan", "Lickitung", "Koffing", "Weezing", "Rhyhorn",
		"Rhydon", "Chansey", "Tangela", "Kangaskhan", "Horsea", "Seadra", "Goldeen", "Seaking",
		"Staryu", "Starmie", "Mr. Mime", "Scyther", "Jynx", "Electabuzz", "Magmar", "Pinsir",
		"Tauros", "Magikarp", "Gyarados", "Lapras", "Ditto", "Eevee", "Vaporeon", "Jolteon",
		"Flareon", "Porygon", "Omanyte", "Omastar", "Kabuto", "Kabutops", "Aerodactyl", "Snorlax",
		"Articuno", "Zapdos", "Moltres", "Dratini", "Dragonair", "Dragonite", "Mewtwo", "Mew",
		"Chikorita", "Bayleef", "Meganium", "Flambear", "Volbear", "Dynabear", "Cruz", "Aqua",
		"Aquaria", "Hoothoot", "Noctowl", "Mareep", "Flaaffy", "Ampharos", "Trifox", "Tangel",
		"Gelania", "Mantine", "Qwilfish", "Numpuff", "Pichu", "Cleffa", "Igglybuff", "Quagsire",
		"Natu", "Xatu", "Golppy", "Marill", "Sunmola1", "Anchorage", "Grotess", "Crobat",
		"Para", "Spinarak", "Ariados", "Skarmory", "Animon", "Chiks", "Sunflora", "Phanpy",
		"Donphan", "Twinz", "Girafarig", "Smeargle", "Meowsy", "Rinring", "Bellboyant", "Politoed",
		"Slowking", "Unown", "Ledyba", "Ledian", "Minicorn", "Espeon", "Umbreon", "Turbann",
		"Grimey", "Remoraid", "Octillery", "Tyrogue", "Hitmontop", "Puddi", "Hoppip", "Skiploom",
		"Jumpluff", "Ballerine", "Smoochum", "Elekid", "Magby", "Bellossom", "Belmitt", "Miltank",
		"Bomseel", "Delibird", "Tigrette", "Electiger", "Madame", "Kurstraw", "Pangshi", "Murkrow",
		"Blissey", "Scizor", "Plux", "Houndour", "Houndoom", "Wolfman", "Warwolf", "Porygon2",
		"Likk", "Steelix", "Kingdra", "Raikou", "Entei", "Suicune", "Sneasel", "Ho-Oh",
		"Togepi", "Snubbull", "Aipom", "Leafeo", "", "", "", "",
	];

	private static readonly string[] Moves =
	[
		"", "Pound", "Karate Chop", "Double Slap", "Comet Punch", "Mega Punch", "Pay Day", "Fire Punch",
		"Ice Punch", "Thunder Punch", "Scratch", "Vise Grip", "Guillotine", "Razor Wind", "Swords Dance", "Cut",
		"Gust", "Wing Attack", "Whirlwind", "Fly", "Bind", "Slam", "Vine Whip", "Stomp",
		"Double Kick", "Mega Kick", "Jump Kick", "Rolling Kick", "Sand Attack", "Headbutt", "Horn Attack", "Fury Attack",
		"Horn Drill", "Tackle", "Body Slam", "Wrap", "Take Down", "Thrash", "Double-Edge", "Tail Whip",
		"Poison Sting", "Twineedle", "Pin Missile", "Leer", "Bite", "Growl", "Roar", "Sing",
		"Supersonic", "Sonic Boom", "Disable", "Acid", "Ember", "Flamethrower", "Mist", "Water Gun",
		"Hydro Pump", "Surf", "Ice Beam", "Blizzard", "Psybeam", "Bubble Beam", "Aurora Beam", "Hyper Beam",
		"Peck", "Drill Peck", "Submission", "Low Kick", "Counter", "Seismic Toss", "Strength", "Absorb",
		"Mega Drain", "Leech Seed", "Growth", "Razor Leaf", "Solar Beam", "Poison Powder", "Stun Spore", "Sleep Powder",
		"Petal Dance", "String Shot", "Dragon Rage", "Fire Spin", "Thunder Shock", "Thunderbolt", "Thunder Wave", "Thunder",
		"Rock Throw", "Earthquake", "Fissure", "Dig", "Toxic", "Confusion", "Psychic", "Hypnosis",
		"Meditate", "Agility", "Quick Attack", "Rage", "Teleport", "Night Shade", "Mimic", "Screech",
		"Double Team", "Recover", "Harden", "Minimize", "Smokescreen", "Confuse Ray", "Withdraw", "Defense Curl",
		"Barrier", "Light Screen", "Haze", "Reflect", "Focus Energy", "Bide", "Metronome", "Mirror Move",
		"Self-Destruct", "Egg Bomb", "Lick", "Smog", "Sludge", "Bone Club", "Fire Blast", "Waterfall",
		"Clamp", "Swift", "Skull Bash", "Spike Cannon", "Constrict", "Amnesia", "Kinesis", "Soft-Boiled",
		"High Jump Kick", "Glare", "Dream Eater", "Poison Gas", "Barrage", "Leech Life", "Lovely Kiss", "Sky Attack",
		"Transform", "Bubble", "Dizzy Punch", "Spore", "Flash", "Psywave", "Splash", "Acid Armor",
		"Crabhammer", "Explosion", "Fury Swipes", "Bonemerang", "Rest", "Rock Slide", "Hyper Fang", "Sharpen",
		"Conversion", "Tri Attack", "Super Fang", "Slash", "Substitute", "Struggle", "Sketch", "Triple Kick",
		"Thief", "Spider Web", "Mind Reader", "Nightmare", "Flame Wheel", "Snore", "Nail Down", "Flail",
		"Conversion 2", "Coin Hurl", "Cotton Spore", "Reversal", "Spite", "Powder Snow", "Protect", "Mach Punch",
		"Scary Face", "Feint Attack", "Sweet Kiss", "Belly Drum", "Sludge Bomb", "Mud-Slap", "Octazooka", "Spikes",
		"Zap Cannon", "Foresight", "Destiny Bond", "Perish Song", "Synchronize", "Detect", "Bone Lock", "Lock-On",
		"Outrage", "Sandstorm", "Giga Drain", "Endure", "Charm", "False Swipe", "Swagger", "Milk Drink",
		"Spark", "Fury Cutter", "Steel Wing", "Stalker", "Attract", "Sleep Talk", "Bell Chime", "Return",
		"Present", "Frustration", "Safeguard", "Pain Split", "Sacred Fire", "Magnitude", "Dynamic Punch", "Megaphone",
		"Dragon Breath", "Baton Pass", "Encore", "Pursuit", "Rapid Spin", "Tempt", "Iron Tail", "Rock Head",
		"Vital Throw", "Morning Sun", "Synthesis", "Moonlight", "Hidden Power", "Cross Cutter", "Twister", "Rain Dance",
		"Sunny Day", "", "", "", "Uproot", "Wind Ride", "Water Sport", "Strong Arm",
		"Bright Moss", "Whirlpool", "Bounce", "", "", "", "", "",
	];

	private static readonly string[] Items =
	[
		"", "Master Ball", "Ultra Ball", "", "Great Ball", "Poke Ball", "", "",
		"Moon Stone", "", "", "", "", "", "", "",
		"", "", "", "", "", "", "Fire Stone", "Thunder Stone",
		"Water Stone", "", "", "", "", "", "", "",
		"", "", "Leaf Stone", "", "", "", "", "",
		"", "", "", "", "", "", "", "",
		"", "", "", "", "", "", "", "",
		"", "", "", "", "", "", "", "",
		"", "", "Mystic Petal", "White Feather", "Confuse Claw", "Wisdom Orb", "Steel Shell", "Up-Grade",
		"Strange Thread", "Big Leaf", "Quick Needle", "", "Sharp Stone", "Black Feather", "Sharp Fang", "Snakeskin",
		"Electric Pouch", "Toxic Needle", "King's Rock", "Strange Power", "Life Tag", "Poison Fang", "Cordyceps", "Dragon Fang",
		"Silver Powder", "Digging Claw", "", "", "Migraine Seed", "Counter Cuff", "Talisman Tag", "Strange Water",
		"Twisted Spoon", "Attack Needle", "Power Bracer", "Hard Stone", "", "Jiggling Balloon", "Fire Mane", "",
		"Earth", "Stick", "Flee Feather", "Ice Fang", "Fossil Shard", "Gross Garbage", "", "Champion Belt",
		"Tag", "Spell Tag", "5 Yen Coin", "Guard Thread", "Stimulus Orb", "Calm Berry", "Thick Club", "Focus Orb",
		"", "Detect Orb", "Long Tongue", "", "", "Sharp Horn", "", "Long Vine",
		"Mom's Love", "Smokescreen", "Wet Horn", "", "Crimson Jewel", "Invisible Wall", "Sharp Scythe", "",
		"", "Thunder Fang", "Fire Claw", "Twin Horns", "Spike", "Berry", "Apple", "Metal Coat",
		"Pretty Tail", "Water Tail", "Leftovers", "Ice Wing", "Thunder Wing", "Fire Wing", "", "Dragon Scale",
		"Berserk Gene", "Heart Stone", "Fire Tail", "Thunder Tail", "", "", "Mail", "",
		"", "", "Poison Stone", "", "", "", "", "",
		"", "", "", "", "", "", "", "",
		"", "", "", "", "", "", "", "",
		"", "", "", "", "", "", "", "",
		"", "", "", "", "", "", "", "",
		"", "", "", "", "", "", "", "",
		"", "", "", "", "", "", "", "",
		"", "", "", "", "", "", "", "",
		"", "", "", "", "", "", "", "",
		"", "", "", "", "", "", "", "",
		"", "", "", "", "", "", "", "",
		"", "", "", "", "", "", "", "",
	];

	private static readonly string[] StatNames = ["HP", "Atk", "Def", "Spe", "SpA", "SpD"];

	private sealed class Set
	{
		public int Species;
		public string Name = "";
		public string Nickname = "";
		public int Item;
		public int Level = 100;
		public bool Shiny;
		public int Happiness = 255;
		public int Status;
		public int[]? EVs;
		public int[]? IVs;
		public readonly List<int> Moves = [];
	}

	public static SW97Save? Load(string path, string? name)
	{
		byte[] data;
		try
		{
			var info = new FileInfo(path);
			if (!info.Exists || info.Length > 0x10000 || !SW97Save.IsBatteryLength((int)info.Length))
				return null;
			data = File.ReadAllBytes(path);
		}
		catch (Exception)
		{
			return null;
		}
		if (!SW97Save.TryLoad(data, name ?? path, out var sav) || sav is null || !sav.IsBattery)
			return null;
		return sav;
	}

	public static JsonObject Describe(SW97Save sav) => new()
	{
		["game"] = Game,
		["kind"] = "spaceworld",
		["type"] = "SW97Save",
		["version"] = "SW97",
		["generation"] = 2,
		["trainer"] = Trainer(sav.PlayerName),
		["hasParty"] = true,
		["boxCount"] = sav.IsBoxReadable ? 1 : 0,
		["boxSlotCount"] = sav.IsBoxReadable ? SW97Save.BoxCapacity : 0,
		["teamKind"] = "none",
		["teamCount"] = 0,
	};

	public static JsonObject Read(SW97Save sav)
	{
		var result = Describe(sav);
		var party = new StringBuilder();
		var count = 0;
		for (var i = 0; i < sav.PartyCount; i++)
		{
			var mon = sav.GetMon(i);
			var moves = new int[4];
			for (var m = 0; m < 4; m++)
				moves[m] = mon.GetMove(m);
			var exp = new int[5];
			for (var s = 0; s < 5; s++)
				exp[s] = mon.GetStatExp(s);
			var text = Text(species: mon.Species, nickname: mon.Nickname, item: mon.HeldItem, level: mon.Level, dvs: mon.DVs,
				happiness: mon.Happiness, status: mon.Status, exp: exp, moves: moves);
			if (text.Length == 0)
				continue;
			if (count++ != 0)
				party.Append("\n\n");
			party.Append(text);
		}
		result["party"] = new JsonObject { ["text"] = party.ToString(), ["count"] = count };
		result["battleTeams"] = new JsonArray();

		var boxes = new JsonArray();
		if (sav.IsBoxReadable)
		{
			var box = new StringBuilder();
			var held = 0;
			for (var i = 0; i < sav.BoxCount; i++)
			{
				var mon = sav.GetBoxMon(i);
				var moves = new int[4];
				for (var m = 0; m < 4; m++)
					moves[m] = mon.GetMove(m);
				var text = Text(species: mon.Species, nickname: mon.Nickname, item: mon.HeldItem, level: mon.Level, dvs: mon.DVs,
					happiness: mon.Happiness, status: 0, exp: BoxExp(sav, i), moves: moves);
				if (text.Length == 0)
					continue;
				if (held++ != 0)
					box.Append("\n\n");
				box.Append(text);
			}
			boxes.Add(new JsonObject { ["text"] = box.ToString(), ["count"] = held, ["name"] = "Box", ["index"] = 0 });
		}
		result["boxes"] = boxes;
		result["eggsSkipped"] = 0;
		return result;
	}

	public static JsonObject Write(SW97Save sav, string planPath, string outPath)
	{
		var plan = JsonNode.Parse(File.ReadAllText(planPath))!.AsObject();
		var mode = ((string?)plan["mode"] ?? "legal") switch
		{
			"maxhax" => Mode.MaxHax,
			"ribbons" => Mode.Ribbons,
			_ => Mode.Legal,
		};
		var tally = new Tally();
		var budget = MaxSets;

		if (plan["boxes"] is JsonArray boxes)
		{
			foreach (var node in boxes)
			{
				if (node is not JsonObject entry)
					continue;
				var index = (int?)entry["index"] ?? -1;
				if (index != 0 || !sav.IsBoxEditable)
				{
					tally.Note(index != 0 ? $"Box {index + 1} does not exist in this save." : "The box in this save cannot be written.");
					continue;
				}
				var replace = ((string?)entry["how"] ?? "replace") != "fill";
				WriteBox(sav, mode, tally, Parse((string?)entry["text"], tally, ref budget), replace);
			}
		}

		if ((string?)plan["party"] is { Length: > 0 } partyText)
			WriteParty(sav, mode, tally, Parse(partyText, tally, ref budget));

		if (tally.Written == 0)
			return Program.Fail("NOTHING", "Nothing could be written to that save.");

		var data = sav.PrepareForWrite();
		File.WriteAllBytes(outPath, data);

		var result = Describe(sav);
		result["mode"] = mode.ToString().ToLowerInvariant();
		result["written"] = tally.Written;
		result["legal"] = 0;
		result["notLegal"] = 0;
		result["events"] = 0;
		result["skipped"] = tally.Skipped;
		result["size"] = data.Length;
		var notes = new JsonArray { "SpaceWorld saves are written as given; there is no legality check for the demo." };
		foreach (var note in tally.Notes)
			notes.Add(note);
		result["notes"] = notes;
		return result;
	}

	private static void WriteParty(SW97Save sav, Mode mode, Tally tally, List<Set> sets)
	{
		if (sets.Count > SW97Save.PartyLength)
			tally.Note($"The party holds {SW97Save.PartyLength}; {sets.Count - SW97Save.PartyLength} extra Pokémon were left out.");
		var count = Math.Min(sets.Count, SW97Save.PartyLength);
		if (count == 0)
			return;
		var donor = sav.GetMon(0);
		var trainer = donor.OTNameRaw.ToArray();
		var id = donor.OTID;
		sav.PartyCount = count;
		for (var i = 0; i < count; i++)
		{
			var set = sets[i];
			sav.InitializeSlot(i);
			var mon = sav.GetMon(i);
			trainer.CopyTo(mon.OTNameRaw);
			mon.OTID = id;
			mon.ApplyDisguise(set.Species, true);
			if (set.Nickname.Length != 0)
			{
				var wrote = mon.SetNickname(set.Nickname);
				if (wrote == SW97NameWrite.Failed || wrote == SW97NameWrite.TooLong)
					tally.Note($"{set.Name}: the nickname does not fit this save's character set and was left as the species name.");
			}
			mon.HeldItem = set.Item;
			mon.Level = set.Level;
			mon.Happiness = mode == Mode.MaxHax ? 255 : set.Happiness;
			mon.DVs = DVs(set, mode);
			var exp = Exp(set, mode);
			for (var s = 0; s < 5; s++)
				mon.SetStatExp(s, exp[s]);
			for (var m = 0; m < 4; m++)
				mon.SetMove(m, m < set.Moves.Count ? set.Moves[m] : 0, mode == Mode.MaxHax ? 3 : 0);
			Experience(sav.Data, sav.PartyOffset + 8 + (i * SW97Save.MonSize), set.Level);
			mon.ApplyCalculatedStats();
			mon.Status = set.Status;
			tally.Written++;
		}
		sav.SyncSpeciesList();
	}

	private static void WriteBox(SW97Save sav, Mode mode, Tally tally, List<Set> sets, bool replace)
	{
		if (replace)
			sav.BoxCount = 0;
		foreach (var set in sets)
		{
			var slot = sav.BoxCount;
			if (!sav.TryAddBoxMon(set.Species, Math.Min(set.Level, 100), out _))
			{
				tally.Skipped++;
				tally.Note($"The box is full; {set.Name} was left out.");
				continue;
			}
			var mon = sav.GetBoxMon(slot);
			if (set.Nickname.Length != 0)
				SW97Data.WriteName(set.Nickname, mon.NicknameRaw, sav.IsEnglish);
			mon.HeldItem = set.Item;
			mon.Level = set.Level;
			mon.Happiness = mode == Mode.MaxHax ? 255 : set.Happiness;
			mon.DVs = DVs(set, mode);
			for (var m = 0; m < 4; m++)
				mon.SetMove(m, m < set.Moves.Count ? set.Moves[m] : 0, mode == Mode.MaxHax ? 3 : 0);
			var at = BoxOffset(sav, slot);
			if (at >= 0)
			{
				var exp = Exp(set, mode);
				for (var s = 0; s < 5; s++)
				{
					sav.Data[at + SW97Mon.OffsetStatExp + (s * 2)] = (byte)(exp[s] >> 8);
					sav.Data[at + SW97Mon.OffsetStatExp + (s * 2) + 1] = (byte)exp[s];
				}
				Experience(sav.Data, at, set.Level);
			}
			tally.Written++;
		}
		sav.SyncBoxSpeciesList();
	}

	private static int BoxOffset(SW97Save sav, int slot)
	{
		if (slot < 0 || slot >= sav.BoxCount)
			return -1;
		var mon = sav.GetBoxMon(slot);
		var keep = mon.OTID;
		var before = sav.Data.ToArray();
		mon.OTID = keep ^ 0xFFFF;
		var at = -1;
		for (var i = 0; i < before.Length; i++)
		{
			if (before[i] == sav.Data[i])
				continue;
			at = i - SW97Mon.OffsetOTID;
			break;
		}
		mon.OTID = keep;
		return at;
	}

	private static int[] BoxExp(SW97Save sav, int slot)
	{
		var at = BoxOffset(sav, slot);
		if (at < 0)
			return [0xFFFF, 0xFFFF, 0xFFFF, 0xFFFF, 0xFFFF];
		var exp = new int[5];
		for (var s = 0; s < 5; s++)
			exp[s] = (sav.Data[at + SW97Mon.OffsetStatExp + (s * 2)] << 8) | sav.Data[at + SW97Mon.OffsetStatExp + (s * 2) + 1];
		return exp;
	}

	private static void Experience(byte[] data, int at, int level)
	{
		var capped = Math.Clamp(level, 1, 100);
		var exp = capped * capped * capped;
		data[at + SW97Mon.OffsetExp] = (byte)(exp >> 16);
		data[at + SW97Mon.OffsetExp + 1] = (byte)(exp >> 8);
		data[at + SW97Mon.OffsetExp + 2] = (byte)exp;
	}

	private static int DVs(Set set, Mode mode)
	{
		if (mode == Mode.MaxHax)
			return 0xFFFF;
		var iv = set.IVs ?? [31, 31, 31, 31, 31, 31];
		var floor = set.Shiny ? 10 : 0;
		var atk = Math.Max(iv[1] / 2, floor);
		var def = Math.Max(iv[2] / 2, floor);
		var spe = Math.Max(iv[3] / 2, floor);
		var spc = Math.Max(iv[4] / 2, floor);
		return (atk << 12) | (def << 8) | (spe << 4) | spc;
	}

	private static int[] Exp(Set set, Mode mode)
	{
		var exp = new int[5];
		for (var s = 0; s < 5; s++)
		{
			var ev = mode == Mode.MaxHax || set.EVs is null ? 252 : set.EVs[s];
			exp[s] = ev >= 252 ? 0xFFFF : ev * ev;
		}
		return exp;
	}

	private static string Text(int species, string nickname, int item, int level, int dvs, int happiness, int status, int[] exp, int[] moves)
	{
		if (species <= 0 || species >= Species.Length || Species[species].Length == 0 || level == 0)
			return "";
		var text = new StringBuilder();
		var name = Species[species];
		var nick = nickname.Trim();
		var plain = nick.Length == 0 || nick == SW97Data.SpeciesNamesJapanese[species]
			|| Id(nick) == Id(SW97Data.SpeciesNames[species]) || Id(nick) == Id(name)
			|| (Id(nick).Length >= 5 && Id(SW97Data.SpeciesNames[species]).StartsWith(Id(nick), StringComparison.Ordinal));
		text.Append(plain ? name : $"{nick} ({name})");
		if (item > 0 && item < Items.Length && Items[item].Length != 0)
			text.Append(" @ ").Append(Items[item]);
		text.Append('\n');
		if (level != 100)
			text.Append("Level: ").Append(level).Append('\n');
		if (SW97Legality.IsShinyDVs(dvs))
			text.Append("Shiny: Yes\n");
		if (happiness != 255)
			text.Append("Happiness: ").Append(happiness).Append('\n');
		var evs = new int[6];
		for (var s = 0; s < 6; s++)
			evs[s] = Math.Min(252, (int)Math.Ceiling(Math.Sqrt(exp[Math.Min(s, 4)])));
		if (evs.Any(z => z < 252))
		{
			var parts = new List<string>();
			for (var s = 0; s < 6; s++)
			{
				if (evs[s] != 0)
					parts.Add($"{evs[s]} {StatNames[s]}");
			}
			text.Append("EVs: ").Append(parts.Count == 0 ? "0 HP" : string.Join(" / ", parts)).Append('\n');
		}
		var atk = (dvs >> 12) & 0xF;
		var def = (dvs >> 8) & 0xF;
		var spe = (dvs >> 4) & 0xF;
		var spc = dvs & 0xF;
		var hp = ((atk & 1) << 3) | ((def & 1) << 2) | ((spe & 1) << 1) | (spc & 1);
		int[] ivs = [hp * 2, atk * 2, def * 2, spe * 2, spc * 2, spc * 2];
		if (ivs.Skip(1).Any(z => z < 30))
		{
			var parts = new List<string>();
			for (var s = 0; s < 6; s++)
			{
				if (ivs[s] < 30)
					parts.Add($"{ivs[s]} {StatNames[s]}");
			}
			text.Append("IVs: ").Append(string.Join(" / ", parts)).Append('\n');
		}
		var word = StatusWord(status);
		if (word.Length != 0)
			text.Append("Status: ").Append(word).Append('\n');
		foreach (var move in moves)
		{
			if (move > 0 && move < Moves.Length && Moves[move].Length != 0)
				text.Append("- ").Append(Moves[move]).Append('\n');
		}
		return text.ToString().TrimEnd('\n');
	}

	private static string StatusWord(int status)
	{
		if ((status & 0x07) != 0)
			return "Sleep";
		if ((status & 0x08) != 0)
			return "Poison";
		if ((status & 0x10) != 0)
			return "Burn";
		if ((status & 0x20) != 0)
			return "Freeze";
		if ((status & 0x40) != 0)
			return "Paralysis";
		return "";
	}

	private static List<Set> Parse(string? text, Tally tally, ref int budget)
	{
		var list = new List<Set>();
		if (string.IsNullOrWhiteSpace(text))
			return list;
		Set? set = null;
		var skipping = false;
		foreach (var raw in text.Replace("\r\n", "\n").Split('\n'))
		{
			var line = raw.Trim();
			if (line.Length == 0)
			{
				set = null;
				skipping = false;
				continue;
			}
			if (skipping)
				continue;
			if (set is null)
			{
				if (budget <= 0)
					break;
				budget--;
				var head = Head(line);
				if (head.Species == 0)
				{
					tally.Skipped++;
					tally.Note($"{head.Name} does not exist in the SpaceWorld demo and was skipped.");
					skipping = true;
					continue;
				}
				set = head;
				list.Add(set);
				continue;
			}
			if (line.StartsWith("- ", StringComparison.Ordinal))
			{
				var wanted = line[2..].Split('[')[0].Trim();
				if (wanted.Length == 0)
					continue;
				var move = Find(Moves, SW97Data.MoveNames, wanted);
				if (move <= 0)
					tally.Note($"{set.Name}: {Short(wanted)} is not a SpaceWorld demo move and was left out.");
				else if (set.Moves.Count < 4)
					set.Moves.Add(move);
				continue;
			}
			var colon = line.IndexOf(':');
			if (colon < 0)
				continue;
			var key = line[..colon].Trim();
			var value = line[(colon + 1)..].Trim();
			if (key == "Level" && int.TryParse(value, out var level))
				set.Level = Math.Clamp(level, 1, 255);
			else if (key == "Shiny")
				set.Shiny = value.Equals("Yes", StringComparison.OrdinalIgnoreCase);
			else if ((key == "Happiness" || key == "Friendship") && int.TryParse(value, out var happiness))
				set.Happiness = Math.Clamp(happiness, 0, 255);
			else if (key == "Status" && GBHaxFormat.TryGetStatusByte(value.Split('/')[0], out var status))
				set.Status = status;
			else if (key == "EVs")
				set.EVs = Stats(value, 0, 252);
			else if (key == "IVs")
				set.IVs = Stats(value, 31, 31);
		}
		return list;
	}

	private static Set Head(string line)
	{
		var set = new Set();
		var at = line.LastIndexOf(" @ ", StringComparison.Ordinal);
		if (at >= 0)
		{
			set.Item = Math.Max(0, Find(Items, SW97Items.ItemNames, line[(at + 3)..]));
			line = line[..at].Trim();
		}
		if (line.EndsWith(" (M)", StringComparison.Ordinal) || line.EndsWith(" (F)", StringComparison.Ordinal))
			line = line[..^4].Trim();
		var name = line;
		var open = line.LastIndexOf(" (", StringComparison.Ordinal);
		if (line.EndsWith(')') && open > 0)
		{
			name = line[(open + 2)..^1];
			set.Nickname = line[..open].Trim();
		}
		set.Name = Short(name);
		var species = Find(Species, SW97Data.SpeciesNames, name);
		set.Species = species is >= 1 and <= 251 ? species : 0;
		return set;
	}

	private static int[] Stats(string value, int missing, int max)
	{
		int[] stats = [missing, missing, missing, missing, missing, missing];
		foreach (var part in value.Split('/'))
		{
			var bits = part.Trim().Split(' ', StringSplitOptions.RemoveEmptyEntries);
			if (bits.Length != 2 || !int.TryParse(bits[0], out var amount))
				continue;
			var index = Array.FindIndex(StatNames, z => z.Equals(bits[1], StringComparison.OrdinalIgnoreCase));
			if (index >= 0)
				stats[index] = Math.Clamp(amount, 0, max);
		}
		return stats;
	}

	private static int Find(string[] names, string[] demo, string text)
	{
		var id = Id(text);
		if (id.Length == 0)
			return -1;
		for (var i = 1; i < names.Length; i++)
		{
			if (names[i].Length != 0 && Id(names[i]) == id)
				return i;
		}
		for (var i = 1; i < demo.Length && i < names.Length; i++)
		{
			if (names[i].Length != 0 && Id(demo[i]) == id)
				return i;
		}
		return -1;
	}

	private static string Id(string text)
	{
		var id = new StringBuilder();
		foreach (var c in text.ToLowerInvariant())
		{
			if (c is (>= 'a' and <= 'z') or (>= '0' and <= '9'))
				id.Append(c);
		}
		return id.ToString();
	}

	private static string Trainer(string name)
	{
		var text = new StringBuilder();
		var inside = false;
		foreach (var c in name)
		{
			if (c == '<')
				inside = true;
			else if (c == '>')
				inside = false;
			else if (!inside && c != '?')
				text.Append(c);
		}
		return text.ToString().Trim();
	}

	private static string Short(string text) => text.Length > 40 ? text[..40] : text;
}
