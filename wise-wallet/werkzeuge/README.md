# Wise Wallet: Werkzeuge für die Eulen-Finanz-Shorts

Hier liegt alles, was man braucht, um die Wise-Wallet-Shorts (Penny und Max, gezeichnete Eulen, 1080×1920, ca. 45 s) zu bauen. Bild, Animation, Musik und Geräusche entstehen komplett im Code. Es gibt keine Bilddateien der Eulen: Max, Penny und alle Symbole werden mit Canvas-Code gezeichnet.

## Ordner

```
wise-wallet/
├── werkzeuge/
│   ├── README.md            diese Anleitung
│   ├── neues-video.sh       legt ein neues Video-Projekt an
│   ├── vorschau.sh          Standbilder zum Prüfen (Kontaktbogen)
│   ├── mux.sh               Bild + Ton zusammen, Lautheit auf −14 LUFS (YouTube)
│   ├── vorlage/             Vorlage für jedes neue Video
│   │   ├── head.js          Zeichen-Grundlagen + die Eule owl() (in szenen.js: Penny = Brille + Schleife, Max = blaue Kappe)
│   │   ├── props.js         Symbole: Münzen, Glas, Burger, Geldschein, Auto, Torte, Tacho, Haus, Heuhaufen …
│   │   ├── tail.js          Bildaufbau pro Frame
│   │   ├── szenen.js        Beispiel-Szenen (wird pro Video ersetzt)
│   │   ├── lines.json       Beispiel-Sprechtext
│   │   ├── caps.json        Pausen zwischen den Zeilen, Moll-Abschnitt
│   │   ├── mix.py           Musik (Pizzicato + Marimba, 104 bpm), Geräusche, Stimme, Mischung
│   │   ├── prep.py          Zeitplan aus Sprachdauer und Wortzeiten (timeline.json)
│   │   ├── build.sh         baut ein Video komplett
│   │   ├── fonts/           Schrift Comic Neue (SIL Open Font License, OFL.txt)
│   │   └── CREDITS
│   ├── titelbild/           Vorschaubild-Vorlage (title.html) + titelbild.sh
│   └── lib/                 Render-, Stimmen- und Audio-Werkzeuge (aus Lemo-Opuscar, MIT, siehe lib/LICENSE.txt)
│       ├── core/render/     video.mjs, still.mjs, events.mjs … (Chromium über playwright-core)
│       ├── core/tts/        tts.py (Kokoro), asr_check.py (Whisper-Prüfung), voices-v1.0.bin
│       ├── core/audio/      sfx.py (Klangbausteine)
│       ├── package.json     Node-Abhängigkeit
│       └── requirements.txt Python-Abhängigkeiten
├── projekte/<video>/        die 7 bisherigen Videos, jeweils mit build.sh
├── skripte/                 Sprechtexte, Quellen, Titel, Beschreibungen, Titelbild-Texte (JSON + Markdown)
├── covers/                  die Vorschaubilder der 7 Videos
└── *.mp4                    die fertigen Upload-Dateien (Titelbild im ersten Einzelbild)
```

## Die Stimme

| | |
|---|---|
| Modell | **Kokoro-82M**, Version 1.0, als ONNX-Export (`kokoro-v1.0.onnx` + `voices-v1.0.bin`) |
| Stimme | **`am_michael`** (amerikanisches Englisch, männlich) |
| Einstellungen | Tempo `speed: 1.0`, Sprache `en-us`, keine Nachbearbeitung außer in `mix.py`: Hochpass 80 Hz, leichte Kompression, Pegel normalisiert |
| Anbieter | Modell und Stimmen von **hexgrad**, https://huggingface.co/hexgrad/Kokoro-82M (Apache License 2.0). ONNX-Export und Laufzeit **kokoro-onnx** von thewh1teagle, https://github.com/thewh1teagle/kokoro-onnx (Laufzeit: MIT) |
| Download | https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0, Dateien `kokoro-v1.0.onnx` (ca. 310 MB) und `voices-v1.0.bin` (ca. 27 MB) |
| Kosten | kostenlos, läuft offline auf dem eigenen Rechner, kein Konto nötig |

Hochgeladen ist nur `voices-v1.0.bin` (27 MB, liegt schon in `lib/core/tts/`). Die Modelldatei `kokoro-v1.0.onnx` ist größer als 50 MB und deshalb nicht im Repo. Lade sie vom Link oben herunter und lege sie nach `werkzeuge/lib/core/tts/kokoro-v1.0.onnx`.

Jede Sprechzeile in `lines.json` legt Stimme und Tempo selbst fest:

```json
{"id": "l01", "text": "This hundred dollar bill is shrinking.", "voice": "am_michael", "speed": 1.0, "asr": "This $100 bill is shrinking."}
```

Zahlen im Sprechtext immer ausschreiben („twenty four“). Das Feld `asr` enthält dieselbe Zeile mit Ziffern, nur für die automatische Sprachprüfung (Whisper).

## Einmal einrichten

Nötig sind Python 3.11–3.13, Node.js 20+ und ffmpeg.

```sh
cd wise-wallet/werkzeuge/lib
pip install -r requirements.txt                       # numpy, scipy, soundfile, soxr, pillow, kokoro-onnx, faster-whisper
npm install                                           # playwright-core
node node_modules/playwright-core/cli.js install chromium-headless-shell
# Stimme: kokoro-v1.0.onnx herunterladen (siehe oben) und nach core/tts/ legen
```

Die Sprachprüfung lädt beim ersten Lauf das Whisper-Modell `base.en` (ca. 145 MB) von Hugging Face. Offline geht es mit `WHISPER_MODEL=/pfad/zum/modell`.

## Neues Video bauen

```sh
cd wise-wallet
sh werkzeuge/neues-video.sh owl-taxes          # legt projekte/owl-taxes/ an
#  1. projekte/owl-taxes/lines.json   Sprechtext schreiben (eine Zeile = eine Szene)
#  2. projekte/owl-taxes/szenen.js    Szenen zeichnen (Beispiele: projekte/owl-inflation/szenen.js)
#  3. projekte/owl-taxes/caps.json    Pausen, Moll-Abschnitt ("minor": ["l06", "l07"]) oder null
sh projekte/owl-taxes/build.sh                 # → projekte/owl-taxes/owl-taxes.mp4
```

Prüfen zwischendurch (nach dem ersten `build.sh`): `sh werkzeuge/vorschau.sh owl-taxes 2 5 9 14` erzeugt Standbilder als `projekte/owl-taxes/stills/vorschau.jpg`.

Vorschaubild für YouTube: `sh werkzeuge/titelbild/titelbild.sh owl-taxes "TAXES ARE" "eating your money" "#d8263a" 3`. Ergebnis ist `owl-taxes-upload.mp4`: Die Titelkarte liegt nur auf dem ersten Einzelbild. In Buffer `thumbnailOffset: 0` setzen.

Ein altes Video neu bauen: `sh projekte/owl-inflation/build.sh`.

Einstellungen über Umgebungsvariablen: `PY` (Python-Befehl, Standard `python3`), `WORKERS` (Render-Prozesse, Standard 4), `LEMO_ANGLE` (Standard `swiftshader` für Rechner ohne GPU, auf dem Mac `metal`).

## Was `build.sh` macht

1. `szenen.js` + Vorlage → `index.html`
2. `tts.py`: Stimme für jede Zeile → `voice/*.wav`
3. `asr_check.py`: Whisper hört nach, ob alles richtig gesprochen wurde
4. `prep.py`: Zeitplan (`timeline.json`)
5. `video.mjs`: Bild rendern (30 fps) → `out/video.mp4`
6. `events.mjs` + `mix.py`: Musik, Geräusche und Stimme mischen → `out/mix.wav`
7. `mux.sh`: zusammenfügen, Lautheit −14 LUFS → `<name>.mp4`

## Die 7 bisherigen Videos

| Projekt | Thema | Sprechtext + Quellen |
|---|---|---|
| `owl-compound-interest` | Zinseszins | `skripte/owl-compound-interest.md` |
| `owl-credit-card` | Kreditkarte | `skripte/owl-credit-card.md` |
| `owl-inflation` | Inflation | `skripte/owl-inflation.md` |
| `owl-emergency-fund` | Notgroschen | `skripte/owl-emergency-fund.md` |
| `owl-budget-50-30-20` | 50/30/20-Budget | `skripte/owl-budget-50-30-20.md` |
| `owl-index-funds` | Indexfonds | `skripte/owl-index-funds.md` |
| `owl-credit-score` | Kredit-Score | `skripte/owl-credit-score.md` |

Jedes Skript gibt es auch als JSON (`skripte/<projekt>.json`) mit Sprechtext, Quellen, YouTube-Titel, Beschreibung und Titelbild-Text. `skripte/buffer-posts.json` enthält alle Posts so, wie sie in Buffer geplant wurden. Zinseszins und Kreditkarte sind ältere Projekte: Ihr Bild steht direkt in `index.html` statt in `szenen.js`.

## Lizenzen

- `lib/`: Code aus Lemo-Opuscar (https://github.com/lemomo-ai/lemo-opuscar), MIT License, © 2026 SecondFirst Pty Ltd (LemoLab), siehe `lib/LICENSE.txt`.
- `voices-v1.0.bin` / Kokoro-82M: Apache License 2.0 (`lib/core/tts/LICENSE-Apache-2.0.txt`).
- Schrift Comic Neue: SIL Open Font License 1.1 (`vorlage/fonts/OFL.txt`).
- Eulen, Symbole, Szenen, Musik und Texte: für Wise Wallet im Code erstellt.
