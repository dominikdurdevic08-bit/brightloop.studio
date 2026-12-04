#!/bin/sh
# Legt ein neues Video-Projekt an: sh werkzeuge/neues-video.sh <name>   →  projekte/<name>/
set -e
[ -n "$1" ] || { echo "Aufruf: sh werkzeuge/neues-video.sh <name>"; exit 2; }
TOOLS=$(cd "$(dirname "$0")" && pwd); P="$TOOLS/../projekte/$1"
[ -e "$P" ] && { echo "$P gibt es schon"; exit 1; }
mkdir -p "$P"
cp -r "$TOOLS/vorlage/fonts" "$P/"
for f in lines.json caps.json szenen.js mix.py prep.py build.sh CREDITS; do cp "$TOOLS/vorlage/$f" "$P/"; done
printf 'out/\nstills/\nvoice/\n*.log\ntimeline.json\nevents.json\n' > "$P/.gitignore"
echo "angelegt: $(cd "$P" && pwd)"
echo "1) Text in lines.json schreiben  2) Szenen in szenen.js  3) sh $(cd "$P" && pwd)/build.sh"
