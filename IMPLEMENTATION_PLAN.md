# IMPLEMENTATION_PLAN.md

## LDR Virtual Laboratory: build sequence, ownership, milestones and acceptance criteria

**Project objective:** Deliver a visually striking, scientifically
accurate, four-tab LDR virtual laboratory with an interactive
experiment, six graphs, formula exploration, PDF reporting,
physical/virtual lab videos, and physics concepts.

This plan is intended for the project owner and all seven contributors.
`CODEX.md` defines the rules coding agents must follow.
`PROJECT_CONTEXT.md` defines the complete product and scientific
context.

------------------------------------------------------------------------

# 1. Final scope

## Four tabs

  -----------------------------------------------------------------------
  Tab                     Purpose                 Key outputs
  ----------------------- ----------------------- -----------------------
  Experiment Lab          Main interactive        Live LDR simulation,
                          experiment and visual   controls, meters,
                          centrepiece             circuit, readings

  Graphs & Formula Lab    Analysis and report     Six graphs, formulas,
                          workspace               calculations,
                                                  observation tables, PDF

  Real Lab Experience     Explain the real        Two core videos plus
                          apparatus and compare   optional/target theory
                          it with the virtual lab video

  Physics Concepts        Explain the science     Text, diagrams, images,
                          behind the experiment   explanatory video
  -----------------------------------------------------------------------

Global light/dark theme toggle across the entire application.

## Explicit exclusions

-   No in-app AI assistant/chatbot/tutor.
-   No circuit playground.
-   No separate report tab.
-   No scroll-controlled video effects.
-   No general-purpose circuit editor.

The AI role is limited to development assistance by coding agents, under
the checkpoint and handover rules in `CODEX.md`.

# 2. Final graph specification

Implement six graph views. The first two are required by the supplied SRM manual. The remaining four are extended analyses. The manual is not the exclusive scientific source: research-backed theory and optional investigations may enrich the product.

  -------------------------------------------------------------------------------
  ID             Graph title       X axis         Y axis         Source
  -------------- ----------------- -------------- -------------- ----------------
  G1             Resistance vs     Distance (cm)  Resistance     Physical
                 Distance                         (kΩ)           distance
                                                                 experiment

  G2             Resistance vs     Intensity (%)  Resistance     Virtual
                 Light Intensity                  (kΩ)           intensity
                                                                 experiment

  G3             LDR Voltage vs    Intensity (%)  LDR voltage    Virtual
                 Light Intensity                  (V)            intensity
                                                                 readings

  G4             Circuit Current   Intensity (%)  Current (mA)   Virtual
                 vs Light                                        intensity
                 Intensity                                       readings

  G5             Conductance vs    Intensity (%)  Conductance    Derived from
                 Light Intensity                  (mS)           resistance

  G6             I--V              LDR voltage    Circuit        Additional
                 Characteristics   (V)            current (mA)   simulated
                 at Different                                    supply-voltage
                 Intensities                                     sweep
  -------------------------------------------------------------------------------

## Graph behaviour

-   Use real experiment records or clearly marked simulation records.
-   G1 and G2 must be the primary graphs and visually prominent.
-   G3--G6 must carry an "Extended Simulation Analysis" label.
-   Tooltips show exact values and units.
-   Provide axis labels, legends, gridlines, empty states and responsive
    sizing.
-   Support selecting/hiding curves where applicable.
-   Allow CSV export for observation data; graph image export is a
    useful enhancement if time permits.
-   Do not use fabricated demo points in the final report as if they
    were measurements.
-   G6 requires a supply-voltage sweep at selected illumination levels;
    document the sweep range and step.

## 2A. Broader research and scientific enrichment

The manual is the authority for the assigned experiment's required procedure and deliverables, but it is not the project's only source. The team should research credible external material to enrich the theory and optional simulations.

Recommended research topics (select based on time and evidence):
- Photon energy, semiconductor band structure and photoconductivity.
- Material-dependent spectral sensitivity and LDR construction.
- Nonlinear resistance-versus-illumination response and dynamic range.
- Temperature dependence, response/recovery time and component variation.
- Dark resistance, ambient light, measurement uncertainty and instrument limitations.
- Practical voltage-divider circuits and real LDR applications.

For quantitative claims, use an identified LDR datasheet, peer-reviewed paper, textbook or reputable university source. Record citation details and the claim/parameter supported. If the actual LDR part number is unknown, do not present another component's datasheet values as measurements of the lab component.

Keep every addition labelled as one of: **Manual requirement**, **Research-backed extension**, or **Illustrative model/assumption**. Optional extensions should not delay the core experiment, graphs, shared data model or report. Do not implement a feature merely because it sounds advanced; it must improve learning and remain scientifically defensible.

# 3. Team structure and deliverables

## Member 1: Website foundation and integration lead

**Owns** - Repository setup and app shell. - Four-tab navigation. -
Global design tokens and reusable components. - Light/dark theme. - Git
branching and pull request integration. - Final build, responsive review
and deployment.

**Deliverables** - Running React/Vite project. - Four working navigation
destinations. - Shared header/navigation. - Theme toggle and
persistence. - Shared button, card, input, panel, section-heading and
status components. - Global design tokens. - Repository contribution
instructions. - Integrated production build.

## Member 2: Experiment Lab developer

**Owns** - Main Experiment Lab user interface. - Intensity and distance
controls. - Mode selection. - Circuit visualization. - Live voltmeter,
ammeter and resistance display. - Record reading, dark measurement and
reset. - Connection to Member 7's physics engine.

**Deliverables** - Fully functional Experiment Lab. - Accurate circuit
topology. - Responsive controls and live instruments. - Experiment
history/readings strip. - Clear simulation vs physical-reading
distinction. - No duplicate physics formulas in UI code.

## Member 3: Graphs and observation data

**Owns** - Six graph views. - Graph navigation/selection. - Data
filtering and series toggles. - Observation table presentation. - Chart
export if time permits.

**Deliverables** - G1--G6 implemented. - Graphs connected to shared
store/data. - Correct axes and units. - Extended graphs clearly
labelled. - Empty states and tooltips. - No hardcoded final values.

## Member 4: Physical experiment documentation and academic content

**Owns** - Manual-aligned experiment content and broader research-informed physics content. - Apparatus list. - Procedure and observation table structure. - Aim, principle, result and conclusion text. - Research and citation of credible textbooks, peer-reviewed sources, university material and component datasheets. - PDF content review with Member 7. - Accuracy review of physical-vs-virtual comparison script.

**Deliverables** - Verified experiment text. - Physical procedure. - Virtual procedure. - Apparatus descriptions. - Observation field definitions. - Clear separation of manual requirements, research-backed extensions and illustrative assumptions. - Source register with usable citations. - Expanded first-year-undergraduate physics explanations. - Result/conclusion template. - Review checklist for the final report.

This role is not merely typing text: it owns academic accuracy, researches beyond the manual, checks citations and ensures that extensions enrich rather than distort the assigned experiment.

## Member 5: Google Flow image and visual asset creator

**Owns** - Six image assets. - Consistent art direction. - Asset naming
and export. - Coordination with Members 1, 2 and 6.

**Deliverables** 1. LDR close-up. 2. Complete apparatus visual. 3.
Photoconductivity / charge-carrier visual. 4. Energy-band visual. 5.
Low/medium/high illumination visual. 6. LDR applications visual.

**Asset rules** - No inaccurate generated circuit diagrams. - No
embedded AI-generated labels/text. - Prefer clean compositions and space
for accurate labels. - Use real apparatus photos where the content
claims to show the actual lab. - Export web-ready files and document
dimensions/formats.

## Member 6: Video creator

**Owns** - Three short videos. - Accurate labels, captions and
editing. - Final exports and media testing.

**Deliverables** 1. Inside a Physical LDR: 30--45 seconds. 2. Physical
Circuit vs Virtual Lab: 45--60 seconds. 3. Photoconductivity Explained:
45--60 seconds.

**Video rules** - Use real footage for claims about the physical
apparatus where available. - Generated visuals may explain concepts but
must not be presented as actual footage. - Add labels in an editor or
website overlay, not as generated AI text. - Use normal playback, seek,
pause and fullscreen. - No scroll-controlled video. - Export MP4/H.264
where practical.

## Member 7: Physics engine and PDF report

**Owns** - Shared physics engine. - Configurable, evidence-aware LDR response model. - Input validation and instrument limits. - Dark resistance calculation. - I--V sweep generation. - Shared data contract with Members 2 and 3. - PDF report generation. - Model assumptions and quantitative source documentation.

**Deliverables** - Central calculation module. - Explicit function names, units and return shapes. - Parameterised response model with documented provenance. - Validation and edge-case handling. - G6 sweep data generation. - PDF generator. - Unit tests or documented test cases. - API notes for the other developers. - Clear distinction between measured data, research-derived parameters and illustrative assumptions.

**Why this role matters:** Member 7 is the mathematical source of truth.
If every tab writes its own formulas, the displayed values, graphs and
PDF can disagree. This role prevents that.

# 4. Technical architecture

Preferred baseline: - React + Vite. - JavaScript or TypeScript,
consistently. - Tailwind CSS or one existing consistent styling
system. - Recharts for charts. - Zustand or React Context for shared
experiment state. - jsPDF or an equivalent maintained library for PDF
export. - One consistent icon library.

Inspect the existing repository before adding dependencies or changing
architecture.

## Suggested folder structure

``` text
ldr-virtual-lab/
├── public/
│   └── assets/
│       ├── images/
│       └── videos/
├── src/
│   ├── app/
│   ├── components/
│   ├── pages/
│   │   ├── ExperimentLab/
│   │   ├── GraphsFormulaLab/
│   │   ├── RealLabExperience/
│   │   └── PhysicsConcepts/
│   ├── engine/
│   │   ├── ldrCalculations.js
│   │   └── ldrResponseModel.js
│   ├── store/
│   │   └── experimentStore.js
│   ├── reports/
│   │   └── generatePdfReport.js
│   ├── styles/
│   └── utils/
├── CODEX.md
├── IMPLEMENTATION_PLAN.md
├── PROJECT_CONTEXT.md
├── PROJECT_STATE.md
└── HANDOFF.md
```

# 5. Shared contracts to agree before parallel implementation

Do not start independent module coding until the shared contracts are
agreed.

## Experiment reading record

Suggested shape:

``` js
{
  id: "stable-unique-id",
  source: "simulation", // "physical" or "simulation"
  experimentMode: "intensity", // "distance" or "intensity"
  distanceCm: 15,
  intensityPercent: 60,
  voltageLdrV: 2.4,
  currentMa: 1.8,
  resistanceKOhm: 1.333,
  timestamp: "ISO-8601 timestamp"
}
```

Use `null` for fields that do not apply. Do not create fake values to
fill every field.

## Suggested engine API

``` js
calculateResistance(voltageLdrV, currentMa)
calculateSeriesCircuit(supplyVoltageV, fixedResistanceOhm, ldrResistanceOhm)
getLdrResistanceAtIntensity(intensityPercent, modelParameters)
getLdrResistanceAtDistance(distanceCm, modelParameters)
generateIntensitySweep(modelParameters)
generateDistanceSweep(modelParameters)
generateIvSweep(intensityPercent, supplyVoltageRange, modelParameters)
```

Member 7 must document: - Input units. - Output units. - Validation
rules. - Whether each function returns physical calculations or
model-generated simulation values. - Error behaviour. - Model parameters
and their defaults.

# 6. Implementation sequence and dependencies

## Phase 0: Project kickoff and contract lock

**Owners:** Project owner + Members 1, 2, 3 and 7.

Tasks: - Create the shared repository. - Add the three project
instruction files. - Agree on framework and package manager. - Agree on
design direction and tokens. - Agree on the reading data shape. - Agree
on physics-engine API. - Agree on asset naming conventions. - Create
branches and ownership boundaries.

**Exit criteria:** Every developer knows their files, interfaces and
dependencies.

## Phase 1: Foundation and design system

**Owners:** Member 1; Member 2 can prototype the Experiment Lab layout
against shared components.

Tasks: - Set up React/Vite. - Build app shell and four-tab navigation. -
Implement theme switching. - Establish typography, spacing, colours,
surfaces and motion. - Create reusable controls and cards. - Add
placeholder content for all tabs.

**Exit criteria:** A consistent four-tab website exists, and theme
switching works on every tab.

## Phase 2: Physics engine and first functional simulation

**Owners:** Members 7 and 2.

Tasks: - Implement Ohm's law calculations. - Implement ideal
series-circuit calculations. - Implement the configurable response
model. - Implement dark resistance. - Validate meter ranges and edge
cases. - Connect Experiment Lab controls and instruments. - Record
readings in shared state.

**Exit criteria:** Changing controls updates all related electrical
readings consistently; recorded rows are stored and can be reviewed.

## Phase 3: Graphs and academic content

**Owners:** Members 3, 4 and 7.

Tasks: - Implement G1--G5 from the shared datasets. - Implement the G6
voltage sweep and I--V curves. - Add observation tables. - Add Formula
Explorer and worked example. - Add physical and virtual procedure
content. - Add result/conclusion content.

**Exit criteria:** All six graph views work and distinguish required
graphs from extended simulation analysis.

## Phase 4: PDF report

**Owners:** Member 7 + Member 4.

Tasks: - Build PDF layout. - Add student information fields. - Include
aim, apparatus, principle, circuit, procedures and formulae. - Include
physical and virtual tables. - Include dark resistance. - Include
mandatory graphs. - Include available extended graphs with simulation
labels. - Include calculations, result, conclusion and provenance note.

**Exit criteria:** PDF downloads and accurately reflects the same
experiment data shown in the application.

## Phase 5: Media production and integration

**Owners:** Members 5 and 6; Member 1 integrates.

Tasks: - Generate six images. - Produce three videos. - Review
scientific labels. - Optimise image/video sizes. - Add assets to the
correct folders. - Integrate into Real Lab Experience and Physics
Concepts. - Use media in Experiment Lab only where it enhances the
functional interface.

**Exit criteria:** All available assets display correctly, videos play
normally, and missing assets have graceful placeholders.

## Phase 6: Final polish, QA and deployment

**Owners:** Member 1 + all module owners.

Tasks: - Test every tab. - Test theme persistence. - Test distance and
intensity modes. - Test dark resistance. - Test graph updates. - Test
PDF generation. - Test video playback. - Test responsive layouts. -
Check console and build errors. - Verify no fabricated data is presented
as physical readings. - Deploy and verify the deployed version.

**Exit criteria:** The project builds, runs, and can be demonstrated
end-to-end without critical defects.

# 7. Git workflow

-   One shared GitHub repository.
-   Each contributor works on their own branch.
-   Use pull requests for integration.
-   Keep commits focused.
-   Do not commit directly to main except by explicit agreement.
-   Pull latest main before beginning a new task.
-   Do not overwrite another person's work without inspection.
-   Run relevant checks before requesting review.
-   The integration lead owns final merges.

Suggested branches:

``` text
feature/app-shell-theme
feature/experiment-lab
feature/graphs
feature/academic-content
feature/physics-engine-report
assets/flow-images
assets/lab-videos
```

# 8. Checkpoint and handover procedure

Checkpoint-based handover is mandatory for all AI coding agents.

Maintain: - `PROJECT_STATE.md`: updated project-wide state. -
`HANDOFF.md`: specific instructions for the next agent.

Update checkpoints after every meaningful feature, interface change,
dependency change, integration, major bug fix, and before ending a
session.

When approaching a context/token/execution/session limit: 1. Stop
starting new features. 2. Save completed changes. 3. Inspect files for
incomplete writes. 4. Run relevant checks where possible. 5. Update
`PROJECT_STATE.md`. 6. Update `HANDOFF.md`. 7. Record branch and commit.
8. List incomplete work and exact next steps. 9. Do not claim unverified
work is complete.

Incoming agent: 1. Read all three project files. 2. Read project state
and handoff. 3. Inspect Git status and actual files. 4. Verify the prior
work. 5. Continue incrementally. 6. Preserve completed features and
interfaces.

A handover is only complete when the notes are saved and the described
files and state have been checked.

# 9. Acceptance checklist

## Main Experiment Lab

-   [ ] Visually distinctive, premium interface.
-   [ ] Light/dark theme.
-   [ ] Intensity and distance controls.
-   [ ] LDR and light-source visual response.
-   [ ] Accurate circuit topology.
-   [ ] Live voltmeter, ammeter and resistance.
-   [ ] Record, reset and dark measurement.
-   [ ] Experiment history.
-   [ ] Clear simulated/physical data labels.

## Graphs & Formula Lab

-   [ ] Formula Explorer.
-   [ ] G1 Resistance vs Distance.
-   [ ] G2 Resistance vs Light Intensity.
-   [ ] G3 Voltage vs Intensity.
-   [ ] G4 Current vs Intensity.
-   [ ] G5 Conductance vs Intensity.
-   [ ] G6 I--V characteristics.
-   [ ] Physical and virtual observation tables.
-   [ ] PDF download.
-   [ ] No misleading sample data.

## Real Lab Experience

-   [ ] Physical LDR video.
-   [ ] Physical-vs-virtual circuit video.
-   [ ] Normal video playback.
-   [ ] Accurate labels and descriptions.
-   [ ] Graceful missing-video state.

## Physics Concepts

-   [ ] LDR and photoconductivity.
-   [ ] Light absorption and carrier excitation.
-   [ ] Electron-hole pairs and mobile carriers.
-   [ ] Conductivity/resistance relationship.
-   [ ] Dark resistance.
-   [ ] Applications.
-   [ ] Supporting images/video.

## Engineering

-   [ ] Shared physics engine.
-   [ ] Shared experiment data.
-   [ ] Correct unit conversions.
-   [ ] Meter range validation.
-   [ ] Responsive design.
-   [ ] Build passes.
-   [ ] No critical console errors.
-   [ ] PDF and charts use shared data.
-   [ ] Project state and handover docs current.
