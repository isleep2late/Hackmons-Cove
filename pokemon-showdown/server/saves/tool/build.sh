#!/usr/bin/env bash
set -euo pipefail
here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
core="${PKHEX_CORE_SOURCE_DIR:-$HOME/AI/Games/PKHaX/Un-Nerf-Compendium/PKHaX/PKHeX.Core}"
out="${1:-$here/../../../config/save-tools}"
work="${SAVETOOL_WORK_DIR:-$HOME/.cache/phnn-savetool}"
export DOTNET_ROOT="${DOTNET_ROOT:-$HOME/.dotnet}"
export PATH="$DOTNET_ROOT:$PATH" DOTNET_CLI_TELEMETRY_OPTOUT=1 DOTNET_NOLOGO=1
[ -f "$core/PKHeX.Core.csproj" ] || { echo "PKHeX.Core sources not found at $core" >&2; exit 1; }
rm -rf "$work/src"
mkdir -p "$work/src" "$out"
cp -r "$here/SaveTool.csproj" "$here/Program.cs" "$here/SpaceWorld.cs" "$here/UnNerf.cs" "$here/core" "$work/src/"
dotnet publish "$work/src/SaveTool.csproj" -c Release -r linux-x64 --self-contained true \
	-p:PKHeXCoreSourceDir="$core/" -p:DebugType=none -o "$work/publish"
rm -rf "$out.new"
cp -r "$work/publish" "$out.new"
rm -rf "$out.old"
[ -d "$out" ] && mv "$out" "$out.old"
mv "$out.new" "$out"
rm -rf "$out.old"
echo "savetool published to $out"
