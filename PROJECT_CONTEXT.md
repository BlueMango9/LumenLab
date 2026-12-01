# PROJECT_CONTEXT.md

## Product definition, scientific background, requirements and shared context

This document gives every human contributor and AI coding agent the same
understanding of the project. It is the project's product and scientific
context reference.

------------------------------------------------------------------------

# 1. Project identity

**Working title:** LDR Virtual Laboratory\
**Course:** SRMIST Physics\
**Course code:** 26PYB1001J\
**Experiment:** Experiment 5, "AI generated virtual lab simulation of
resistance distance plot of LDR and Experimental verification"\
**Product type:** Interactive educational physics laboratory website.

## Project goal

Build an interactive website that simulates the LDR experiment, presents
its electrical behaviour, supports data recording and analysis, compares
the physical apparatus with the virtual experiment, and explains the
underlying physics.

The website should feel like a premium scientific instrument interface,
not a generic college project template.

The primary goals are:

1.  A visually exceptional and highly usable Experiment Lab.
2.  Scientifically consistent live simulation.
3.  Six useful graph views, with the two manual-required graphs clearly
    prioritised.
4.  Formula exploration and automatic calculations.
5.  A complete downloadable experiment report.
6.  Clear visual/video explanations of the real apparatus and physics.
7.  A stable, maintainable codebase that can be built by a seven-person
    team using shared GitHub workflows and AI coding tools.

# 2. Product structure

The final website has four tabs.

## Tab 1: Experiment Lab

This is the landing tab and the main demonstration showpiece.

It must include: - Experiment mode selector. - Distance experiment
mode. - Light-intensity experiment mode. - Light intensity slider from
0% to 100%. - Source-to-LDR distance control in cm. - LDR/light-source
visualisation. - Accurate circuit diagram. - Live voltmeter and
ammeter. - Calculated resistance. - Dark resistance measurement. -
Record reading and reset controls. - Experiment history. - Short
contextual feedback explaining the change. - Global theme switch.

The UI must be premium, professional, visually memorable and carefully
composed. It should have polished motion and responsive feedback without
compromising readability or scientific accuracy.

## Tab 2: Graphs & Formula Lab

This tab contains: - Formula Explorer. - Worked calculations. - Six
graph views. - Physical observation table. - Virtual observation
table. - Dark resistance calculation. - Extended I--V dataset. - PDF
report generation.

There is no separate Reports tab.

## Tab 3: Real Lab Experience

This tab contains: - Video 1: Inside a Physical LDR. - Video 2: Physical
Circuit vs Virtual Lab. - Video 3: Photoconductivity Explained.

Use standard video players. Do not implement scroll-controlled video
storytelling, scroll-scrubbing or complex video synchronization. The
videos should simply play reliably with labels and descriptions.

## Tab 4: Physics Concepts

This tab explains: - LDR fundamentals. - Photoconductivity. - Light
absorption. - Carrier excitation. - Electron-hole pair generation. -
Mobile charge carriers. - Why resistance decreases under illumination. -
Dark resistance. - Applications of LDRs.

Use text, images, diagrams and the theory video.

# 3. In-app AI decision

**There is no AI feature inside the website.**

Do not build: - AI chat. - AI tutor. - AI-generated explanations at
runtime. - AI graph interpretation. - AI report writing. - AI viva
assistant.

The project may be built with AI coding agents, but that is a
development workflow, not a product feature. The website must work
without calling an AI API.

# 4. Scientific source and manual requirements

The source basis is the supplied SRMIST Physics Instructional Manual,
Course Code 26PYB1001J, Experiment 5, printed pages 35--39 (PDF pages
37--40).

## 4.1 Aim

The manual's aim is to measure the photoconductive nature and dark
resistance of the given LDR and plot its characteristics. It also
describes measuring resistance at different light intensities through
virtual lab simulation.

The manual has a wording inconsistency: one phrase in the aim refers to
a photodiode. However, the apparatus, circuit, procedure and tables
clearly describe an LDR. This project is an LDR experiment and must
consistently implement an LDR.

## 4.2 Apparatus required

-   LDR.
-   1 kΩ resistor.
-   Ammeter, 0--10 mA.
-   Voltmeter, 0--10 V.
-   Light source.
-   Regulated power supply.

## 4.3 Principle

The manual explains that the resistance of certain photosensitive
semiconductor materials decreases when exposed to infrared and visible
radiation. Photoconductivity results from carrier excitation due to
light absorption. Increased mobile charge carriers increase
conductivity.

For the concepts section, explain this in accessible first-year
undergraduate language: - Light carries energy in photons. - Absorbed
photons can excite charge carriers in the photosensitive material. -
More mobile charge carriers are available for conduction. - Conductivity
increases. - Resistance decreases.

A conceptual energy-band animation or diagram can illustrate excitation
from the valence band to the conduction band. Do not imply that every
LDR material has identical microscopic structure or response.

## 4.4 Formula

The manual specifies Ohm's law:

\[ V = IR \]

and:

\[ R = `\frac{V}{I}`{=tex} \]

For the LDR:

\[ R\_{LDR} = `\frac{V_{LDR}}{I}`{=tex} \]

Where: - `R_LDR` is the LDR resistance. - `V_LDR` is the voltage across
the LDR. - `I` is the current through the series circuit.

Unit conversion: - Current in mA must be converted to A when calculating
resistance in Ω. - Conveniently, `V / mA` gives kΩ numerically.

## 4.5 Circuit topology

The manual's Fig. 5.1 shows: - Regulated DC source. - 1 kΩ fixed
resistor in series. - Ammeter in series. - LDR in series. - Voltmeter
connected across the LDR.

This is critical. The voltmeter reading is the LDR voltage. The ammeter
measures the series current.

The website's circuit diagram must reflect these exact connections. Do
not put the voltmeter in series or connect it across the 1 kΩ resistor.

## 4.6 Physical experiment procedure

1.  Make the connections as shown in Fig. 5.1.
2.  Switch on the light source and illuminate the LDR.
3.  Record voltmeter and ammeter readings.
4.  Repeat at different distances between source and LDR.
5.  Plot resistance against distance.
6.  Cover/close the LDR, record voltage and current, and calculate dark
    resistance using Ohm's law.

Physical observation table fields: - Serial number. - Distance (cm). -
Voltmeter reading (V). - Ammeter reading (mA). - Resistance (kΩ).

The manual's result text refers to a 15 cm distance and uses the phrase
"least intensity." Do not turn this ambiguous wording into a universal
physical claim. Preserve the 15 cm reference if reproducing the manual's
result field, and allow the instructor/project owner to confirm its
intended interpretation.

## 4.7 Virtual simulation procedure

1.  Select the light source.
2.  Fix the distance between the light source and LDR.
3.  Select light intensity at 10% and measure resistance.
4.  Repeat at 20%, 30%, and so on up to 100%.
5.  Plot intensity of light on the X-axis and resistance on the Y-axis.
6.  Record resistance at 0% intensity as dark resistance.

Virtual observation table fields: - Serial number. - Intensity of light
source (%). - Voltage (V). - Current (mA). - Resistance (kΩ).

## 4.8 Mandatory graphs from the manual

1.  Resistance vs Distance.
2.  Resistance vs Light Intensity.

The website adds four further analytical views as extended simulation analysis. These are useful extensions, not requirements stated in the manual. Further research-backed investigations may be added when they improve learning and can be modelled honestly.

# 5. Six-graph specification

  --------------------------------------------------------------------------------
  ID             Name              X axis         Y axis         Status
  -------------- ----------------- -------------- -------------- -----------------
  G1             Resistance vs     Distance (cm)  Resistance     Manual-required
                 Distance                         (kΩ)           

  G2             Resistance vs     Intensity (%)  Resistance     Manual-required
                 Light Intensity                  (kΩ)           

  G3             LDR Voltage vs    Intensity (%)  LDR voltage    Extended
                 Light Intensity                  (V)            

  G4             Circuit Current   Intensity (%)  Current (mA)   Extended
                 vs Light                                        
                 Intensity                                       

  G5             Conductance vs    Intensity (%)  Conductance    Extended
                 Light Intensity                  (mS)           

  G6             I--V              LDR voltage    Circuit        Extended
                 Characteristics   (V)            current (mA)   
                 at Different                                    
                 Intensities                                     
  --------------------------------------------------------------------------------

## Graph notes

-   G1 and G2 are mandatory and must be clearly identified as such.
-   G3 and G4 use the same virtual intensity observation records as G2.
-   G5 derives conductance from resistance using `G = 1/R`.
-   G6 requires a new simulation mode that sweeps supply voltage for
    selected light intensities.
-   G3--G6 must be labelled "Extended Simulation Analysis."
-   The graph lab must never imply that all six graphs are prescribed by
    the manual.
-   Graphs must use shared data, not manually copied arrays of sample
    points.

# 6. Simulation model and scientific honesty

The manual specifies the experiment procedure and Ohm's law but does not
provide: - A calibrated intensity-to-resistance curve. - A calibrated
distance-to-resistance equation. - A specific LDR part number or
datasheet. - A specified regulated supply voltage. - A lux
calibration. - A fitted power law or inverse-square model.

Therefore, the website must not claim that its default slider model is
experimentally calibrated.

## 6.1 Ideal series circuit

For a series circuit with supply voltage `Vs`, fixed resistor `Rs`, and
LDR resistance `RLDR`:

\[ I = `\frac{V_s}{R_s + R_{LDR}}`{=tex} \]

\[ V\_{LDR} = I R\_{LDR} \]

Use `Rs = 1000 Ω` as the default fixed resistor.

This is an ideal model. Label it as simulated. The actual experiment
readings should be calculated using measured LDR voltage and measured
series current.

## 6.2 Response model

Implement a transparent and configurable model: - Intensity response
function. - Distance response function. - Explicit parameters. - A
documented illustrative default profile. - A future route to replace the
profile with measured calibration points.

Do not silently impose inverse-square distance behaviour or a particular
power-law curve as if the manual specified it.

At 0% intensity, use the configured dark resistance. Keep dark
resistance finite and configurable.

## 6.3 Measurement vs simulation

The application must distinguish: - **Physical reading:** entered from a
real laboratory measurement. - **Simulated reading:** generated by the
virtual model. - **Derived value:** calculated from a reading, such as
resistance or conductance.

Never label simulated values as actual experimental observations.

# 7. Main UI design direction

The main Experiment Lab must receive the highest visual investment.

## Visual identity

Target: premium scientific instrument interface.

Dark theme: - Deep navy / charcoal base. - Restrained electric cyan and
blue accents. - High contrast data displays. - Subtle depth and
controlled glow.

Light theme: - White and cool-grey surfaces. - Restrained blue
accents. - Clear dividers and readable text. - Consistent hierarchy with
the dark theme.

## Required visual quality

-   Strong typography and spacing.
-   Carefully composed panels.
-   Large and legible live readings.
-   Smooth transitions.
-   Responsive sliders and controls.
-   Polished focus, hover and active states.
-   A detailed circuit visualization.
-   LDR/light visual response.
-   Subtle current-flow indicators if feasible.
-   A history/reading strip.
-   Consistent icons and component styling.

Do not confuse visual complexity with quality. Avoid excessive glow,
clutter, tiny labels, decorative charts with fake data, and effects that
distract from the experiment.

## Real UI vs generated media

Google Flow can create images and videos, but the following must be
implemented as real functional website components: - Sliders. -
Buttons. - Navigation. - Meters. - Circuit topology. - Labels. -
Graphs. - Data tables. - Theme switch. - PDF download.

Do not use a static generated image to fake an interactive circuit or
instrument.

# 8. Media production requirements

Target: six images and three videos.

## Six image assets

1.  LDR component close-up.
2.  Complete apparatus.
3.  Photoconductivity / photons and charge carriers.
4.  Semiconductor energy bands.
5.  Low, medium and high illumination comparison.
6.  LDR applications.

## Three videos

### Video 1: Inside a Physical LDR

-   Approx. 30--45 seconds.
-   Show the actual component where possible.
-   Explain the photosensitive surface and conductive pattern.
-   Show incoming light and conceptual carrier generation.
-   Explain why resistance decreases.

### Video 2: Physical Circuit vs Virtual Lab

-   Approx. 45--60 seconds.
-   Show the actual physical apparatus if available.
-   Label the supply, 1 kΩ resistor, ammeter, LDR and voltmeter.
-   Explain that the ammeter is in series and the voltmeter is across
    the LDR.
-   Compare the physical setup with the virtual circuit.

### Video 3: Photoconductivity Explained

-   Approx. 45--60 seconds.
-   Show darkness.
-   Introduce photons.
-   Show carrier excitation and electron-hole pair generation.
-   Show increased mobile carrier concentration.
-   Explain increased conductivity and reduced resistance.

## Media rules

-   Use Google Flow for supporting visuals.
-   Prefer real lab footage for actual apparatus claims.
-   Do not present generated apparatus as real lab footage.
-   Avoid generated technical text and labels.
-   Add labels in editing software or as website overlays.
-   Use ordinary video players, not scroll-controlled playback.
-   Keep visual style consistent.
-   Optimise file sizes.
-   Put images in `public/assets/images/` and videos in
    `public/assets/videos/`.

# 9. PDF report contents

The report is generated inside Graphs & Formula Lab.

Include: 1. Experiment title. 2. Student details (if entered). 3. Aim.
4. Apparatus. 5. Principle. 6. Circuit diagram. 7. Formulae and units.
8. Physical experiment procedure. 9. Physical observation table. 10.
Dark resistance calculation. 11. Virtual experiment procedure. 12.
Virtual observation table. 13. Mandatory graphs G1 and G2. 14. Extended
graphs where data exists, labelled as simulated analysis. 15. Sample
calculation. 16. Result and conclusion. 17. Data provenance note
distinguishing physical readings, simulated values and derived values.

Do not create fake observations to fill empty tables. Indicate when data
has not been recorded.

# 10. Physics Concepts content outline

1.  What is an LDR?
2.  What is photoconductivity?
3.  Light absorption in photosensitive semiconductor material.
4.  Photon energy and carrier excitation.
5.  Electron-hole pair generation.
6.  Mobile charge carriers and conductivity.
7.  Why resistance decreases with increasing illumination.
8.  Dark resistance.
9.  LDR applications.

The level should suit a first-year undergraduate physics laboratory. Use
accurate explanations and clear illustrations.

# 11. AI coding-agent collaboration

AI coding tools are development assistants only. There is no runtime AI
feature in the website.

All coding agents must: - Read the three project documents before
changing code. - Act as specialists in scientific simulation and
software integration. - Inspect the existing repository before
editing. - Preserve completed work. - Follow shared function/data
contracts. - Save work regularly. - Maintain project state. - Avoid
unsupported claims and fabricated measurements.

## Checkpoint-based handover

Maintain: - `PROJECT_STATE.md`: durable current project status. -
`HANDOFF.md`: detailed next-agent transfer note.

At meaningful milestones, update the state. When approaching a context,
token, execution or session limit: 1. Stop starting new features. 2.
Save completed work. 3. Inspect changed files. 4. Run relevant checks
where possible. 5. Update project state. 6. Write the handover. 7.
Record branch/commit, completed work, unfinished work, known bugs,
tests, interfaces, dependencies, assets and next steps.

The incoming agent must read the handover, inspect the actual repository
and Git state, verify the described work, and continue incrementally. It
must not restart the project or overwrite completed modules without
reason.

# 12. Team structure

Seven contributors:

1.  Website foundation, navigation, theme, design system, integration
    and deployment.
2.  Experiment Lab UI and interactions.
3.  Six graphs and observation tables.
4.  Physical experiment documentation and academic accuracy review.
5.  Six Google Flow image assets.
6.  Three videos, labels, captions and exports.
7.  Physics engine, model validation, shared calculations and PDF
    generation.

The project owner coordinates requirements, visual quality, shared
contracts, Git integration and final demonstration.

# 13. Definition of success

The project is successful when: - A user can navigate the four tabs. -
The Experiment Lab is visually impressive and fully usable. - Both
experiment modes work. - Voltage, current and resistance are
consistent. - Dark resistance can be measured. - Physical and simulated
data are distinguished. - All six graphs are available and correctly
labelled. - Formula calculations are understandable. - PDF reports
reflect the actual shared dataset. - The physical/virtual videos play
reliably. - Physics concepts are clear and accurate. - Light and dark
themes work. - The application builds and runs without critical
errors. - Another coding agent can continue the project using the
checkpoint and handover files.
