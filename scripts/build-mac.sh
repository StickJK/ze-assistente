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
npx --no-install electron-builder --mac dir --"$arch" --publish never --config.directories.output="$out" --config.productName=Ze --config.mac.executableName=Ze
app="$(find "$out" -maxdepth 2 -type d -name '*.app' -print -quit)"
test -n "$app"
test "$(basename "$app")" = Ze.app
codesign --verify --deep --strict "$app"
executable="$(/usr/libexec/PlistBuddy -c 'Print :CFBundleExecutable' "$app/Contents/Info.plist")"
test "$(lipo -archs "$app/Contents/MacOS/$executable")" = "$expected"
work="$(mktemp -d)"
mountpoint="$work/mounted"
mkdir "$mountpoint"
pid=""
cleanup(){
  if [ -n "$pid" ]; then kill "$pid" 2>/dev/null || true; wait "$pid" 2>/dev/null || true; fi
  if [ -d "$mountpoint/Ze.app" ]; then hdiutil detach "$mountpoint" -quiet || true; fi
  rm -rf "$work"
}
trap cleanup EXIT
mkdir "$work/staging"
ditto "$app" "$work/staging/$(basename "$app")"
ln -s /Applications "$work/staging/Applications"
codesign --verify --deep --strict "$work/staging/$(basename "$app")"
dmg="$PWD/dist/Ze-Mac-$version-$arch.dmg"
hdiutil create -ov -srcfolder "$work/staging" -volname "Ze $version" -fs HFS+ -format UDZO "$dmg"
test -s "$dmg"
hdiutil verify "$dmg"

# Verify the actual distributed image, not just the staging directory.
hdiutil attach "$dmg" -readonly -nobrowse -mountpoint "$mountpoint" -quiet
test -d "$mountpoint/Ze.app"
codesign --verify --deep --strict "$mountpoint/Ze.app"
test "$(lipo -archs "$mountpoint/Ze.app/Contents/MacOS/Ze")" = "$expected"
test -L "$mountpoint/Applications"
# Execute the installed copy on a matching CI architecture.
if [ "${CI:-}" = "true" ] && [ "$(uname -m)" = "$expected" ]; then
  ditto "$mountpoint/Ze.app" "$work/Ze.app"
  if curl -fsS --max-time 1 http://127.0.0.1:3211/ >/dev/null 2>&1; then echo 'Porta 3211 ocupada antes do teste' >&2; exit 1; fi
  "$work/Ze.app/Contents/MacOS/Ze" --enable-logging=stderr >"$work/startup.log" 2>&1 &
  pid=$!
  ready=0
  for i in $(seq 1 20); do
    if ! kill -0 "$pid" 2>/dev/null; then break; fi
    if curl -fsS --max-time 2 http://127.0.0.1:3211/ >"$work/index.html" 2>/dev/null && grep -q 'settingsDialog' "$work/index.html"; then ready=1; break; fi
    sleep 1
  done
  sleep 5
  cat "$work/startup.log"
  test "$ready" = 1
  kill -0 "$pid"
  echo 'Teste de inicializacao nativa aprovado'
else
  echo 'Compilacao cruzada: assinatura e arquitetura verificadas; inicializacao nativa pendente.'
fi
