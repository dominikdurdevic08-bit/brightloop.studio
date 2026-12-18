#!/bin/sh
# Baut dieses Video: Stimme → Zeitplan → Bild → Sound-Events → Mischung → fertige MP4 (<ordnername>.mp4).
# Aufruf: sh projekte/<name>/build.sh      (Umgebung: PY=python3, WORKERS=4, LEMO_ANGLE=swiftshader)
set -e
HERE=$(cd "$(dirname "$0")" && pwd); NAME=$(basename "$HERE")
TOOLS=$(cd "$HERE/../../werkzeuge" && pwd)
LIB=${LIB:-$TOOLS/lib}; export LIB
PY=${PY:-python3}
# szenen.js + gemeinsame Eulen-Vorlage → index.html
if [ -f "$HERE/szenen.js" ]; then cat "$TOOLS/vorlage/head.js" "$TOOLS/vorlage/props.js" "$HERE/szenen.js" "$TOOLS/vorlage/tail.js" > "$HERE/index.html"; fi
cd "$LIB"
$PY core/tts/tts.py "$HERE/lines.json" "$HERE/voice"
$PY core/tts/asr_check.py "$HERE/lines.json" "$HERE/voice" --lang en || echo "(Sprachprüfung: Abweichungen oben ansehen; Zahlen-Schreibweise ist ok)"
$PY "$HERE/prep.py" "$HERE"
mkdir -p "$HERE/out"
LEMO_ANGLE=${LEMO_ANGLE:-swiftshader} node core/render/video.mjs "$HERE" --fps 30 --size 1080x1920 --workers ${WORKERS:-4} --out "$HERE/out/video.mp4"
LEMO_ANGLE=${LEMO_ANGLE:-swiftshader} node core/render/events.mjs "$HERE" --size 1080x1920
$PY "$HERE/mix.py"
sh "$TOOLS/mux.sh" "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/$NAME.mp4"
echo "fertig: $HERE/$NAME.mp4"
