# Handoff

Date: 1 December 2026  
Branch/commit: No Git repository was present in the workspace.

## Current project

React/Vite application under `outputs/ldr-virtual-lab/`. The app opens through Vite, not by double-clicking `index.html`. Start with `npm install` and `npm run dev`.

## Important files

- `src/main.jsx` — React root.
- `src/App.jsx` — tab app, controls, graphs, tables, media, PDF report.
- `src/index.css` — Tailwind entry and design system/custom 3D-style UI.
- `src/ldr-engine.js` — shared scientific calculations.
- `vite.config.js`, `tailwind.config.js`, `postcss.config.js` — build configuration.
- `SCIENTIFIC_SOURCES.md` and supplied project brief copies — source basis and product requirements.

## Validation and limitations

`npm install` completed and `npm run build` succeeded. No automated test suite was run. Browser preview could not be attached through the Codex in-app browser, so visual inspection is still needed. The build emits a warning for the 785 kB PDF chunk; it is dynamically imported only by the report button. Current PDF contains report sections and tables but not graph images. Videos/images are placeholders because none were provided.

## Suggested next steps

1. Start Vite and inspect all four tabs, mode toggles, measurement entry, graphs, light/dark theme, and PDF download.
2. If needed, further split PDF generation or add graph images.
3. Add rights-cleared media assets when supplied.
4. Keep physical readings separate from simulated output; do not change the illustrative model into a claimed calibration without component data.
