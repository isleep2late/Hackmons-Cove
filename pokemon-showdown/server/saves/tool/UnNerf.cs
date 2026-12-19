using PKHaX.Hacks.UnNerf;
using PKHeX.Core;

namespace Phnn.SaveTool;

public static class UnNerf
{
	private static readonly Lazy<UnNerfSaveFlags> Catalog = new(() =>
	{
		try
		{
			return UnNerfSaveFlags.Embedded() ?? UnNerfSaveFlags.Empty;
		}
		catch (Exception)
		{
			return UnNerfSaveFlags.Empty;
		}
	});

	public static bool Applies(SaveFile sav) => sav.Generation >= 3;

	public static string? Evidence(SaveFile sav)
	{
		if (!Applies(sav))
			return null;
		try
		{
			return Scan(sav);
		}
		catch (Exception)
		{
			return null;
		}
	}

	private static string? Scan(SaveFile sav)
	{
		foreach (var pk in All(sav))
		{
			if (!Saves.Present(pk) || pk.IsEgg)
				continue;
			var growth = pk.PersonalInfo.EXPGrowth;
			if (growth <= 5 && pk.EXP > Experience.GetTable(growth)[^1])
				return "A Pokémon in this save has experience past level 100.";
			if (pk.EVTotal > EffortValues.Max510)
				return "A Pokémon in this save has more than 510 EVs.";
		}
		try
		{
			foreach (var row in Catalog.Value.For(sav))
			{
				if (row.Retail || row.Group == "Rematch state")
					continue;
				if (UnNerfFlagAccess.Value(sav, row) is > 0)
					return "This save has Un-Nerf event progress.";
			}
		}
		catch (Exception)
		{
			return null;
		}
		return null;
	}

	public static void Use(SaveFile sav, bool on)
	{
		UnNerfRules.Set(on && Applies(sav) ? new UnNerfRuleSet(true, true, false, sav.Generation) : null);
	}

	private static IEnumerable<PKM> All(SaveFile sav)
	{
		if (sav.HasParty)
		{
			for (var i = 0; i < sav.PartyCount; i++)
			{
				PKM? pk = null;
				try
				{
					pk = sav.GetPartySlotAtIndex(i);
				}
				catch (Exception)
				{
				}
				if (pk is not null)
					yield return pk;
			}
		}
		if (!sav.HasBox)
			yield break;
		for (var box = 0; box < sav.BoxCount; box++)
		{
			PKM[] held;
			try
			{
				held = sav.GetBoxData(box);
			}
			catch (Exception)
			{
				continue;
			}
			foreach (var pk in held)
				yield return pk;
		}
	}
}
