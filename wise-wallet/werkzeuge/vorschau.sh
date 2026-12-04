#!/bin/sh
# Standbilder zum Prüfen: sh werkzeuge/vorschau.sh <name> 1.5 4 8.2 ...  → projekte/<name>/stills/vorschau.jpg
# (vorher einmal build.sh laufen lassen, damit Stimme und timeline.json da sind)
set -e
TOOLS=$(cd "$(dirname "$0")" && pwd); P=$(cd "$TOOLS/../projekte/$1" && pwd); shift
LIB=${LIB:-$TOOLS/lib}; PY=${PY:-python3}
if [ -f "$P/szenen.js" ]; then cat "$TOOLS/vorlage/head.js" "$TOOLS/vorlage/props.js" "$P/szenen.js" "$TOOLS/vorlage/tail.js" > "$P/index.html"; fi
cd "$LIB"; rm -rf "$P/stills"
LEMO_ANGLE=${LEMO_ANGLE:-swiftshader} node core/render/still.mjs "$P" "$@" --size 1080x1920 --out "$P/stills"
$PY core/render/sheet.py "$P/stills/vorschau.jpg" $(ls "$P"/stills/t_*.jpg | sort -t_ -k2 -n) --cols 6 --w 300
