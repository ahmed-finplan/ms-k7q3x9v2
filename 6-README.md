# Moghazy Studio (أحمد المغازي موغاستوديو) v0.2 (name provisional)

CapCut-style video editor for Windows (Electron). Arabic RTL interface.

## Run
1. Install Node.js LTS (https://nodejs.org).
2. Double-click `run.bat` (first run does `npm install`, needs internet, a few minutes).

## Build a Windows .exe
`npm install` then `npm run dist` (output in `dist/`). Or push to GitHub: the workflow in `.github/workflows/build.yml` builds the .exe as a downloadable artifact.

## What works (v0.1)
- Import video, audio, images. Multi-track timeline: drag, split (S), delete, undo, zoom.
- Text templates (6 styles), fade in/out, per-clip filters, speed, volume, scale.
- Aspect ratios 16:9, 9:16, 1:1.
- Beat analysis and "cut to beat" (splits video or spreads images on beats).
- SRT import. Auto Arabic subtitles with Whisper (downloads ~40 MB model on first use, needs internet once, then runs locally).
- Export records the timeline in real time (export time = video length), then converts to MP4 with bundled ffmpeg.
- Save/open project (JSON; media must be re-imported).

## Known limits
- Not a 64-tool suite. No 3D, no VST, no auto dubbing, no background removal yet.
- Export is real-time, not faster than playback; 4K not tuned.
- Subtitle accuracy depends on the Whisper base model; review the text.
- Electron wrapper and .exe build were not run in the build environment (Linux). The editor itself was tested in Chrome.

## New in v0.2
- English / Arabic UI switch (top bar).
- Effects (sepia, invert, color cycle, vignette, shake, mirror, glitch, pulse) and transitions (fade, slide, zoom, wipe) per clip.
- Voiceover recording from the mic straight into the timeline (or import any audio file).
- Screen recording into the timeline (Windows: system audio via loopback, untested).
- Free libraries inside the app: Openverse (CC images and sounds) and Wikimedia Commons (video). Each result shows license and author; check what the license requires before publishing.
- Recordings are converted with ffmpeg (desktop app) so seeking works.
Tested in headless Chrome: UI, English switch, glitch + slide render, library search and download of image/audio/video, mic recording with a fake device. NOT tested: Electron shell, screen recording, Whisper subtitles, MP4 export, .exe build.
