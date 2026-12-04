#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
case "${1:-$(uname -m)}" in
  --arm64|arm64) arch=arm64; expected=arm64 ;;
  --x64|x64|x86_64) arch=x64; expected=x86_64 ;;
  *) echo "Arquitetura macOS invalida" >&2; exit 2 ;;
esac
version="$(node -p "require('./package.json').version")"
out="dist/mac-build-$arch"
bash scripts/mac-icon.sh
npx --no-install electron-builder --mac dir --"$arch" --publish never --config.directories.output="$out"
app="$(find "$out" -maxdepth 2 -type d -name '*.app' -print -quit)"
test -n "$app"
codesign --verify --deep --strict "$app"
executable="$(/usr/libexec/PlistBuddy -c 'Print :CFBundleExecutable' "$app/Contents/Info.plist")"
test "$(lipo -archs "$app/Contents/MacOS/$executable")" = "$expected"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
mkdir "$work/staging"
ditto "$app" "$work/staging/$(basename "$app")"
ln -s /Applications "$work/staging/Applications"
codesign --verify --deep --strict "$work/staging/$(basename "$app")"
dmg="$PWD/dist/Ze-Mac-$version-$arch.dmg"
hdiutil create -ov -srcfolder "$work/staging" -volname "Ze $version" -fs HFS+ -format UDZO "$dmg"
test -s "$dmg"
hdiutil verify "$dmg"
