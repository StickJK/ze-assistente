#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
setdir="$work/Ze.iconset"
mkdir -p "$setdir"
for n in 16 32 128 256 512; do
  sips -z "$n" "$n" assets/logo.png --out "$setdir/icon_${n}x${n}.png" >/dev/null
  size=$((n*2))
  sips -z "$size" "$size" assets/logo.png --out "$setdir/icon_${n}x${n}@2x.png" >/dev/null
done
iconutil -c icns "$setdir" -o assets/icon.icns
