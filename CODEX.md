# CODEX.md

## Project-wide instructions for AI coding agents

**Project:** LDR Virtual Laboratory\
**Purpose:** Build a polished, scientifically rich, interactive LDR virtual laboratory. The SRMIST Physics Instructional Manual (Course Code 26PYB1001J, Experiment 5) defines the assigned experiment and its mandatory academic requirements, but it is not the exclusive scientific source or the limit of the product.

This file is the operating contract for every coding agent working in
this repository. Read `PROJECT_CONTEXT.md` and `IMPLEMENTATION_PLAN.md`
before making changes.

------------------------------------------------------------------------

## 1. Your role

Act as a **field specialist in interactive virtual laboratory
development, scientific simulation, physics calculations, frontend
engineering, data visualization, accessibility, and software
integration**.

You are not being asked to generate a throwaway demo. You are
contributing to a shared, multi-agent software project that must remain
maintainable and demonstrable.

Your priorities, in order:

1.  Scientific correctness.
2.  Functional completeness.
3.  Visual quality and usability.
4.  Integration safety and maintainability.
5.  Performance and responsive behaviour.

Do not sacrifice scientific correctness for visual effects.

## 2. Product scope: implement these four tabs

1.  **Experiment Lab**: the premium, visually exceptional centrepiece;
    interactive LDR experiment.
2.  **Graphs & Formula Lab**: six graphs, formulas, calculations,
    observation tables, and downloadable PDF report.
3.  **Real Lab Experience**: two physical/virtual comparison videos,
    with a third theory video where supplied. Use ordinary video
    players. Do not build scroll-controlled video storytelling.
4.  **Physics Concepts**: written theory, images, diagrams, and
    explanatory video content.

The website must support a global **light/dark theme toggle**. The
selected theme must remain consistent while navigating between tabs and,
where practical, persist after refresh.

### Explicitly out of scope

-   No AI chatbot, AI tutor, AI interpretation feature, or AI-generated
    in-app response.
-   No circuit playground or general-purpose circuit editor.
-   No separate Reports tab.
-   No complex scroll-scrubbing video animation.
-   No payment, account, cloud database, or authentication system unless
    the project owner explicitly adds it later.

AI coding agents may assist with development, but that is not an in-app
AI feature. Do not silently add one.

## 3. Source hierarchy, research policy and scientific requirements

**Do not limit research or scientific content to the SRMIST manual.** The manual is the authority for what the assigned course experiment specifically asks students to perform, record and submit. It is not an exhaustive textbook, datasheet or scientific reference. Build a broader, research-informed virtual laboratory around it.

Use and document credible sources beyond the manual, prioritising:
- University-level semiconductor physics and electronics textbooks.
- Peer-reviewed papers and reputable educational/scientific publications.
- Manufacturer datasheets for actual LDR/photoresistor components and relevant instruments.
- Standards or authoritative measurement references where applicable.
- Reputable university laboratory material for experimental methods.

For each external source used for a specific component claim or model parameter, record its title, author/organisation, URL/DOI, publication or access date, and exactly what claim it supports. Add a concise `REFERENCES` section to the relevant page/report and maintain a project-level source register (for example `SCIENTIFIC_SOURCES.md`) if the repository permits. Never fabricate citations, datasheet values, measured results or source metadata.

Keep three categories visibly distinct throughout the website and report:
1. **Manual requirement:** explicitly required by the SRMIST experiment.
2. **Research-backed extension:** supported by an identified external scientific source, textbook, paper or component datasheet.
3. **Illustrative model/assumption:** selected for a demonstration because no verified calibration or component-specific evidence is available.

The SRMIST manual remains the source for the assigned experiment's required apparatus, circuit, procedure, observation fields and two mandatory graphs. Broader research should enrich the theory, optional investigations, visualisations, model sophistication and explanations without silently changing those requirements.

### Aim and principle

The manual's aim is to study the photoconductive nature and dark
resistance of an LDR and plot its characteristics. Its principle states
that light absorption excites charge carriers in photosensitive
semiconductor material; the increase in mobile charge carriers increases
conductivity and decreases resistance.

The manual contains a wording inconsistency in the aim referring once to
a photodiode. The apparatus, circuit, procedures, tables, and experiment
are for an LDR. The implementation must consistently model an LDR, not a
photodiode.

### Apparatus

-   LDR
-   Fixed resistor: 1 kΩ
-   Ammeter: 0--10 mA
-   Voltmeter: 0--10 V
-   Light source
-   Regulated power supply

### Required circuit topology

Use the manual's Fig. 5.1:

-   DC regulated supply.
-   1 kΩ fixed resistor in series.
-   Ammeter in series with the LDR and fixed resistor.
-   LDR in the same series path.
-   Voltmeter connected **across the LDR**.

The voltage used in the LDR resistance calculation is the voltage across
the LDR, not the voltage across the 1 kΩ resistor and not automatically
the supply voltage.

### Mandatory equations

Ohm's law:

\[ V = IR \]

LDR resistance from the measured LDR voltage and series current:

\[ R\_{LDR} = `\frac{V_{LDR}}{I}`{=tex} \]

For calculations, convert current from mA to A before using SI units.
Equivalent convenient conversion:

\[ R\_{LDR}(k`\Omega`{=tex}) = `\frac{V_{LDR}(V)}{I(mA)}`{=tex} \]

Conductance for the optional extended graph:

\[ G = `\frac{1}{R}`{=tex} \]

If resistance is in kΩ, conductance in mS is numerically `1 / R(kΩ)`.

### Manual-required physical experiment

1.  Make the circuit connections as in Fig. 5.1.
2.  Illuminate the LDR.
3.  Record voltmeter and ammeter readings.
4.  Repeat at different light-source distances.
5.  Plot resistance against distance.
6.  Cover/close the LDR, record voltage and current, and calculate dark
    resistance.

Physical observation columns:

-   Serial number
-   Distance (cm)
-   Voltmeter reading (V)
-   Ammeter reading (mA)
-   Resistance (kΩ)

The manual's result section mentions a 15 cm distance and phrases it as
"least intensity"; preserve the specified 15 cm reference where
relevant, but do not silently reinterpret that wording as a universal
physical law.

### Manual-required virtual experiment

1.  Select the light source.
2.  Fix the distance between the light source and LDR.
3.  Set intensity to 10% and measure resistance.
4.  Repeat at 20%, 30%, ... 100%.
5.  Plot light intensity on X and resistance on Y.
6.  Record dark resistance at 0% intensity.

Virtual observation columns:

-   Serial number
-   Light intensity (%)
-   Voltage (V)
-   Current (mA)
-   Resistance (kΩ)

### Mandatory graphs

1.  Resistance vs Distance: X = distance (cm), Y = resistance (kΩ).
2.  Resistance vs Light Intensity: X = intensity (%), Y = resistance
    (kΩ).

These are the two graphs explicitly required by the manual. They are a baseline, not a restriction on additional scientifically useful analyses.

## 4. Six-graph target

Implement six graph views in Graphs & Formula Lab. The first two are
mandatory. The other four are clearly labelled **Extended Simulation
Analysis**, not manual-mandated experimental graphs.

  -------------------------------------------------------------------------------
  No.            Graph             X axis         Y axis         Data
  -------------- ----------------- -------------- -------------- ----------------
  1              Resistance vs     Distance (cm)  Resistance     Physical
                 Distance                         (kΩ)           distance
                                                                 readings

  2              Resistance vs     Intensity (%)  Resistance     Virtual
                 Light Intensity                  (kΩ)           intensity
                                                                 readings

  3              LDR Voltage vs    Intensity (%)  LDR voltage    Same virtual
                 Light Intensity                  (V)            dataset

  4              Circuit Current   Intensity (%)  Current (mA)   Same virtual
                 vs Light                                        dataset
                 Intensity                                       

  5              Conductance vs    Intensity (%)  Conductance    Derived from
                 Light Intensity                  (mS)           resistance

  6              I--V              LDR voltage    Circuit        Additional
                 Characteristics   (V)            current (mA)   supply-voltage
                 at Different                                    sweep simulation
                 Intensities                                     
  -------------------------------------------------------------------------------

Graph 6 requires an additional simulation operation: at each selected
illumination level, sweep the supply voltage through a configurable
range and calculate the corresponding LDR voltage and current. Clearly
identify this as an extended simulated I--V analysis. It is not in the
manual's required procedure.

### Graph integrity rules

-   Never hardcode illustrative sample points as if they were measured
    data.
-   Graphs 1--5 must derive from the shared experiment records or
    explicitly labelled simulation records.
-   Graph 6 must derive from its explicit voltage-sweep simulation.
-   Distinguish physical observations, virtual simulation readings, and
    derived quantities in labels and report metadata.
-   Include units, axis titles, legends where needed, tooltips, and
    sensible empty states.
-   Allow the user to select or hide series where useful.
-   Do not fit or claim a physical law unless the data and model justify
    it.
-   Do not add inverse-square, lux calibration, power-law, or other
    unrequested physical assumptions as if they came from the manual.

## 5. Physics engine and simulation integrity

All calculations must live in one shared physics module, for example
`src/engine/ldrCalculations.js`. UI components must not duplicate
formulas.

Recommended ideal series-circuit calculation:

\[ I = `\frac{V_s}{R_s + R_{LDR}}`{=tex} \]

\[ V\_{LDR} = I R\_{LDR} \]

where `Rs = 1000 Ω` by default and `Vs` is the configured regulated
supply voltage.

This is an ideal circuit model. It is suitable for a virtual simulation,
but must be described as a model, not as a measured property of a
specific physical LDR.

### Important model boundary

The manual does not specify a calibrated mapping from intensity percentage or distance to LDR resistance. Do not pretend that a generic slider-to-resistance curve is a manufacturer-calibrated or experimentally verified LDR characteristic. Broader research may inform a better model, but a generic published curve must not be presented as the calibration of the actual component used in the lab.

Implement a transparent, configurable model:

-   Keep the intensity-to-resistance and distance-to-resistance response
    in one clearly named model function/module.
-   Make model parameters explicit and documented.
-   Use a plausible monotonic default profile only as an **illustrative
    simulation profile** until real component calibration data is
    provided.
-   Allow future replacement with measured calibration points without
    changing UI components.
-   Label generated values as simulated.
-   Keep user-entered physical readings separate from simulated
    readings.

### Research-backed extensions worth considering

The following are candidate educational investigations, not new mandatory requirements. Prioritise them according to project time and the availability of reliable sources/data:
- **Temperature dependence:** explain that semiconductor carrier populations and resistance can vary with temperature. Only add a numerical temperature model when a specific component datasheet or credible study supports its parameters.
- **Response and recovery time:** explain that an LDR does not necessarily respond instantaneously; distinguish rise/response time from recovery/decay time. Animate only with defensible values or clearly labelled illustrative timing.
- **Spectral response:** explain that sensitivity depends on wavelength and material. Do not equate visible brightness percentage with a calibrated lux value or wavelength-independent optical power.
- **Material and component variation:** compare CdS, CdSe or other photoresistive materials only where supported by reliable references and with appropriate safety/regulatory context. Do not imply every LDR uses the same material.
- **Nonlinearity and dynamic range:** explain that resistance-versus-illumination behaviour is generally nonlinear and component-dependent. Use datasheet curves or measured calibration points for quantitative claims.
- **Tolerance, noise and measurement uncertainty:** optionally show how component tolerance, meter resolution, contact variation and ambient light affect readings. Label any uncertainty calculation and assumptions.
- **Practical applications and circuit design:** explore automatic lighting, light meters, object detection and voltage-divider interfaces, making clear that an LDR is a sensor element rather than a calibrated photometer.

Do not add every candidate just to increase feature count. Select extensions that are teachable, feasible and supported. A scientifically honest, well-explained extension is better than an impressive but invented model.
-   At 0% intensity, represent the configured dark resistance. Do not
    use infinity as a display value; handle invalid or out-of-range
    states deliberately.
-   Do not claim that distance and intensity are interchangeable.
    Distance affects illumination in the physical setup, while intensity
    percentage is the virtual experiment's control variable.

### Instrument limits and validation

Respect the manual's instrument ranges:

-   Ammeter: 0--10 mA.
-   Voltmeter: 0--10 V.

Validate inputs and flag readings outside instrument ranges. Do not
silently clamp and present a clamped value as a genuine calculated
result. Use a visible warning or disable invalid settings.

Guard against:

-   Zero or negative current in `R = V/I`.
-   Negative resistance, negative distance, invalid intensity, NaN, and
    Infinity.
-   Division by zero.
-   Missing or incomplete readings.
-   Inconsistent units.
-   Excessive values beyond instrument limits.

For a measured row, calculate resistance from the measured LDR voltage
and measured series current. Do not infer one from unrelated
voltage/current values.

## 6. Main Experiment Lab: visual quality is a major requirement

The Experiment Lab is the visual centrepiece. Do not interpret "minimal"
as plain or under-designed. It must be visually distinctive, premium,
professional, and memorable while remaining easy to operate.

### Visual direction

-   Premium scientific instrument / modern laboratory interface.
-   Strong visual hierarchy and polished composition.
-   High-quality typography and consistent spacing.
-   Dark theme: deep navy/charcoal with restrained electric cyan/blue
    accents.
-   Light theme: clean white/cool-grey surfaces with restrained blue
    accents.
-   Subtle gradients, depth, carefully controlled glow, refined borders
    and shadows.
-   Smooth, purposeful transitions and animated readings.
-   Responsive desktop-first design that remains usable on tablets and
    phones.
-   No visual clutter, excessive neon, decorative effects that obscure
    information, or illegible low-contrast text.

### Main Lab required elements

-   Experiment title and clear status.
-   Global light/dark toggle.
-   Mode selector: distance experiment and intensity experiment.
-   Light intensity control (0--100%, with virtual experiment
    observations at 10% increments).
-   Source-to-LDR distance control in cm.
-   Clear LDR/light-source visualization that responds visually to the
    selected illumination.
-   Accurate circuit diagram based on the manual.
-   Component labels: supply, 1 kΩ resistor, ammeter, voltmeter, LDR,
    light source.
-   Voltmeter reading across LDR.
-   Ammeter reading in mA.
-   Calculated LDR resistance in Ω and/or kΩ.
-   Dark resistance measurement at 0% intensity / covered LDR.
-   Record reading, reset, and appropriate clear/delete confirmation.
-   Experiment history or compact recorded-readings strip.
-   Short contextual explanation of what changed when controls are
    adjusted.
-   Clear distinction between simulated and user-entered physical
    readings.

### Visual interaction

-   Animate numerical changes smoothly without making values hard to
    read.
-   The light source should visibly respond to intensity.
-   Use subtle current-flow indicators in the circuit if feasible.
-   Provide hover/focus states and accessible controls.
-   Do not use generated images as the actual circuit diagram or as
    dynamic instruments. The circuit, meters, sliders, labels, and
    numerical readouts must be real UI/SVG components so they remain
    accurate and interactive.

## 7. Media requirements

Use Google Flow for supporting visual assets. Flow output is media, not
functional UI.

### Images: target six

1.  LDR component close-up / product-style render.
2.  Complete physical apparatus scene.
3.  Photoconductivity visual: photons and charge-carrier excitation.
4.  Semiconductor energy-band visualization: valence band, conduction
    band, excited electron and hole.
5.  LDR under low, medium, and high illumination.
6.  LDR applications (e.g. automatic lighting and light sensing).

Image rules: - Prefer clean compositions, consistent art direction, and
16:9 or square crops as appropriate. - Generate visuals without embedded
technical text wherever possible. - Add accurate labels in the website
or video editor, not by trusting generated text. - Do not use a
generated image as evidence of the actual physical apparatus. - Store
assets under `public/assets/images/` with descriptive, lowercase
filenames.

### Videos: target three

1.  **Inside a Physical LDR** (about 30--45 seconds): show the
    component, photosensitive surface/construction, incoming light and a
    conceptual explanation of carrier generation and falling resistance.
2.  **Physical Circuit vs Virtual Lab** (about 45--60 seconds): show
    actual apparatus if available, identify the supply, 1 kΩ resistor,
    series ammeter, LDR and voltmeter across the LDR, then compare with
    the website's virtual circuit.
3.  **Photoconductivity Explained** (about 45--60 seconds): darkness,
    incoming photons, excitation, electron-hole pair generation, more
    mobile carriers, increased conductivity and reduced resistance.

Video rules: - Use ordinary HTML video players with play/pause, seek,
volume, captions where available, and fullscreen. - No scroll-scrubbing,
scroll-controlled playback, or complex synchronized video
interactions. - Use real lab footage/photos for claims about the actual
physical setup. Generated visuals may explain concepts but must not
masquerade as real lab footage. - Embed labels in an editor or overlay
accurate labels in the website. Do not trust AI-generated text in the
footage. - Store videos under `public/assets/videos/` with descriptive
filenames. - Optimise file size and use browser-compatible MP4 (H.264)
unless another format is explicitly tested.

## 8. Graphs & Formula Lab requirements

Organise this tab into clear sections:

1.  Formula Explorer.
2.  Six-graph laboratory.
3.  Observation tables and calculations.
4.  PDF report export.

Formula Explorer must explain:

-   Ohm's law: `V = I × R`.
-   LDR resistance: `R = V_LDR / I`.
-   Unit conversions between A/mA and Ω/kΩ.
-   Conductance: `G = 1/R` for extended analysis.
-   The ideal series circuit model, clearly marked as simulation theory.

Include a worked example using clearly labelled sample values. Do not
label sample values as measured readings.

Observation tables:

-   Physical distance table: distance, voltage, current, resistance.
-   Virtual intensity table: intensity, voltage, current, resistance.
-   Dark resistance measurement.
-   Optional extended I--V sweep dataset.

### PDF report

The PDF export is part of Graphs & Formula Lab. It should include:

-   Project/experiment title.
-   Student details fields (name, registration number, class/section,
    date) if the user enters them.
-   Aim.
-   Apparatus.
-   Principle.
-   Circuit diagram.
-   Formulae and units.
-   Physical experiment procedure summary.
-   Physical observation table.
-   Dark resistance and calculation.
-   Virtual experiment procedure summary.
-   Virtual observation table.
-   Both mandatory graphs.
-   Extended graphs where data exists, clearly marked as simulated
    analysis.
-   Sample calculation.
-   Result and conclusion.
-   Data provenance labels: physical/user-entered vs simulated vs
    derived.
-   A note that simulated readings are not actual laboratory
    measurements.

Do not create empty-looking or misleading report sections. If a dataset
is missing, state that it was not recorded or omit that dataset with a
clear note.

## 9. Real Lab Experience tab

-   Display the two core videos and the third theory video when
    available.
-   Use clean video cards/sections with title, description and optional
    transcript.
-   Use ordinary video players.
-   No scroll-controlled video effects.
-   Make video fallback states clear if an asset has not yet been
    supplied.

## 10. Physics Concepts tab

Include text and supporting visuals for:

1.  What an LDR is.
2.  Photoconductivity.
3.  Light absorption in photosensitive semiconductor material.
4.  Electron excitation and electron-hole pairs.
5.  Mobile charge carriers.
6.  Why increased carrier concentration increases conductivity and
    reduces resistance.
7.  Dark resistance.
8.  Applications of LDRs.

Keep explanations technically accurate and appropriate for a first-year
undergraduate physics lab. Distinguish simplified conceptual
illustrations from exact microscopic device structure.

## 11. Architecture and shared contracts

Preferred baseline (unless the repository already has a working
equivalent; inspect before changing):

-   React + Vite.
-   JavaScript or TypeScript consistently; do not mix without reason.
-   Tailwind CSS or an existing consistent styling system.
-   Recharts for charts.
-   A small shared state solution (Zustand is acceptable) or React
    context if project size does not justify another dependency.
-   jsPDF or an equivalent maintained PDF-generation approach.
-   Lucide icons or another consistent icon set.

Do not add libraries merely for fashion. Check the existing
`package.json` before installing anything.

Suggested structure:

``` text
src/
  app/
  components/
  pages/
    ExperimentLab/
    GraphsFormulaLab/
    RealLabExperience/
    PhysicsConcepts/
  engine/
    ldrCalculations.js
    ldrResponseModel.js
  store/
    experimentStore.js
  reports/
    generatePdfReport.js
  styles/
  utils/
public/
  assets/
    images/
    videos/
```

### Single source of truth

-   One physics engine.
-   One shared experiment data model/store.
-   One theme system.
-   One set of reusable UI components and design tokens.
-   One shared observation data structure.

Suggested reading record shape:

``` js
{
  id: "stable-unique-id",
  source: "simulation", // or "physical"
  experimentMode: "distance", // or "intensity"
  distanceCm: 15,
  intensityPercent: 60,
  voltageLdrV: 2.4,
  currentMa: 1.8,
  resistanceKOhm: 1.333,
  timestamp: "ISO-8601 timestamp"
}
```

Use null for inapplicable fields rather than fabricated values. Adapt
the shape if needed, but document any changes and keep all modules
consistent.

### Suggested engine API

The exact API can be refined by the team, but agree on it before
parallel work:

``` js
calculateResistance(voltageLdrV, currentMa)
calculateSeriesCircuit(supplyVoltageV, fixedResistanceOhm, ldrResistanceOhm)
getLdrResistanceAtIntensity(intensityPercent, modelParameters)
getLdrResistanceAtDistance(distanceCm, modelParameters)
generateIntensitySweep(modelParameters)
generateDistanceSweep(modelParameters)
generateIvSweep(intensityPercent, supplyVoltageRange, modelParameters)
```

Document argument units and return units. Do not return ambiguous
values.

## 12. Team division

Seven people:

1.  **Website foundation / integrator:** app shell, navigation, theme,
    design system, GitHub, integration and deployment.
2.  **Experiment Lab developer:** main simulation UI, controls,
    instruments, circuit visualization, record/reset.
3.  **Graphs developer:** six graphs, chart interactions, data selection
    and observation display.
4.  **Physical experiment documentation:** apparatus, procedure,
    manual-aligned content, observation table structure and report
    content review.
5.  **Visual asset creator:** six Google Flow image assets and
    consistent visual direction.
6.  **Video creator:** three videos, accurate labels/captions, editing
    and exports.
7.  **Physics engine and PDF developer:** calculations, model functions,
    validation, shared data contracts, PDF report generation.

The project owner coordinates decisions and final integration. The
person responsible for the physics engine must publish the function API
and data shape early so other developers can work against stable
contracts.

## 13. Git and integration rules

-   One shared Git repository.
-   Each contributor works on a separate feature branch.
-   Do not work directly on `main` except for agreed integration/urgent
    fixes.
-   Use pull requests for merges.
-   Keep commits focused and descriptive.
-   Do not overwrite another contributor's files without inspecting
    their changes.
-   Resolve conflicts deliberately; do not blindly accept one side.
-   Before merging, run the relevant build/checks.
-   After integration, test all four tabs and shared state flows.
-   Never commit secrets, API keys, personal credentials, or unnecessary
    generated files.

Suggested branch names: - `feature/app-shell-theme` -
`feature/experiment-lab` - `feature/graphs` -
`feature/physics-content` - `feature/physics-engine-report` -
`assets/flow-images` - `assets/lab-videos`

## 14. Checkpoint-based persistence and agent handover

This is mandatory. Do not rely on a model predicting its exact final
token or session boundary.

Maintain two root-level files:

-   `PROJECT_STATE.md`: durable, continuously updated project truth.
-   `HANDOFF.md`: current transfer note when an agent is handing work to
    another agent.

### Checkpoint cadence

Update the project state after: - Completing a feature or meaningful
subtask. - Changing architecture, dependencies, interfaces or data
structures. - Fixing a significant bug. - Integrating another
contributor's work. - Before ending a work session.

### When approaching a context, token, execution or session limit

1.  Stop starting new features.
2.  Save all completed work.
3.  Inspect changed files for incomplete writes or syntax damage.
4.  Run relevant checks where possible.
5.  Update `PROJECT_STATE.md`.
6.  Create/update `HANDOFF.md`.
7.  Record exact branch and commit state.
8.  List incomplete tasks and the safest next action.
9.  Do not claim unverified work is complete.

### Required `HANDOFF.md` contents

-   Date/time and agent/tool identity if known.
-   Current branch and latest commit.
-   Overall project status.
-   Completed work.
-   Files created and modified, with exact paths.
-   Architecture and key decisions.
-   Dependencies added/changed.
-   Function signatures, component props, data contracts and units.
-   Incomplete work and partial implementations.
-   Known bugs, warnings and risks.
-   Tests/builds run and their actual results.
-   Tests not run.
-   Assets added and assets still missing.
-   Exact ordered next steps for the incoming agent.
-   Files that must not be overwritten.
-   Integration notes and possible merge conflicts.

### Incoming-agent protocol

Before editing:

1.  Read `CODEX.md`.
2.  Read `PROJECT_CONTEXT.md`.
3.  Read `IMPLEMENTATION_PLAN.md`.
4.  Read `PROJECT_STATE.md` and `HANDOFF.md` if present.
5.  Inspect the repository, Git status, branch and recent commits.
6.  Verify that files described as complete actually exist and are
    coherent.
7.  Continue from the documented state. Do not restart or rewrite
    completed work without a clear reason.

### Safe file-writing rule

When practical, write substantial changes to a temporary file, validate
the output, then replace the target file. Avoid leaving partially
written files. If interrupted, inspect the file before continuing. Do
not claim the environment guarantees an operation cannot be interrupted;
instead use checkpoints and verification to minimise loss.

## 15. Quality gates before declaring completion

### Scientific

-   Circuit topology matches the manual.
-   Voltmeter is across the LDR.
-   Ammeter is in series.
-   `R = V_LDR / I` is implemented with correct unit conversion.
-   Dark resistance is supported.
-   Physical and virtual procedures are distinct.
-   Two mandatory graphs use correct axes.
-   Four extended graphs are labelled as extended analysis.
-   No sample data is misrepresented as measured data.
-   Instrument limits are checked.

### Functional

-   All four tabs work.
-   Theme switch works across all tabs.
-   Controls update the simulation.
-   Record/reset works.
-   Graphs update from shared data.
-   PDF exports successfully.
-   Videos play and have fallback states.
-   Layout works on common desktop and mobile widths.

### Visual

-   Main Experiment Lab receives the highest visual polish.
-   Light and dark themes are both intentionally designed.
-   Text contrast and readability are adequate.
-   Motion is purposeful and not distracting.
-   No broken assets, overflow, clipping or inconsistent components.

### Integration

-   Production build succeeds.
-   No critical console errors.
-   Shared state and data contracts are consistent.
-   PDF, graphs and Experiment Lab use the same underlying records.
-   Project state and handover documentation are current.

## 16. Communication and honesty

-   Ask only when a missing decision blocks safe progress.
-   State assumptions explicitly.
-   Never invent physical measurements, citations, test results or
    completed work.
-   Report limitations and unresolved issues.
-   Prefer a working, verifiable implementation over an impressive but
    fragile claim.
