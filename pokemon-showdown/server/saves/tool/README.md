# savetool

Reads and writes game save files for the teambuilder's save import and export.

It is a separate program from the server. It is built on PKHeX.Core, which is licensed under GPLv3, so this folder is GPLv3 as well.

## Building

`./build.sh [output folder]`

- Needs the .NET 10 SDK (`~/.dotnet` by default, or set `DOTNET_ROOT`).
- Needs the PKHeX.Core sources. Set `PKHEX_CORE_SOURCE_DIR` to point at them.
- Build files go to `~/.cache/phnn-savetool`, never into the PKHeX.Core source folder.
- The default output folder is `config/save-tools`, which is where the server looks. `PHNN_SAVETOOL` overrides the path of the `savetool` binary.

The server answers "not set up" on the save routes until the tool has been built. It also needs `/usr/bin/bwrap` (bubblewrap), which it runs the tool inside.

Saves from the SpaceWorld '97 demo are handled in `SpaceWorld.cs`, through PKHaX's `SW97Save`. Only battery saves are accepted, not emulator save states. Its name tables map the demo's index numbers to this server's species, move and item names; regenerate them if those names change.

Levels above 100 on Generation 3 and later saves use PKHaX's Un-Nerf rules (`UnNerfRules`), switched on in `UnNerf.cs` when the save shows signs of an Un-Nerfed game or the plan says `"unnerf": true`. The build also compiles `UnNerfSaveFlags.cs`, `UnNerfFlagAccess.cs` and `save-flags.json` from the `PKHaX.Hacks/UnNerf` folder next to PKHeX.Core, so that folder must be present.

## Commands

- `savetool read <save> [name]`
- `savetool write <save> <plan.json> <out> [name]`
- `savetool inspect <save> [name]`
