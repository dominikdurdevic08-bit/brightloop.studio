#!/bin/sh
# Vorschaubild auf das ERSTE Einzelbild legen (1/30 s, beim Abspielen unsichtbar), Video sonst unverändert.
# Aufruf: sh werkzeuge/titelbild/titelbild.sh <name> "ZEILE 1" "Zeile 2" "#d8263a" <Sekunde der Hintergrund-Szene>
# Ergebnis: projekte/<name>/<name>-upload.mp4 und projekte/<name>/titelbild.png  (in Buffer thumbnailOffset 0 setzen)
set -e
D=$(cd "$(dirname "$0")" && pwd); P=$(cd "$D/../../projekte/$1" && pwd); N=$1
node "$D/titelbild.cjs" "$P/out/karte.png" "$2" "$3" "${4:-#d8263a}"
ffmpeg -nostdin -v error -y -ss "${5:-3}" -i "$P/$N.mp4" -i "$P/out/karte.png" -filter_complex "[0][1]overlay=0:0" -frames:v 1 "$P/titelbild.png"
ffmpeg -nostdin -v error -y -i "$P/$N.mp4" -i "$P/titelbild.png" -filter_complex "[0][1]overlay=0:0:enable='eq(n,0)',format=yuv420p[v]" -map "[v]" -map 0:a -c:v libx264 -crf 18 -preset medium -c:a copy -movflags +faststart "$P/$N-upload.mp4"
echo "fertig: $P/$N-upload.mp4"
