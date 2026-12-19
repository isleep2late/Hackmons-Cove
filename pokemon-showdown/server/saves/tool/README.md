# savetool

Reads and writes game save files for the teambuilder's save import and export.

It is a separate program from the server. It is built on PKHeX.Core, which is licensed under GPLv3, so this folder is GPLv3 as well.

## Building

`./build.sh [output folder]`

- Needs the .NET 10 SDK (`~/.dotnet` by default, or set `DOTNET_ROOT`).
- Needs the PKHeX.Core sources. Set `PKHEX_CORE_SOURCE_DIR` to point at them.
- Build files go to `~/.cache/phnn-savetool`, never into the PKHeX.Core source folder.
- The default output folder is `config/save-tools`, which is where the server looks. `PHNN_SAVETOOL` overrides the path of the `savetool` binary.

The server answers "not set up" on the save routes until the tool has been built.

## Commands

- `savetool read <save> [name]`
- `savetool write <save> <plan.json> <out> [name]`
- `savetool inspect <save> [name]`
