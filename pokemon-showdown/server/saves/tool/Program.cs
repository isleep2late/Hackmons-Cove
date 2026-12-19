using System.Diagnostics;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;
using PKHeX.Core;

namespace Phnn.SaveTool;

public static class Program
{
	private static readonly JsonSerializerOptions JsonOptions = new() { WriteIndented = false };

	public static int Main(string[] args)
	{
		Console.OutputEncoding = new UTF8Encoding(false);
		try
		{
			if (args.Length >= 2 && args[0] == "read")
				return Emit(Reader.Read(args[1], args.Length > 2 ? args[2] : null));
			if (args.Length >= 4 && args[0] == "write")
				return Emit(Writer.Write(args[1], args[2], args[3], args.Length > 4 ? args[4] : null));
			if (args.Length >= 2 && args[0] == "inspect")
				return Emit(Inspector.Inspect(args[1], args.Length > 2 ? args[2] : null));
			return Emit(Fail("USAGE", "savetool read <save> [name] | savetool write <save> <plan.json> <out> [name]"));
		}
		catch (Exception ex)
		{
			return Emit(Fail("CRASH", ex.GetType().Name + ": " + ex.Message));
		}
	}

	public static JsonObject Fail(string code, string message) => new() { ["error"] = message, ["code"] = code };

	private static int Emit(JsonObject result)
	{
		Console.Out.Write(result.ToJsonString(JsonOptions));
		Console.Out.Flush();
		return result.ContainsKey("error") ? 1 : 0;
	}
}

public static class Saves
{
	public const int TeamSize = 6;

	public static SaveFile? Load(string path, string? name, out string? refusal)
	{
		refusal = null;
		var data = File.ReadAllBytes(path);
		if (!SaveUtil.IsSizeValid(data.Length))
		{
			refusal = "That file is not the size of any supported game save.";
			return null;
		}
		if (!SaveUtil.TryGetSaveFile(data, out var sav, name ?? path))
		{
			refusal = "That file was not recognised as a save from a supported game.";
			return null;
		}
		if (sav is Bank3 or Bank4 or Bank7 or SAV4Ranch)
		{
			refusal = "Storage-only saves (Bank, Ranch) are not supported.";
			return null;
		}
		if (!sav.HasParty && !sav.HasBox)
		{
			refusal = "That save has no party or PC storage to read.";
			return null;
		}
		LocalizeUtil.InitializeStrings("en", sav, true);
		RecentTrainerCache.SetRecentTrainer(sav);
		SlotInfoBox.AllowBattleTeamWrites = true;
		EntityConverter.AllowIncompatibleConversion = EntityCompatibilitySetting.AllowIncompatibleAll;
		return sav;
	}

	public static string Kind(SaveFile sav) => sav switch
	{
		SAV1 => "gen1",
		SAV2 => "gen2",
		SAV1Stadium or SAV1StadiumJ => "stadium1",
		SAV2Stadium => "stadium2",
		SAV3Colosseum => "colosseum",
		SAV3XD => "xd",
		SAV3RSBox => "rsbox",
		SAV3 => "gen3",
		SAV4BR => "pbr",
		SAV4 => "gen4",
		SAV5 => "gen5",
		SAV6 => "gen6",
		SAV7b => "lgpe",
		SAV7 => "gen7",
		SAV8SWSH => "swsh",
		SAV8BS => "bdsp",
		SAV8LA => "la",
		SAV9SV => "sv",
		SAV9ZA => "za",
		_ => "gen" + sav.Generation,
	};

	public static string GameName(SaveFile sav) => sav switch
	{
		SAV1Stadium or SAV1StadiumJ => "Pokémon Stadium",
		SAV2Stadium => "Pokémon Stadium 2",
		SAV3Colosseum => "Pokémon Colosseum",
		SAV3XD => "Pokémon XD: Gale of Darkness",
		SAV3RSBox => "Pokémon Box: Ruby & Sapphire",
		SAV4BR => "Pokémon Battle Revolution",
		_ => VersionName(sav.Version),
	};

	private static string VersionName(GameVersion version) => version switch
	{
		GameVersion.RD => "Pokémon Red",
		GameVersion.GN => "Pokémon Green",
		GameVersion.BU => "Pokémon Blue (Japan)",
		GameVersion.YW => "Pokémon Yellow",
		GameVersion.RB or GameVersion.RBY => "Pokémon Red/Blue",
		GameVersion.GD => "Pokémon Gold",
		GameVersion.SI => "Pokémon Silver",
		GameVersion.GS => "Pokémon Gold/Silver",
		GameVersion.C => "Pokémon Crystal",
		GameVersion.GSC => "Pokémon Gold/Silver/Crystal",
		GameVersion.R => "Pokémon Ruby",
		GameVersion.S => "Pokémon Sapphire",
		GameVersion.RS => "Pokémon Ruby/Sapphire",
		GameVersion.E => "Pokémon Emerald",
		GameVersion.FR => "Pokémon FireRed",
		GameVersion.LG => "Pokémon LeafGreen",
		GameVersion.FRLG => "Pokémon FireRed/LeafGreen",
		GameVersion.D => "Pokémon Diamond",
		GameVersion.P => "Pokémon Pearl",
		GameVersion.DP => "Pokémon Diamond/Pearl",
		GameVersion.Pt => "Pokémon Platinum",
		GameVersion.HG => "Pokémon HeartGold",
		GameVersion.SS => "Pokémon SoulSilver",
		GameVersion.HGSS => "Pokémon HeartGold/SoulSilver",
		GameVersion.B => "Pokémon Black",
		GameVersion.W => "Pokémon White",
		GameVersion.BW => "Pokémon Black/White",
		GameVersion.B2 => "Pokémon Black 2",
		GameVersion.W2 => "Pokémon White 2",
		GameVersion.B2W2 => "Pokémon Black 2/White 2",
		GameVersion.X => "Pokémon X",
		GameVersion.Y => "Pokémon Y",
		GameVersion.XY => "Pokémon X/Y",
		GameVersion.OR => "Pokémon Omega Ruby",
		GameVersion.AS => "Pokémon Alpha Sapphire",
		GameVersion.ORAS => "Pokémon Omega Ruby/Alpha Sapphire",
		GameVersion.SN => "Pokémon Sun",
		GameVersion.MN => "Pokémon Moon",
		GameVersion.SM => "Pokémon Sun/Moon",
		GameVersion.US => "Pokémon Ultra Sun",
		GameVersion.UM => "Pokémon Ultra Moon",
		GameVersion.USUM => "Pokémon Ultra Sun/Ultra Moon",
		GameVersion.GP => "Pokémon Let's Go, Pikachu!",
		GameVersion.GE => "Pokémon Let's Go, Eevee!",
		GameVersion.GG => "Pokémon Let's Go",
		GameVersion.SW => "Pokémon Sword",
		GameVersion.SH => "Pokémon Shield",
		GameVersion.SWSH => "Pokémon Sword/Shield",
		GameVersion.BD => "Pokémon Brilliant Diamond",
		GameVersion.SP => "Pokémon Shining Pearl",
		GameVersion.BDSP => "Pokémon Brilliant Diamond/Shining Pearl",
		GameVersion.PLA => "Pokémon Legends: Arceus",
		GameVersion.SL => "Pokémon Scarlet",
		GameVersion.VL => "Pokémon Violet",
		GameVersion.SV => "Pokémon Scarlet/Violet",
		GameVersion.ZA => "Pokémon Legends: Z-A",
		_ => "Pokémon " + version,
	};

	public static int[]? TeamSlots(SaveFile sav) => sav switch
	{
		SAV7 s => s.BoxLayout.TeamSlots,
		SAV8BS s => s.BoxLayout.TeamSlots,
		SAV8SWSH s => s.TeamIndexes.TeamSlots,
		SAV9SV s => s.TeamIndexes.TeamSlots,
		SAV9ZA s => s.TeamIndexes.TeamSlots,
		_ => null,
	};

	public static ITeamIndexSet? TeamIndex(SaveFile sav) => sav switch
	{
		SAV7 s => s.BoxLayout,
		SAV8SWSH s => s.TeamIndexes,
		SAV9SV s => s.TeamIndexes,
		SAV9ZA s => s.TeamIndexes,
		_ => null,
	};

	public static List<SlotInfoMisc> BattleBox(SaveFile sav)
	{
		if (sav is SAV5 s5)
		{
			var list = new List<SlotInfoMisc>();
			for (var i = 0; i < BattleBox5.Count; i++)
				list.Add(new SlotInfoMisc(s5.BattleBox[i], i, Mutable: true) { Type = StorageSlotType.BattleBox });
			return list;
		}
		if (sav is SAV6XY or SAV6AO)
			return sav.GetExtraSlots(true).Where(z => z.Type == StorageSlotType.BattleBox).ToList();
		return [];
	}

	public static string TeamKind(SaveFile sav)
	{
		if (BattleBox(sav).Count != 0)
			return "box";
		return TeamSlots(sav) is null ? "none" : "pointers";
	}

	public static int TeamCount(SaveFile sav)
	{
		if (BattleBox(sav).Count != 0)
			return 1;
		var slots = TeamSlots(sav);
		return slots is null ? 0 : slots.Length / TeamSize;
	}

	public static string BoxName(SaveFile sav, int box)
	{
		try
		{
			if (sav is IBoxDetailNameRead names)
			{
				var name = names.GetBoxName(box);
				if (!string.IsNullOrWhiteSpace(name))
					return name.Trim();
			}
		}
		catch (Exception)
		{
		}
		return "Box " + (box + 1);
	}

	public static bool Present(PKM pk) => pk.Species != 0 && pk.Species <= pk.MaxSpeciesID;
}

public static class Reader
{
	public static JsonObject Read(string path, string? name)
	{
		var sav = Saves.Load(path, name, out var refusal);
		if (sav is null)
			return SpaceWorld.Load(path, name) is { } demo ? SpaceWorld.Read(demo) : Program.Fail("UNSUPPORTED", refusal!);

		var skipped = 0;
		var why = UnNerf.Evidence(sav);
		UnNerf.Use(sav, why is not null);
		var result = Describe(sav);
		result["unnerf"] = why is not null;
		result["unnerfWhy"] = why ?? "";
		result["unnerfApplies"] = UnNerf.Applies(sav);

		var party = new List<PKM>();
		if (sav.HasParty)
		{
			for (var i = 0; i < sav.PartyCount; i++)
				party.Add(sav.GetPartySlotAtIndex(i));
		}
		result["party"] = Sets(party, ref skipped);

		var teams = new JsonArray();
		var battleBox = Saves.BattleBox(sav);
		if (battleBox.Count != 0)
		{
			var entry = Sets(battleBox.Select(z => z.Read(sav)), ref skipped);
			entry["name"] = "Battle Box";
			entry["index"] = 0;
			teams.Add(entry);
		}
		else if (Saves.TeamSlots(sav) is { } slots)
		{
			for (var team = 0; team < slots.Length / Saves.TeamSize; team++)
			{
				var members = new List<PKM>();
				for (var i = 0; i < Saves.TeamSize; i++)
				{
					var index = slots[(team * Saves.TeamSize) + i];
					if (index < 0 || index >= sav.BoxCount * sav.BoxSlotCount)
						continue;
					members.Add(sav.GetBoxSlotAtIndex(index / sav.BoxSlotCount, index % sav.BoxSlotCount));
				}
				var entry = Sets(members, ref skipped);
				entry["name"] = "Battle Team " + (team + 1);
				entry["index"] = team;
				teams.Add(entry);
			}
		}
		result["battleTeams"] = teams;

		var boxes = new JsonArray();
		if (sav.HasBox)
		{
			for (var box = 0; box < sav.BoxCount; box++)
			{
				var entry = Sets(sav.GetBoxData(box), ref skipped);
				entry["name"] = Saves.BoxName(sav, box);
				entry["index"] = box;
				boxes.Add(entry);
			}
		}
		result["boxes"] = boxes;
		result["eggsSkipped"] = skipped;
		return result;
	}

	public static JsonObject Describe(SaveFile sav) => new()
	{
		["game"] = Saves.GameName(sav),
		["kind"] = Saves.Kind(sav),
		["type"] = sav.GetType().Name,
		["version"] = sav.Version.ToString(),
		["generation"] = sav.Generation,
		["trainer"] = sav.OT,
		["hasParty"] = sav.HasParty,
		["boxCount"] = sav.HasBox ? sav.BoxCount : 0,
		["boxSlotCount"] = sav.HasBox ? sav.BoxSlotCount : 0,
		["teamKind"] = Saves.TeamKind(sav),
		["teamCount"] = Saves.TeamCount(sav),
	};

	private static string Clean(string set, int format)
	{
		var lines = set.Replace("\r\n", "\n").Trim().Split('\n');
		if (format > 2)
			return string.Join("\n", lines);
		return string.Join("\n", lines.Where(z => !z.EndsWith(" Nature", StringComparison.Ordinal)
			&& !(format == 1 && z.StartsWith("Friendship:", StringComparison.Ordinal))));
	}

	private static JsonObject Sets(IEnumerable<PKM> list, ref int skipped)
	{
		var text = new StringBuilder();
		var count = 0;
		foreach (var pk in list)
		{
			if (!Saves.Present(pk))
				continue;
			if (pk.IsEgg)
			{
				skipped++;
				continue;
			}
			string set;
			try
			{
				set = ShowdownParsing.GetShowdownText(pk);
			}
			catch (Exception)
			{
				continue;
			}
			if (string.IsNullOrWhiteSpace(set))
				continue;
			if (count != 0)
				text.Append("\n\n");
			text.Append(Effort(Clean(set, pk.Format), pk));
			count++;
		}
		return new JsonObject { ["text"] = text.ToString(), ["count"] = count };
	}

	private static string Effort(string set, PKM pk)
	{
		if (pk is not GBPKM gb)
			return set;
		var lines = set.Split('\n').Where(z => !z.StartsWith("EVs:", StringComparison.Ordinal)).ToList();
		(string Name, int Value)[] stats =
		[
			("HP", Root(gb.EV_HP)), ("Atk", Root(gb.EV_ATK)), ("Def", Root(gb.EV_DEF)),
			("SpA", Root(gb.EV_SPC)), ("SpD", Root(gb.EV_SPC)), ("Spe", Root(gb.EV_SPE)),
		];
		var parts = stats.Where(z => z.Value > 0).Select(z => $"{z.Value} {z.Name}").ToList();
		if (parts.Count == 0)
			return string.Join('\n', lines);
		var at = lines.FindIndex(z => z.StartsWith("- ", StringComparison.Ordinal));
		lines.Insert(at < 0 ? lines.Count : at, "EVs: " + string.Join(" / ", parts));
		return string.Join('\n', lines);
	}

	private static int Root(int statExp) => Math.Min(252, (int)Math.Ceiling(Math.Sqrt(Math.Max(0, statExp))));
}

public static class Inspector
{
	public static JsonObject Inspect(string path, string? name)
	{
		var sav = Saves.Load(path, name, out var refusal);
		if (sav is null)
			return Program.Fail("UNSUPPORTED", refusal!);
		var result = Reader.Describe(sav);
		var list = new JsonArray();
		if (sav.HasParty)
		{
			for (var i = 0; i < sav.PartyCount; i++)
				list.Add(One(sav.GetPartySlotAtIndex(i), "party " + (i + 1)));
		}
		var battleBox = Saves.BattleBox(sav);
		for (var i = 0; i < battleBox.Count; i++)
		{
			var pk = battleBox[i].Read(sav);
			if (Saves.Present(pk))
				list.Add(One(pk, "battle box " + (i + 1)));
		}
		if (sav.HasBox)
		{
			for (var box = 0; box < sav.BoxCount; box++)
			{
				for (var slot = 0; slot < sav.BoxSlotCount; slot++)
				{
					var pk = sav.GetBoxSlotAtIndex(box, slot);
					if (Saves.Present(pk))
						list.Add(One(pk, $"box {box + 1} slot {slot + 1}"));
				}
			}
		}
		result["pokemon"] = list;
		var teams = new JsonArray();
		if (Saves.TeamSlots(sav) is { } slots)
		{
			foreach (var slot in slots)
				teams.Add(slot);
		}
		result["teamSlots"] = teams;
		return result;
	}

	private static JsonObject One(PKM pk, string where)
	{
		var la = new LegalityAnalysis(pk);
		var ribbons = 0;
		foreach (var rib in RibbonInfo.GetRibbonInfo(pk))
		{
			if (rib.HasRibbon || rib.RibbonCount > 0)
				ribbons++;
		}
		var names = GameInfo.Strings.specieslist;
		Span<int> evs = stackalloc int[6];
		pk.GetEVs(evs);
		return new JsonObject
		{
			["where"] = where,
			["species"] = pk.Species < names.Length ? names[pk.Species] : pk.Species.ToString(),
			["level"] = pk.CurrentLevel,
			["legal"] = la.Valid,
			["encounter"] = la.EncounterMatch.GetType().Name,
			["ot"] = pk.OriginalTrainerName,
			["shiny"] = pk.IsShiny,
			["ribbons"] = ribbons,
			["pokerus"] = pk.PokerusStrain != 0,
			["friendship"] = pk.CurrentFriendship,
			["evs"] = string.Join("/", evs.ToArray()),
			["problems"] = la.Valid ? "" : string.Join("; ", la.Report().Split('\n').Where(z => z.Contains("Invalid")).Take(3)),
		};
	}
}

public enum Mode
{
	Legal,
	Ribbons,
	MaxHax,
}

public sealed class Tally
{
	public int Written;
	public int Legal;
	public int NotLegal;
	public int Events;
	public int Skipped;
	public readonly List<string> Notes = [];

	public void Note(string note)
	{
		if (Notes.Count < 60)
			Notes.Add(note);
	}
}

public static class Writer
{
	private const int MaxSets = 1200;

	public static JsonObject Write(string path, string planPath, string outPath, string? name)
	{
		var sav = Saves.Load(path, name, out var refusal);
		if (sav is null)
			return SpaceWorld.Load(path, name) is { } demo ? SpaceWorld.Write(demo, planPath, outPath) : Program.Fail("UNSUPPORTED", refusal!);
		if (!sav.State.Exportable)
			return Program.Fail("UNSUPPORTED", "That save cannot be written back.");

		var plan = JsonNode.Parse(File.ReadAllText(planPath))!.AsObject();
		var mode = ((string?)plan["mode"] ?? "legal") switch
		{
			"maxhax" => Mode.MaxHax,
			"ribbons" => Mode.Ribbons,
			_ => Mode.Legal,
		};

		var unnerf = plan["unnerf"] is JsonValue asked && asked.TryGetValue<bool>(out var wanted) ? wanted : UnNerf.Evidence(sav) is not null;
		UnNerf.Use(sav, unnerf);

		var tally = new Tally();
		var builder = new Builder(sav, mode, tally);
		var budget = MaxSets;
		var written = new HashSet<int>();

		if (plan["boxes"] is JsonArray boxes && sav.HasBox)
		{
			foreach (var node in boxes)
			{
				if (node is not JsonObject entry)
					continue;
				var box = (int?)entry["index"] ?? -1;
				if (box < 0 || box >= sav.BoxCount)
				{
					tally.Note($"Box {box + 1} does not exist in this save.");
					continue;
				}
				var replace = ((string?)entry["how"] ?? "replace") != "fill";
				var sets = Parse((string?)entry["text"], ref budget);
				WriteBox(sav, builder, tally, box, sets, replace, written);
			}
		}

		if (plan["battleTeams"] is JsonArray teams)
		{
			foreach (var node in teams)
			{
				if (node is not JsonObject entry)
					continue;
				var team = (int?)entry["index"] ?? 0;
				var sets = Parse((string?)entry["text"], ref budget);
				WriteTeam(sav, builder, tally, team, sets, written);
			}
		}

		if ((string?)plan["party"] is { Length: > 0 } partyText && sav.HasParty)
		{
			var sets = Parse(partyText, ref budget);
			WriteParty(sav, builder, tally, sets);
		}

		if (tally.Written == 0)
			return Program.Fail("NOTHING", "Nothing could be written to that save.");

		var data = sav.Write().ToArray();
		File.WriteAllBytes(outPath, data);

		var result = Reader.Describe(sav);
		result["mode"] = mode.ToString().ToLowerInvariant();
		result["unnerf"] = unnerf && UnNerf.Applies(sav);
		result["written"] = tally.Written;
		result["legal"] = tally.Legal;
		result["notLegal"] = tally.NotLegal;
		result["events"] = tally.Events;
		result["skipped"] = tally.Skipped;
		result["size"] = data.Length;
		var notes = new JsonArray();
		foreach (var note in tally.Notes)
			notes.Add(note);
		result["notes"] = notes;
		return result;
	}

	private static List<ShowdownSet> Parse(string? text, ref int budget)
	{
		var list = new List<ShowdownSet>();
		if (string.IsNullOrWhiteSpace(text))
			return list;
		foreach (var set in ShowdownParsing.GetShowdownSets(text.Replace("\r\n", "\n")))
		{
			if (budget <= 0)
				break;
			if (set.Species == 0)
				continue;
			list.Add(set);
			budget--;
		}
		return list;
	}

	private static void WriteParty(SaveFile sav, Builder builder, Tally tally, List<ShowdownSet> sets)
	{
		var built = new List<PKM>();
		foreach (var set in sets.Take(Saves.TeamSize))
		{
			if (builder.Build(set) is { } pk)
				built.Add(pk);
		}
		if (sets.Count > Saves.TeamSize)
			tally.Note($"The party holds {Saves.TeamSize}; {sets.Count - Saves.TeamSize} extra Pokémon were left out.");
		if (built.Count == 0)
			return;
		for (var i = sav.PartyCount - 1; i >= built.Count; i--)
			sav.DeletePartySlot(i);
		for (var i = 0; i < built.Count; i++)
		{
			sav.SetPartySlotAtIndex(built[i], i);
			tally.Written++;
		}
	}

	private static void WriteBox(SaveFile sav, Builder builder, Tally tally, int box, List<ShowdownSet> sets, bool replace, HashSet<int> written)
	{
		var size = sav.BoxSlotCount;
		var slots = new List<int>();
		for (var slot = 0; slot < size; slot++)
		{
			if (sav.IsBoxSlotOverwriteProtected(box, slot))
				continue;
			if (replace || !Saves.Present(sav.GetBoxSlotAtIndex(box, slot)))
				slots.Add(slot);
		}
		if (replace)
		{
			foreach (var slot in slots)
			{
				sav.SetBoxSlotAtIndex(sav.BlankPKM, box, slot);
				ClearTeamPointer(sav, (box * size) + slot);
			}
		}
		var next = 0;
		var left = 0;
		foreach (var set in sets)
		{
			if (next >= slots.Count)
			{
				left++;
				continue;
			}
			if (builder.Build(set) is not { } pk)
				continue;
			var slot = slots[next++];
			sav.SetBoxSlotAtIndex(pk, box, slot);
			written.Add((box * size) + slot);
			tally.Written++;
		}
		if (left != 0)
			tally.Note($"{Saves.BoxName(sav, box)} ran out of room; {left} Pokémon were left out.");
	}

	private static void ClearTeamPointer(SaveFile sav, int index)
	{
		if (Saves.TeamSlots(sav) is not { } slots)
			return;
		for (var i = 0; i < slots.Length; i++)
		{
			if (slots[i] == index)
				slots[i] = -1;
		}
	}

	private static void WriteTeam(SaveFile sav, Builder builder, Tally tally, int team, List<ShowdownSet> sets, HashSet<int> written)
	{
		if (sets.Count == 0)
			return;
		var battleBox = Saves.BattleBox(sav);
		if (battleBox.Count != 0)
		{
			var built = new List<PKM>();
			foreach (var set in sets.Take(battleBox.Count))
			{
				if (builder.Build(set) is { } pk)
					built.Add(pk);
			}
			if (built.Count == 0)
				return;
			for (var i = 0; i < battleBox.Count; i++)
			{
				battleBox[i].WriteTo(sav, i < built.Count ? built[i] : sav.BlankPKM);
				if (i < built.Count)
					tally.Written++;
			}
			if (sav is SAV5 s5)
			{
				s5.BattleBox.BattleBoxLockedWiFiTournament = false;
				s5.BattleBox.BattleBoxLockedLiveTournament = false;
			}
			sav.State.Edited = true;
			return;
		}

		var slots = Saves.TeamSlots(sav);
		if (slots is null)
		{
			tally.Note("This game has no Battle Box or Battle Teams; that team was left out.");
			return;
		}
		if (team < 0 || team >= slots.Length / Saves.TeamSize)
		{
			tally.Note($"Battle Team {team + 1} does not exist in this save.");
			return;
		}
		Saves.TeamIndex(sav)?.SetIsTeamLocked(team, false);
		var size = sav.BoxSlotCount;
		var member = 0;
		for (var i = 0; i < Saves.TeamSize; i++)
			slots[(team * Saves.TeamSize) + i] = -1;
		foreach (var set in sets.Take(Saves.TeamSize))
		{
			var index = FreeSlot(sav, written, slots);
			if (index < 0)
			{
				tally.Note($"No empty PC slot was left for Battle Team {team + 1}; add room and try again.");
				break;
			}
			if (builder.Build(set) is not { } pk)
				continue;
			sav.SetBoxSlotAtIndex(pk, index / size, index % size);
			written.Add(index);
			slots[(team * Saves.TeamSize) + member++] = index;
			tally.Written++;
		}
	}

	private static int FreeSlot(SaveFile sav, HashSet<int> written, int[] teamSlots)
	{
		var size = sav.BoxSlotCount;
		for (var box = sav.BoxCount - 1; box >= 0; box--)
		{
			for (var slot = 0; slot < size; slot++)
			{
				var index = (box * size) + slot;
				if (written.Contains(index) || Array.IndexOf(teamSlots, index) >= 0)
					continue;
				if (sav.IsBoxSlotOverwriteProtected(box, slot))
					continue;
				if (!Saves.Present(sav.GetBoxSlotAtIndex(box, slot)))
					return index;
			}
		}
		return -1;
	}
}

public sealed class Builder(SaveFile sav, Mode mode, Tally tally)
{
	private const int MaxEncounters = 24;
	private const int MaxMillis = 1500;
	private readonly Stopwatch total = Stopwatch.StartNew();
	private const int TotalMillis = 75_000;
	private bool lowered;

	public PKM? Build(ShowdownSet set)
	{
		if (set.Species == 0 || set.Species > sav.MaxSpeciesID)
		{
			tally.Skipped++;
			tally.Note($"{Name(set)} does not exist in {Saves.GameName(sav)} and was skipped.");
			return null;
		}
		if (set.Level > Experience.MaxLevel && UnNerf.Applies(sav) && !UnNerfRules.Level255For(sav.Generation) && !lowered)
		{
			lowered = true;
			tally.Note("Levels above 100 were written as 100, because the Un-Nerfed game option was off.");
		}
		PKM pk;
		var legal = false;
		var eventOrigin = false;
		try
		{
			pk = total.ElapsedMilliseconds > TotalMillis ? Plain(set) : Origin(set, out legal, out eventOrigin);
		}
		catch (Exception)
		{
			try
			{
				pk = Plain(set);
			}
			catch (Exception)
			{
				tally.Skipped++;
				tally.Note($"{Name(set)} could not be created for this game and was skipped.");
				return null;
			}
		}

		if (mode == Mode.Ribbons)
			Decorate(pk);
		if (mode == Mode.MaxHax)
		{
			MaxHax.Apply(pk);
			if (pk is GBPKM gb)
				gb.MaxEVs();
			pk.ResetPartyStats();
			pk.RefreshChecksum();
		}
		else
		{
			legal = Invalid(pk) == 0;
			if (legal)
				tally.Legal++;
			else
				tally.NotLegal++;
			if (eventOrigin)
				tally.Events++;
			if (!legal)
				tally.Note($"{Name(set)} has no fully legal form with that set; it was made as close as possible.");
		}
		pk.ResetPartyStats();
		if (pk is GBPKM && set.PhStatusByte >= 0)
			pk.Status_Condition = set.PhStatusByte;
		pk.RefreshChecksum();
		return pk;
	}

	private static string Name(ShowdownSet set)
	{
		var names = GameInfo.Strings.specieslist;
		return set.Species < names.Length ? names[set.Species] : "A Pokémon";
	}

	private PKM Origin(ShowdownSet set, out bool legal, out bool eventOrigin)
	{
		legal = false;
		eventOrigin = false;
		var template = sav.BlankPKM;
		template.Species = set.Species;
		template.Form = set.Form;
		template.Language = sav.Language;
		var moves = set.Moves.Where(z => z != 0 && z <= sav.MaxMoveID).ToArray();
		var criteria = EncounterCriteria.GetCriteria(set, template.PersonalInfo, EncounterMutationUtil.GetSuggested(sav.Context, set.Level));

		var exact = new Pick();
		var relaxed = new Pick();
		var watch = Stopwatch.StartNew();
		var tried = 0;
		var seen = new HashSet<IEncounterable>(ReferenceEqualityComparer.Instance);

		foreach (var pass in Passes(template, moves))
		{
			foreach (var enc in pass)
			{
				if (!seen.Add(enc))
					continue;
				if (tried++ >= MaxEncounters || watch.ElapsedMilliseconds > MaxMillis)
					break;
				var isEvent = false;
				try
				{
					var raw = enc.ConvertToPKM(sav, criteria);
					if (EntityConverter.ConvertToType(raw, sav.PKMType, out _) is not { } kept)
						continue;
					isEvent = enc is MysteryGift || (kept.OriginalTrainerName != sav.OT && kept.Format == enc.Generation);
					var hard = kept.Clone();
					Apply(hard, set);
					Tidy(hard);
					var soft = hard.Clone();
					Restore(soft, kept, set);
					Tidy(soft);
					if (Matches(soft, set, true))
						exact.Offer(soft, Invalid(soft), isEvent);
					else if (Matches(soft, set, false))
						relaxed.Offer(soft, Invalid(soft), isEvent);
					if (exact.Score != 0)
						exact.Offer(hard, Invalid(hard), isEvent);
				}
				catch (Exception ex)
				{
					if (Debug)
						Console.Error.WriteLine($"{Name(set)} {enc.GetType().Name}: {ex.GetType().Name} {ex.Message}");
				}
				if (exact.Score == 0 && !exact.Event)
					break;
			}
			if (exact.Score == 0)
				break;
		}

		var pick = exact.Score == 0 || relaxed.Score != 0 ? exact : relaxed;
		if (pick.Value is null)
			pick = relaxed;
		if (pick.Value is null)
			return Plain(set);
		if (ReferenceEquals(pick, relaxed))
			tally.Note($"{Name(set)} kept its legal IVs; the IVs in the set cannot be had legally in this game.");
		legal = pick.Score == 0;
		eventOrigin = pick.Event;
		return pick.Value;
	}

	private static readonly bool Debug = Environment.GetEnvironmentVariable("SAVETOOL_DEBUG") == "1";

	private sealed class Pick
	{
		public PKM? Value;
		public int Score = int.MaxValue;
		public bool Event;

		public void Offer(PKM pk, int score, bool isEvent)
		{
			if (score > Score || (score == Score && (isEvent || !Event)))
				return;
			Value = pk;
			Score = score;
			Event = isEvent;
		}
	}

	private IEnumerable<IEnumerable<IEncounterable>> Passes(PKM template, ushort[] moves)
	{
		yield return EncounterMovesetGenerator.GenerateEncounters(template.Clone(), sav, moves, sav.Version);
		yield return EncounterMovesetGenerator.GenerateEncounters(template.Clone(), sav, moves);
		if (moves.Length != 0)
			yield return EncounterMovesetGenerator.GenerateEncounters(template.Clone(), sav, ReadOnlyMemory<ushort>.Empty);
	}

	private static void Restore(PKM pk, PKM origin, ShowdownSet set)
	{
		pk.PID = origin.PID;
		pk.EncryptionConstant = origin.EncryptionConstant;
		Span<int> ivs = stackalloc int[6];
		origin.GetIVs(ivs);
		pk.SetIVs(ivs);
		pk.Gender = origin.Gender;
		pk.Nature = origin.Nature;
		if (pk.Format >= 8)
			pk.StatAlignment = set.Nature.IsFixed ? set.Nature : origin.StatAlignment;
		else
			pk.StatAlignment = origin.StatAlignment;
		if (pk.Format >= 3)
			pk.RefreshAbility(origin.AbilityNumber >> 1);
		if (pk is IHyperTrain)
		{
			ReadOnlySpan<int> wanted = set.IVs;
			pk.SetSuggestedHyperTrainingData(wanted);
		}
		if (set.Shiny && !pk.IsShiny)
			pk.SetIsShiny(true);
	}

	private static bool Matches(PKM pk, ShowdownSet set, bool withIVs)
	{
		if (pk.IsShiny != set.Shiny)
			return false;
		if (pk.Format >= 3)
		{
			if (set.Nature.IsFixed && pk.StatAlignment != set.Nature)
				return false;
			if (set.Ability > 0 && pk.Ability != set.Ability)
				return false;
		}
		if (set.Gender is 0 or 1 && pk.Gender != set.Gender)
			return false;
		if (!withIVs)
			return true;
		ReadOnlySpan<int> wanted = set.IVs;
		Span<int> have = stackalloc int[6];
		pk.GetIVs(have);
		var hyper = pk as IHyperTrain;
		for (var i = 0; i < 6; i++)
		{
			if (have[i] == wanted[i])
				continue;
			if (wanted[i] == 31 && hyper is not null && hyper.IsHyperTrained(i))
				continue;
			return false;
		}
		return true;
	}

	private PKM Plain(ShowdownSet set)
	{
		var pk = sav.BlankPKM;
		pk.Species = set.Species;
		pk.Form = set.Form;
		pk.Language = sav.Language;
		pk.Version = sav.Version;
		pk.OriginalTrainerName = sav.OT;
		pk.ID32 = sav.ID32;
		pk.OriginalTrainerGender = sav.Gender;
		pk.MetDate = DateOnly.FromDateTime(DateTime.UtcNow);
		pk.Ball = 4;
		pk.MetLevel = 1;
		pk.OriginalTrainerFriendship = pk.PersonalInfo.BaseFriendship;
		if (pk is IRegionOrigin region)
			RecentTrainerCache.SetConsoleRegionData3DS(region, sav);
		Apply(pk, set);
		Tidy(pk);
		return pk;
	}

	private void Apply(PKM pk, ShowdownSet set)
	{
		var wantShiny = set.Shiny;
		var wasShiny = pk.IsShiny;
		pk.ApplySetDetails(set);
		if (wantShiny != pk.IsShiny)
			pk.SetIsShiny(wantShiny);
		else if (wantShiny != wasShiny)
			pk.SetIsShiny(wantShiny);
		if (string.IsNullOrWhiteSpace(set.Nickname))
			pk.ClearNickname();
		pk.HealPP();
		pk.Heal();
	}

	private static void Tidy(PKM pk)
	{
		pk.FixMoves();
		pk.ResetPartyStats();
		pk.RefreshChecksum();
	}

	private static int Invalid(PKM pk)
	{
		try
		{
			var la = new LegalityAnalysis(pk);
			if (la.Valid)
				return 0;
			var count = 0;
			foreach (var result in la.Results)
			{
				if (!result.Valid)
					count++;
			}
			foreach (var move in la.Info.Moves)
			{
				if (!move.Valid)
					count++;
			}
			return Math.Max(count, 1);
		}
		catch (Exception)
		{
			return 1000;
		}
	}

	private static void Try(PKM pk, Action<PKM> change)
	{
		var before = Invalid(pk);
		var backup = pk.Clone();
		try
		{
			change(pk);
			pk.RefreshChecksum();
			if (Invalid(pk) <= before)
				return;
		}
		catch (Exception)
		{
		}
		backup.Data.CopyTo(pk.Data);
	}

	private static void Decorate(PKM pk)
	{
		Try(pk, z => z.CurrentFriendship = byte.MaxValue);
		Try(pk, z =>
		{
			if (z is IAffection af)
			{
				af.OriginalTrainerAffection = byte.MaxValue;
				if (!z.IsUntraded)
					af.HandlingTrainerAffection = byte.MaxValue;
			}
		});
		var sheen = pk.Clone();
		Try(pk, z =>
		{
			if (z is IContestStats cs)
			{
				cs.ContestCool = cs.ContestBeauty = cs.ContestCute = byte.MaxValue;
				cs.ContestSmart = cs.ContestTough = cs.ContestSheen = byte.MaxValue;
			}
		});
		Try(pk, z =>
		{
			z.PokerusStrain = 0xF;
			z.PokerusDays = 4;
		});
		if (pk.PokerusStrain == 0)
		{
			Try(pk, z =>
			{
				z.PokerusStrain = 1;
				z.PokerusDays = 2;
			});
		}
		Try(pk, z =>
		{
			if (z is IMemoryOT ot)
			{
				ot.OriginalTrainerMemoryIntensity = byte.MaxValue;
				ot.OriginalTrainerMemoryFeeling = byte.MaxValue;
			}
		});
		Try(pk, z =>
		{
			if (z is PK6 pk6 && pk6.OriginalTrainerMemory == 0)
				pk6.SetRandomMemory6();
		});
		Try(pk, z => RibbonApplicator.SetAllValidRibbons(z));
		pk.RefreshChecksum();
	}
}
