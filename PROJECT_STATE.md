# Project state

Last updated: 1 December 2026

## Status

The LDR virtual lab has been rebuilt as a React/Vite application. A production build succeeds. Browser rendering could not be visually inspected because the Codex in-app browser timed out before attaching to the local preview.

## Stack

- React 19 and Vite 6
- Tailwind CSS 3 and custom CSS for the 3D-style optical bench, layered instrument panels, and light theme
- Recharts 3.11 for six interactive graphs
- Lucide React icons
- jsPDF and AutoTable, dynamically imported only when the user exports a report

## Scientific model and data

Shared calculation module: `src/ldr-engine.js`. It implements an explicitly illustrative, configurable response curve and an ideal 5 V source with a 1 kΩ series resistor. `R_LDR = V_LDR / I`; volts divided by milliamps yields kΩ numerically.

Reading shape: `{ id, source, mode, dark, distanceCm, intensityPercent, voltageLdrV, currentMa, resistanceKOhm, timestamp }`. Physical and simulated records are kept distinct. G1 and G2 are manual-required; G3–G6 are extended analysis.

## Included

- Four React-rendered tabs and client-side tab state.
- Intensity and distance modes with controls, live readings, 3D-style optical bench, and correct circuit topology.
- Physical and simulated observation entry with source labels and meter limits.
- Six Recharts, shared state tables, I–V simulation, and downloadable PDF report.
- Light/dark theme, video placeholders/players, concept diagram, source register.

## Validation

- `npm install` completed; dependencies are declared in `package.json` and locked in `package-lock.json`.
- `npm run build` succeeded with React/Vite/Recharts 3.11.3 after the I–V graph was switched to a numeric scatter plot.
- Vite reports a 785 kB deferred PDF chunk; the main app entry is 46 kB, charts are 470 kB, and React vendor is 230 kB. PDF code loads only when exporting.
- No automated test suite was run. Browser preview is outstanding because the in-app browser attachment timed out.

## Remaining

- Open with `npm run dev` and visually inspect the tabs/interactions at desktop and mobile widths.
- Add real photos/videos only when supplied and rights-cleared.
- Consider including graph images in the PDF; current PDF includes formulas and data tables, while live graphs are interactive in the app.
