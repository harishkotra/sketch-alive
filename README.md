# SketchAlive -  Draw Things Into Existence

SketchAlive is a local-first interactive physics whiteboard for a 10-inch
Meta Portal (and any modern browser). You **draw** rough shapes with a
finger, **say or type** what they are and how they should behave, and they
come alive in a live physics simulation:

- Draw a circle → *“This is a planet.”*
- Draw another circle → *“This is its moon. Make it orbit the planet.”*
- Draw a rectangle → *“This is the ground.”*
- Draw a circle → *“Make this ball bounce on the ground.”*
- Then modify anything by voice: *“Make the moon orbit faster”*,
  *“Turn off gravity”*, *“Hang the ball”*, *“Delete the moon”*.

No account, no cloud, no code. Every inference runs on your own hardware:
shape recognition in the browser on the Portal, speech recognition on the
machine next to it. The only thing that ever leaves the device is nothing.

![SketchAlive on the Meta Portal: solar-system scaffold with an orbiting moon](README-solar-system.png)


https://github.com/user-attachments/assets/bfb03347-839f-43a2-b036-25cf9d1ae137

> Captured from the Portal itself — star (anchor), planet, and its moon
> on the dashed orbit guide. Re-capture anytime with
> `adb exec-out screencap -p > README-solar-system.png`.

---

## Table of contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Architecture](#architecture)
- [How it works, stage by stage](#how-it-works-stage-by-stage)
- [The command schema](#the-command-schema)
- [Repo layout](#repo-layout)
- [Quickstart](#quickstart)
- [Running on the Portal](#running-on-the-portal)
- [Development](#development)
- [API (local backend)](#api-local-backend)
- [Verification performed](#verification-performed)
- [Forking & contributing](#forking--contributing)
- [Roadmap: features to add](#roadmap-features-to-add)
- [Troubleshooting](#troubleshooting)
- [Credits & licences](#credits--licences)

## Features

- **Draw → snap:** freehand strokes are recognised by Desert Ant Labs'
  **Shapes** model (in-browser WebAssembly); wobbly circles become true
  ellipses, boxes get square corners, lines snap to axes. Anything the
  model can't classify falls back to a labelled geometric fit, and
  **scribbling over an object erases it**.
- **Speak → act:** push-to-talk recording is transcribed by **Voz**
  (word-timestamped, on-device on the serving machine) and interpreted
  into a validated command. A typed command box runs the identical
  pipeline for silent testing.
- **Scene graph as truth:** objects, links and gravity live in one plain
  data structure (`src/scene.js`). Physics bodies are *derived* from it.
  Every mutation goes through validation (allow-listed intents and
  behaviours, clamped numbers, resolvable references) and is undoable.
- **Behaviours:** static platforms/anchors, bouncing balls
  (restitution), orbiting moons (kinematic orbit drivers with dashed
  guide rings), pendulums (Matter constraints to a point or a body),
  floating (high air friction), frozen.
- **Three starter scaffolds** — Solar system, Physics playground,
  Pendulum — inserted through the same scene pipeline as user drawings,
  so they are fully editable/deletable. There are deliberately **no
  scripted demo animations**.
- **Readable feedback:** live transcript + interpreted command log,
  per-object chips, and per-stage model latency/status chips (Shapes —
  X ms, Voz backend round-trip, command engine name).

## Tech stack

| Layer | Choice | Why |
| --- | --- | --- |
| UI / build | Vanilla JS modules + **Vite 8** (no framework) | Matches the other Portal Studio apps; tiny bundle, fast cold start on a 2019-era tablet SoC |
| Shape recognition | **Desert Ant Labs Shapes** (`@desert-ant-labs/shapes` 7.1.1, Ant Kernels WASM in a Web Worker) | 763 KB model, <10 ms/stroke on phones; verified running in Portal Chrome (relaxed WASM build) |
| Speech recognition | **Desert Ant Labs Voz** via the `da` CLI (`@desert-ant-labs/voz` family, Parakeet TDT 0.6B) | Word timestamps, ~0.05 s per short utterance on Apple silicon; the 399 MB weights are too heavy to pull into the Portal browser, so it runs on the paired Mac over the local network |
| Text → commands | **Parser v0** (deterministic grammar, `src/parser.js`) emitting Schemer-shaped JSON | **Schemer is in closed beta** (no public JS SDK yet); the parser is the seam where Schemer plugs in later |
| Physics | **Matter.js 0.20** | Deterministic, dependency-free rigid bodies + constraints; vendored into the bundle |
| Server | Python `server.py` (stdlib `http.server`, shared with Film Crew / Photo Booth / Guestbook) | Zero-install local serving, HTTPS on LAN, private inference endpoints with origin checks and concurrency locks |
| Device bridge | `adb reverse` (USB) | Puts the app on `localhost` inside Portal Chrome — a secure context, so mic + WASM work with no certificates |

## Architecture

```mermaid
flowchart LR
    subgraph Portal["Meta Portal (Chrome, 1280×800)"]
        DRAW["Touch canvas<br/>Pointer Events"]
        SHAPES["Shapes model<br/>Ant Web WASM worker<br/>in-browser"]
        SCENE["Scene graph<br/>src/scene.js — source of truth"]
        PHYS["Matter.js world<br/>derived bodies + orbit drivers"]
        RENDER["Canvas renderer<br/>labels, orbit guides, links"]
        DRAW --> SHAPES --> SCENE
        SCENE --> PHYS --> RENDER
        VOICEIN["Mic / typed box"]
        PARSER["Parser v0<br/>grammar → command JSON"]
        VOICEIN --> PARSER --> SCENE
    end
    subgraph Mac["Paired machine (this Mac)"]
        SERVER["server.py<br/>127.0.0.1:8000"]
        FFMPEG["ffmpeg<br/>→ 16 kHz mono WAV"]
        DA["da CLI<br/>Voz (Apple silicon)"]
        SERVER --> FFMPEG --> DA
    end
    VOICEIN -->|"POST /api/sketch-alive/transcribe<br/>audio over USB/LAN only"| SERVER
    SCENE -.->|"validation + undo<br/>snapshots"| SCENE
```

Data flow for one utterance:

```
finger draws circle
  → strokes grouped (≤850 ms gaps) → Shapes.recognize()
  → geometry {kind:'ellipse', x, y, w, h} held as "pending"
user says "This is its moon. Make it orbit the planet."
  → Voz transcript → parser → command JSON
  → Scene.applyCommand() validates + snapshots (undo)
  → createObject() → physics.rebuild() → Matter body + orbit driver
  → render loop draws it, moon circles the planet every frame
```

## How it works, stage by stage

### 1. Drawing and shape recognition (`src/draw` in `main.js`, `src/shapes.js`)

Pointer events collect strokes; strokes ending within 850 ms of each
other are grouped and sent to `Shapes.recognize(points, {rotation:'snapped'})`
on stroke end. The returned template (`ellipse`, `rectangle`, `line`,
polygons, `star`, `heart`, `cloud`, `arrow`, …) is converted to scene
geometry with relative outline points. A `scribble` result erases objects
whose centre falls inside its hull. If the model is unavailable or returns
`null`, `fitGeometry()` produces an honest fallback (closed+near-square →
ellipse/rectangle, elongated → line) and the status chip says
`fit fallback` instead of pretending.

The Ant Web worker expects its cores at `./builds/` next to the page.
`scripts/copy-ant-builds.mjs` (`npm run assets`) copies only the Shapes
cores (both `simd128` and `relaxed` builds — Portal Chrome uses
`relaxed`) from `node_modules/@desert-ant-labs/ant-web/builds/` into
`public/builds/`, which Vite copies to `dist/builds/`. Re-run it after
any Shapes upgrade.

### 2. Voice capture (`src/voice.js`)

Push-to-talk via `navigator.mediaDevices.getUserMedia({audio})` +
`MediaRecorder`. Recording starts on tap, stops on second tap, and the
blob is POSTed to the local backend. The Portal is the hard case:
device-level mic must be unmuted in Portal settings and Chrome's
per-site prompt allowed once — after that, permission state is
`granted` (verified: 48 kHz track). `start()` races the request against
a 60 s timeout so a never-answered prompt shows guidance instead of
hanging.

### 3. Transcription backend (`server.py: transcribe_utterance`)

`POST /api/sketch-alive/transcribe` (multipart, 16 MiB cap, single-flight
lock, same-origin check as the other uploads):

1. Sniffs the container (WebM/Ogg/WAV/MP4) from magic bytes
2. `ffmpeg` → 16 kHz mono `pcm_s16le` WAV in a temp dir
3. Runs `da voz <wav> --json` with a **dedicated clean `HF_HOME`** —
   a stale global Hugging Face token makes the CLI's model fetch fail
   with HTTP 401 (verified live); the server isolates its cache
4. Returns `{text, words[], processingSec, loadSec, durationSec}`

Measured: ~0.2–0.5 s end-to-end for a short command on this Mac.

### 4. Command interpretation (`src/parser.js`)

A deterministic grammar maps the transcript to the command schema below.
Design choices that matter:

- **Clause-based labelling:** “This is its moon. Make it orbit the
  planet.” labels the *moon* (first clause), not the planet (later
  clause). Noun fallback uses first-occurring known noun.
- **Verb-over-noun precedence:** “Make this ball bounce on the ground”
  is `bouncy`, not `static` — explicit action verbs beat the surface
  noun. “This is the ground” *is* `static`, via the label.
- **Speed/bounce factors:** “faster” → `orbitSpeedFactor: 1.6`,
  “twice as fast” → `2`, “bounce more” → `restitutionFactor: 1.5`
  (absolute values are computed by the validator from current state).
- Anything unmatched → `intent: "unknown"`, reported verbatim in the log.

This module is the **Schemer seam**: when early access lands, replace
`parseCommand()` internals with a Schemer call against the same JSON
Schema and delete nothing else.

### 5. Validation & scene graph (`src/scene.js`)

`Scene.applyCommand()` is the only mutation path for voice/typed input:

- Allow-listed intents: `create, modify, delete, connect, set_gravity,
  set_running, reset`; behaviours: `dynamic, static, anchor, bouncy,
  orbiting, pendulum, float, frozen`
- References resolve by label (fuzzy, singularised), `last`, or the
  tap-selected object; ambiguous/missing targets fail with a message
  listing what's on the board
- Numbers clamped: orbit speed 0.05–6 rad/s, restitution 0–0.98,
  gravity 0–2
- Orbit centres prefer a planet/earth, then any anchor/star, then a
  static body; radius/angle seed from current geometry
- A JSON snapshot is pushed before every successful mutation →
  one-tap **Undo** (50-deep)

### 6. Physics (`src/physics.js`)

Matter bodies are rebuilt from the scene on structural changes and
stepped at a **fixed 1000/60 timestep** (deterministic at any refresh
rate; avoids Matter delta warnings). Mapping notes:

- Matter 0.20 removed `Bodies.ellipse` → ellipse objects use circle
  bodies with average radius; rendering stays elliptical
- Orbits are kinematic drivers: each tick the moon's position/velocity
  are set on its circle around the centre body (Matter has no native
  orbit), angle advanced by `orbitSpeed`
- Pendulums are `Constraint`s (stiffness 0.92) to a world anchor point
  or a second body, length from the drawn geometry
- `engine.gravity.y` mirrors the scene gravity (0 = float)

Rendering is a custom canvas painter (dot grid, dashed orbit guides,
link lines, labels) — not `Matter.Render` — so labels and guides stay
crisp and touch-first.

## The command schema

```jsonc
{
  "intent": "create | modify | delete | connect | set_gravity | set_running | reset | unknown",
  "targetRef": { "label": "moon" },        // or "last" / "selected" / null
  "targetRef2": { "label": "planet" },     // connect only
  "label": "moon",                          // create only
  "properties": {
    "behavior": "orbiting",               // allow-list above
    "orbitOfRef": { "label": "planet" },  // or "auto"
    "orbitSpeed": 1.28,                   // absolute rad/s …
    "orbitSpeedFactor": 1.6,              // … or relative (validator resolves)
    "restitution": 0.85,
    "restitutionFactor": 1.5,
    "gravity": 0,                         // set_gravity only
    "running": false                      // set_running only
  },
  "engine": "parser-v0",                  // provenance, shown in UI
  "raw": "This is its moon. Make it orbit the planet."
}
```

Example validation failure (by design): `Delete the comet` →
`I couldn't find that object. On the board: planet, ground, ball.`

## Repo layout

```
sketch-alive/
├── index.html              # Vite entry (dev) / template for dist
├── vite.config.js          # base './', dist outDir, /api proxy for dev
├── package.json            # deps: @desert-ant-labs/shapes, matter-js
├── scripts/
│   └── copy-ant-builds.mjs # npm run assets — stage Shapes WASM cores
├── public/builds/          # generated cores (gitignored; regenerate)
├── src/
│   ├── main.js             # UI, drawing, render loop, templates, voice flow
│   ├── scene.js            # scene graph, validation, undo snapshots
│   ├── parser.js           # transcript → command JSON (Parser v0 / Schemer seam)
│   ├── physics.js          # Matter world derived from the scene
│   ├── shapes.js           # Shapes model wrapper + geometric fallback
│   ├── voice.js            # mic capture + backend client
│   └── style.css
└── dist/                   # build output, served by server.py (gitignored)
```

Plus, in the repo root: `server.py` (serves `dist/` for this app and
hosts the transcription endpoint), `index.html` (landing page card).

## Quickstart

Prerequisites on the serving machine:

- **Node ≥ 20** (`npm install`, `npm run build`)
- **Python ≥ 3.9** (the studio server; no pip deps)
- **ffmpeg** on PATH — macOS: `brew install ffmpeg`
- **Desert Ant CLI** for Voz: `curl -fsSL https://desertant.com/install.sh | sh`
  (first transcription downloads the ~400 MB model once; cached afterwards
  in `~/Library/Caches/desert-ant-models`)

```sh
cd sketch-alive
npm install
npm run assets     # stage Shapes cores into public/builds/
npm run build      # → dist/
cd ..
python3 server.py  # http://127.0.0.1:8000/sketch-alive/
```

No Portal? Open the same URL in any desktop/phone browser — mic, Shapes
and physics all work; it's the fastest way to test voice.

## Running on the Portal

With USB debugging enabled (verified path for this Portal, Android 10,
Chrome 152):

```sh
adb reverse tcp:8000 tcp:8000
adb shell am start -a android.intent.action.VIEW \
  -d "http://localhost:8000/sketch-alive/" org.chromium.chrome
```

`localhost` on-device is a secure context → microphone and WASM workers
work without certificates. Then, on the device:

1. Unmute/enable the microphone in Portal device settings
2. Draw → tap **Tap to speak**, say the command, tap again to finish —
   first tap shows Chrome's prompt; choose **Allow while visiting the
   site** so later taps are instant

Without USB, use `server.py --host 0.0.0.0 --port 8443 --cert … --key …`
per the top-level README and open the HTTPS LAN URL on the Portal.

Gotcha: with the Portal mic muted at OS level, `getUserMedia` never
resolves and Portal OS foregrounds its home app — if SketchAlive
“disappears” on a mic tap, that's the device mic state, not a crash
(the tab and scene are intact when you switch back).

## Development

```sh
cd sketch-alive
npm run dev    # Vite on :5173, /api proxied to server.py :8000
npm run build  # production bundle into dist/
```

Start `python3 server.py` (repo root) alongside for the Voz backend.
Useful debug handle in the browser console / DevTools:
`window.SketchAlive = { scene, physics, handleUtterance, applyTemplate }`
— e.g. `SketchAlive.applyTemplate('solar')`,
`SketchAlive.handleUtterance('turn off gravity')`.

## API (local backend)

| Endpoint | Method | Description |
| --- | --- | --- |
| `/api/sketch-alive/health` | GET | `{voz: bool, ffmpeg: bool, schemer: "closed-beta"}` — drives the status chips |
| `/api/sketch-alive/transcribe` | POST multipart `audio` | One utterance → `{text, words[{text,start,end}], processingSec, loadSec, durationSec}`. 415 bad container, 413 >16 MiB, 503 busy/no backend, 502 Voz failure |

```sh
curl -F audio=@utterance.webm http://127.0.0.1:8000/api/sketch-alive/transcribe
# {"text":"This ball should bounce on the ground","words":[…], …}
```

## Verification performed

- **Portal hardware:** Android 10 / Chrome 152, 1280×800 landscape.
  Shapes ready in-browser (relaxed build), stroke → hexagon snap,
  object creation from typed and spoken commands, mic granted
  (48 kHz), end-to-end voice round-trip 456 ms with transcript shown.
- **Parser/scene:** scripted Node tests over the spec's example
  sentences (planet/moon/ground/bounce/gravity/delete/undo) — these
  caught and fixed label-clause and verb-precedence bugs before shipping.
- **Backend:** WAV and WebM uploads transcribed correctly through the
  HTTP endpoint; health endpoint reflects `da`/`ffmpeg` presence.

## Forking & contributing

You need: Node, Python, ffmpeg, `da` CLI, and ideally a Portal or any
touch browser. The interesting seams, roughly in order of leverage:

1. **Swap in Schemer** — replace `parseCommand()` in `src/parser.js`
   with a Schemer call using the schema above (request early access at
   desertant.com/contact). You'll get freer phrasing (“make it go
   around the big one, faster and faster”) for free; keep the validator
   in `scene.js` exactly as is — it's the safety boundary. Set
   `engine: "schemer"` in the returned command so the UI stays honest.
2. **Add a behaviour** — add it to `BEHAVIORS` in `scene.js`, teach
   `physics.js` `makeBody`/its driver, add grammar verbs in
   `parser.js`, and a Node test sentence. (See roadmap for candidates.)
3. **Teach the parser a phrase** — one regex + one precedence rule in
   `parser.js`; add a scripted test like the ones in Verification.
4. **Shape handling** — `src/shapes.js: geometryFromShape` maps model
   kinds to scene geometry; star/heart/cloud already render via
   relative outlines but use approximate circle bodies — upgrade them
   to `Bodies.fromVertices` for faithful collisions.
5. **Backend** — endpoints live in `server.py`
   (`transcribe_utterance`, `find_desertant`); keep the isolated
   `HF_HOME` — a dirty global HF token breaks the CLI with opaque 401s.

House rules that keep this project coherent: scene graph stays the
single source of truth; **no simulated AI responses** (the UI must
always say which engine produced a result); everything model-related
runs locally (browser or LAN backend) — if a feature needs a cloud call,
it belongs in a different app; touch targets ≥48 px (Portal-first).

## Roadmap: features to add

- [ ] **Schemer integration** (closed beta → swap `parser.js` internals)
- [ ] **On-Portal Voz** via a tiny native WebView wrapper app (Android
      SDK `ai.desertant:voz`) so transcription needs no Mac; or split
      the difference: Portal records, Mac transcribes (current design)
- [ ] **Scene save/load** — autosave to `localStorage`, named scenes,
      export/import scene JSON, PNG snapshot of the board
- [ ] **Faithful polygon physics** — `Bodies.fromVertices` for
      triangle/star/heart/cloud/ink outlines; concave decomposition
- [ ] **Rope & spring tools** — draw a zigzag/curve → spring constraint
      with adjustable stiffness by voice (“make the spring looser”)
- [ ] **Tilt gravity** — Portal accelerometer drives `engine.gravity`
      vector; say “tilt left” to roll balls off a ledge
- [ ] **Sound** — **Groove** beat detection for a music mode (balls
      bounce on the beat), **Clear** cleanup before transcription,
      subtle thock/collide sounds via WebAudio (no assets)
- [ ] **Multi-stroke shapes** — better grouping heuristics (draw a box
      side-by-side in 3–4 strokes), `plus`/`cross` as junction tools
- [ ] **Undo/redo labels** — command history panel (“Created moon —
      12:03”) with jump-to-state, beyond the blind undo stack
- [ ] **Two-person modes** — **Who** diarisation + **Face** matching so
      each person at the Portal gets their own objects/listeners
- [ ] **Replay recording** — record scene+audio and export a captioned
      MP4 (the studio server already has ffmpeg export plumbing)

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| `Shapes · unavailable` chip | `npm run assets && npm run build`, hard-reload. The worker 404s on `builds/cores.js` if cores weren't staged |
| `Voz · backend missing` | Install the `da` CLI (see Quickstart); check `GET /api/sketch-alive/health` |
| Transcribe 502 with HF `401` | Stale global HF token — the server already isolates `HF_HOME=~/.cache/sketchalive-hf`; don't remove that |
| Mic tap → app vanishes (Portal) | Portal OS mic is muted at device level. Unmute in Portal settings, switch back to Chrome (tab/scene intact), retry; allow Chrome's prompt once |
| Mic tap → 60 s → guidance error | Same cause: prompt/OS mic never answered. Check device mic state first |
| Typed command “couldn't find X” | The log lists board objects verbatim — labels must roughly match what you said when creating (try “the ball”, not pronouns after reload) |
| `npm run build` asset 404 on LAN | Serve via `server.py` (it whitelists `.wasm`/`.json` and sets `application/wasm`); don't drop `dist/` behind a generic static server without those MIME types |

## Credits & licences

- Models/runtime: **Desert Ant Labs** — Shapes and Voz via their
  on-device SDKs (`@desert-ant-labs/shapes`, `da` CLI), free up to
  100k monthly active devices across models; see
  <https://desertant.com> and keep their attribution when shipping.
- Physics: **Matter.js** (MIT).
- Voz is built on NVIDIA Parakeet TDT 0.6B v3 (CC BY 4.0) per Desert
  Ant's model card.
- App code in this repo: Portal Studio apps, see repo root.
