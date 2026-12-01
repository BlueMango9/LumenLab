# Lumen Lab — LDR Virtual Laboratory

React + Vite application for SRMIST Physics Experiment 5. It uses Tailwind CSS, Recharts, Lucide React, and jsPDF for interactive simulation, six graph views, data tables, and report export.

## Start the app

```powershell
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`). Do not open `index.html` directly; this project needs Vite to resolve React modules and Tailwind.

For a production bundle:

```powershell
npm run build
npm run preview
```

## Product sections

- **Experiment Lab:** live reading cards, adjustable source distance and illumination, 3D-style optical bench, ideal circuit schematic, recording and dark measurement.
- **Graphs & Formula Lab:** six interactive Recharts, physical and virtual observation tables, I–V supply sweep, and downloadable PDF report.
- **Real Lab Experience:** three standard video players with clear states for assets not supplied.
- **Physics Concepts:** photoconductivity explanation, CSS energy-band diagram, and source notes.

## Scientific limits

The course manual specifies the LDR apparatus, 1 kΩ resistor, meter ranges, circuit topology, procedure, Ohm's law, and the two mandatory graphs. It does not give a calibrated resistance curve or identify a specific LDR part. `src/ldr-engine.js` therefore uses a configurable, illustrative response profile and ideal 5 V circuit; it is not a datasheet calibration, lux mapping, or physical measurement. The model is deliberately kept separate from user-entered physical readings.

Physical records are stored separately in the React app state from simulated records. `R_LDR = V_LDR / I`; when V is in volts and I in milliamps, the numeric result is kΩ. The meter input accepts the manual's 0–10 V and 0–10 mA ranges.

## Media

No lab videos or photos were supplied. Add rights-cleared MP4/H.264 assets under `public/assets/videos/` using the filenames in `src/App.jsx`. Add image sources to `public/assets/images/` and cite them in `SCIENTIFIC_SOURCES.md`. The cards currently show placeholders and do not claim to be real footage.

## Project notes

See `PROJECT_STATE.md`, `HANDOFF.md`, `PROJECT_CONTEXT.md`, `IMPLEMENTATION_PLAN.md`, `CODEX.md`, and `SCIENTIFIC_SOURCES.md`.
