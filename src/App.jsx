import { useMemo, useState } from 'react';
import {
  Activity, ArrowDownRight, ArrowRight, Atom, BarChart3, Beaker, BookOpen,
  Check, ChevronRight, CircuitBoard, Download, FileText, Gauge, Info,
  Lightbulb, Moon, Plus, RotateCcw, Sun, Video, X, Zap,
} from 'lucide-react';
import {
  Area, AreaChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer,
  Scatter, ScatterChart, Tooltip, XAxis, YAxis,
} from 'recharts';
import {
  MODEL, calculateResistanceKOhm, calculateSeriesCircuit, resistanceAtDistance,
  resistanceAtIntensity,
} from './ldr-engine.js';

const TABS = [
  { id: 'lab', label: 'Experiment lab', icon: Beaker, index: '01' },
  { id: 'graphs', label: 'Graphs & formula', icon: BarChart3, index: '02' },
  { id: 'experience', label: 'Real lab experience', icon: Video, index: '03' },
  { id: 'concepts', label: 'Physics concepts', icon: Atom, index: '04' },
];
const COLORS = ['#75dcff', '#c7f28b', '#c1b5ff', '#ffbd75', '#f889ad', '#8ee3d2'];
const fmt = (n, digits = 2) => Number(n).toFixed(digits);
const makeId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

function getReading(mode, distance, intensity) {
  const resistanceKOhm = mode === 'distance'
    ? resistanceAtDistance(distance, 100)
    : resistanceAtDistance(distance, intensity);
  const circuit = calculateSeriesCircuit(MODEL.supplyVoltageV, MODEL.seriesResistanceOhm, resistanceKOhm);
  return { resistanceKOhm, ...circuit };
}

function Metric({ label, value, unit, detail, primary = false, icon: Icon }) {
  return <div className={`metric ${primary ? 'metric-primary' : ''}`}>
    <div className="metric-top"><span>{label}</span>{Icon && <Icon size={14} />}</div>
    <div className="metric-value"><strong>{value}</strong><small>{unit}</small></div>
    <p>{detail}</p>
    {primary && <div className="metric-progress"><span style={{ width: `${Math.max(5, Math.min(100, 100 - (Number(value) / MODEL.darkResistanceKOhm) * 100))}%` }} /></div>}
  </div>;
}

function Bench({ intensity, distance }) {
  return <div className="optical-stage">
    <div className="stage-head"><span>OPTICAL BENCH · LIVE MODEL</span><span>01 / 03</span></div>
    <div className="stage-scene" style={{ '--beam-alpha': .12 + intensity / 110, '--beam-width': `${Math.max(37, 96 - distance * 1.1)}%`, '--distance': `${((distance - 5) / 35) * 100}%` }}>
      <div className="scene-grid" />
      <div className="bench-platform"><span>OPTICAL RAIL · 0–40 cm</span></div>
      <div className="lamp-assembly"><div className="lamp-emitter"><span>✦</span></div><div className="lamp-neck" /><div className="lamp-foot" /><small>LIGHT SOURCE</small></div>
      <div className="light-beam"><span /><span /><span /></div>
      <div className="sensor-assembly"><div className="sensor-halo" /><div className="sensor-shell"><div className="sensor-face"><i /><b>⌁</b></div><div className="sensor-side" /></div><div className="sensor-leads"><i /><i /></div><small>LDR SENSOR</small></div>
      <div className="stage-distance"><span className="distance-tick" style={{ left: `${((distance - 5) / 35) * 100}%` }} /><span>{distance} cm</span></div>
      <div className="stage-watermark"><span>ILLUSTRATIVE RESPONSE MODEL</span><i /></div>
    </div>
    <div className="stage-foot"><span><i className="status-light" /> SIMULATION RUNNING</span><span>REFERENCE DISTANCE <b>{MODEL.distanceReferenceCm} cm</b></span></div>
  </div>;
}

function CircuitDiagram() {
  return <div className="circuit-box">
    <div className="micro-head"><span>IDEAL SERIES CIRCUIT</span><span className="micro-cyan"><i className="status-light" /> CURRENT FLOW</span></div>
    <svg className="circuit-svg" viewBox="0 0 560 210" role="img" aria-label="Regulated supply, fixed resistor, ammeter, and LDR in series; voltmeter across the LDR">
      <defs><marker id="flowArrow" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3Z" fill="#75dcff" /></marker></defs>
      <path className="c-wire" d="M75 53H164 M244 53H278 M322 53H420V83 M420 127V162H75V53" />
      <path className="c-wire c-branch" d="M420 83H485V92 M420 127H485V118" />
      <path className="c-flow" d="M96 53H148" markerEnd="url(#flowArrow)" />
      <rect className="c-part" x="164" y="38" width="80" height="30" rx="4" /><text className="c-label" x="204" y="57" textAnchor="middle">1 kΩ</text><text className="c-caption" x="204" y="27" textAnchor="middle">FIXED RESISTOR</text>
      <circle className="c-meter" cx="300" cy="53" r="22" /><text className="c-label" x="300" y="58" textAnchor="middle">A</text><text className="c-caption" x="300" y="23" textAnchor="middle">AMMETER · SERIES</text>
      <rect className="c-ldr" x="390" y="83" width="60" height="44" rx="6" /><path className="c-zig" d="M397 105h8l5-9 8 18 8-18 8 18 7-9h9" /><text className="c-caption" x="420" y="148" textAnchor="middle">LDR</text>
      <circle className="c-voltmeter" cx="485" cy="105" r="21" /><text className="c-label" x="485" y="110" textAnchor="middle">V</text><text className="c-caption" x="515" y="108">ACROSS LDR</text>
      <circle className="c-supply" cx="75" cy="108" r="27" /><text className="c-source" x="75" y="105" textAnchor="middle">+ Vₛ</text><text className="c-source" x="75" y="119" textAnchor="middle">−</text><text className="c-caption" x="75" y="197" textAnchor="middle">REGULATED DC</text>
    </svg>
    <p className="circuit-caption"><Info size={13} /> The voltmeter reads <b>V<sub>LDR</sub></b>; the ammeter measures current through the series circuit.</p>
  </div>;
}

function ReadingTable({ title, label, rows, xLabel, xKey, isPhysical, onAdd, onDelete }) {
  return <section className="surface table-card">
    <div className="section-head"><div><span className="kicker">{label}</span><h3>{title}</h3></div>{isPhysical ? <button className="button button-outline small" onClick={onAdd}><Plus size={14} /> Add measurement</button> : <span className="tag tag-cyan">SIMULATED</span>}</div>
    <p className="table-note">{isPhysical ? 'Enter values from your actual apparatus. Resistance is derived from V_LDR / I.' : 'Model output, not physical readings. Intensity and distance readings are identified in the first column.'}</p>
    <div className="table-scroll"><table><thead><tr><th>#</th><th>{xLabel}</th><th>V_LDR (V)</th><th>Current (mA)</th><th>Resistance (kΩ)</th><th /></tr></thead><tbody>
      {rows.map((row, i) => <tr key={row.id}><td>{String(i + 1).padStart(2, '0')}</td><td>{row.dark ? 'Dark' : row.mode === 'distance' && !isPhysical ? `${fmt(row.distanceCm, 1)} cm` : fmt(row[xKey], 1)}</td><td>{fmt(row.voltageLdrV, 3)}</td><td>{fmt(row.currentMa, 3)}</td><td>{fmt(row.resistanceKOhm, 3)}</td><td><button className="delete-button" aria-label="Delete reading" onClick={() => onDelete(row.id)}><X size={13} /></button></td></tr>)}
    </tbody></table></div>
    {rows.length === 0 && <div className="table-empty"><span>⌁</span>{isPhysical ? 'No physical observations yet. Nothing is pre-filled.' : 'Record a virtual reading in the Experiment Lab to populate the dataset.'}</div>}
  </section>;
}

function GraphCard({ title, kicker, xLabel, yLabel, data, xKey, yKey = 'resistanceKOhm', color = COLORS[0], type = 'line', children }) {
  const Chart = type === 'area' ? AreaChart : type === 'scatter' ? ScatterChart : LineChart;
  return <section className="surface graph-card">
    <div className="graph-card-head"><div><span className="kicker">{kicker}</span><h3>{title}</h3></div><span className="graph-chip">{data?.length ? `${data.length} pts` : 'NO DATA'}</span></div>
    <div className="graph-axis-label">{xLabel} <ArrowRight size={11} /> {yLabel}</div>
    {data?.length ? <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%">
      <Chart data={data} margin={{ top: 10, right: 12, left: -12, bottom: 2 }}>
        <CartesianGrid strokeDasharray="3 5" stroke="var(--grid)" vertical={false} />
        <XAxis type={type === 'scatter' ? 'number' : 'category'} dataKey={xKey} domain={type === 'scatter' ? ['auto', 'auto'] : undefined} tick={{ fill: 'var(--subtle)', fontSize: 9 }} tickLine={false} axisLine={{ stroke: 'var(--grid)' }} />
        <YAxis type="number" dataKey={type === 'scatter' ? yKey : undefined} domain={type === 'scatter' ? ['auto', 'auto'] : undefined} tick={{ fill: 'var(--subtle)', fontSize: 9 }} tickLine={false} axisLine={false} width={40} />
        <Tooltip contentStyle={{ background: 'var(--tip)', border: '1px solid var(--line)', borderRadius: 8, color: 'var(--text)', fontSize: 11 }} labelStyle={{ color: 'var(--cyan)' }} />
        {children || (type === 'area' ? <Area type="monotone" dataKey={yKey} stroke={color} fill="url(#chartWash)" strokeWidth={2.4} dot={{ r: 3, fill: color, stroke: 'var(--panel)', strokeWidth: 2 }} activeDot={{ r: 5 }} /> : <Line type="monotone" dataKey={yKey} stroke={color} strokeWidth={2.3} dot={{ r: 3, fill: color, stroke: 'var(--panel)', strokeWidth: 2 }} activeDot={{ r: 5 }} />)}
      </Chart>
    </ResponsiveContainer></div> : <div className="chart-empty"><BarChart3 size={21} /><span>Record observations to draw this graph.</span></div>}
  </section>;
}

function LabPage({ reading, intensity, setIntensity, distance, setDistance, mode, setMode, records, onRecord, onDark }) {
  const recent = records.slice(-5).reverse();
  return <>
    <div className="page-title-row"><div><div className="eyebrow"><span /> EXPERIMENT 05 · SRMIST PHYSICS</div><h1>See light <i>change resistance.</i></h1><p>Explore the photoconductive response of a light-dependent resistor.</p></div><div className="heading-right"><span className="live-status"><span className="status-light" /> MODEL LIVE</span><span className="readout-version">SIM PROFILE 1.0</span></div></div>
    <div className="lab-layout">
      <section className="surface setup-surface">
        <div className="section-head"><div><span className="kicker">01 / APPARATUS</span><h2>Optical bench</h2></div><span className="tag">3D MODEL VIEW</span></div>
        <Bench intensity={mode === 'distance' ? 100 : intensity} distance={distance} />
        <div className="mode-bar"><span className="mode-label">EXPERIMENT MODE</span><div className="segmented"><button className={mode === 'intensity' ? 'selected' : ''} onClick={() => setMode('intensity')}><Activity size={13} /> Intensity sweep</button><button className={mode === 'distance' ? 'selected' : ''} onClick={() => setMode('distance')}><Gauge size={13} /> Distance sweep</button></div></div>
        <div className="controls-grid">
          <label className={`range-control ${mode === 'distance' ? 'disabled-control' : ''}`}><span>Illumination intensity <b>{mode === 'distance' ? intensity : 100}<small>%</small></b></span><input type="range" min="0" max="100" step="1" value={mode === 'distance' ? intensity : 100} disabled={mode === 'distance'} onChange={e => setIntensity(Number(e.target.value))} /><small className="range-ends"><i>DARK · 0%</i><i>FULL · 100%</i></small></label>
          <label className="range-control"><span>Source distance <b>{distance}<small>cm</small></b></span><input type="range" min="5" max="40" step="1" value={distance} onChange={e => setDistance(Number(e.target.value))} /><small className="range-ends"><i>5 cm</i><i>40 cm</i></small></label>
        </div>
        <div className="setup-actions"><p><Info size={13} /> Response profile is illustrative, not calibrated to a specific LDR.</p><button className="button button-primary" onClick={onRecord}><Plus size={15} /> Record reading</button></div>
      </section>
      <section className="surface instrument-surface">
        <div className="section-head"><div><span className="kicker">02 / ELECTRICAL RESPONSE</span><h2>Live instruments</h2></div><span className="live-status"><span className="status-light" /> STREAMING</span></div>
        <div className="metrics-grid"><Metric primary label="LDR RESISTANCE" value={fmt(reading.resistanceKOhm, 1)} unit="kΩ" detail="Derived · Vₗᴅʀ ÷ I" icon={Activity} /><Metric label="LDR VOLTAGE" value={fmt(reading.voltageLdrV, 2)} unit="V" detail="Voltmeter across LDR" icon={Zap} /><Metric label="SERIES CURRENT" value={fmt(reading.currentMa, 2)} unit="mA" detail="Ammeter in series" icon={Gauge} /></div>
        <CircuitDiagram />
        <div className="dark-row"><div className="dark-emblem"><Moon size={17} /></div><div><b>Dark resistance</b><small>Record the model at 0% illumination</small></div><button className="button button-outline small" onClick={onDark}>Measure dark value <ArrowRight size={13} /></button></div>
      </section>
    </div>
    <div className="under-grid">
      <section className="surface recent-surface"><div className="section-head"><div><span className="kicker">03 / OBSERVATION LOG</span><h3>Recent readings</h3></div><span className="tag">{records.length} TOTAL</span></div>
        {recent.length ? <div className="recent-list">{recent.map((row, i) => <div className="recent-item" key={row.id}><span className="recent-index">{String(records.length - i).padStart(2, '0')}</span><div><small>{row.source === 'physical' ? 'PHYSICAL READING' : row.dark ? 'SIMULATED DARK' : `SIMULATED · ${row.mode.toUpperCase()}`}</small><b>{fmt(row.resistanceKOhm, 2)} <i>kΩ</i></b></div><span className="recent-context">{row.dark ? '0% · covered' : row.mode === 'distance' ? `${row.distanceCm} cm` : `${row.intensityPercent}% intensity`}</span></div>)}</div> : <div className="recent-empty"><span>⌁</span><b>Reading history starts with you.</b><small>Adjust the bench, then record a model value.</small></div>}
      </section>
      <section className="surface model-note"><span className="kicker">MODEL TRANSPARENCY</span><div className="note-orb"><Lightbulb size={17} /></div><h3>{intensity > 70 ? 'More illumination. Lower resistance.' : intensity < 20 ? 'Less illumination. Higher resistance.' : 'Follow the changing light.'}</h3><p>The curve is a configurable teaching profile. The manual does not specify calibrated intensity or distance response for the supplied LDR.</p><span className="note-foot"><span /> ILLUSTRATIVE · NOT CALIBRATED</span></section>
    </div>
    <div className="provenance-strip"><Info size={14} /><p><b>Simulation assumptions</b> — ideal series circuit, 5.0 V supply and 1 kΩ fixed resistor. The virtual curve is illustrative; no lux conversion or manufacturer calibration is implied.</p></div>
  </>;
}

function GraphsPage({ physical, virtual, iv, addPhysical, deletePhysical, deleteVirtual, onIV, onReport }) {
  const distanceData = [...physical.filter(row => row.distanceCm != null).map(row => ({ distance: row.distanceCm, physicalResistance: row.resistanceKOhm, simulatedResistance: null })), ...virtual.filter(row => row.mode === 'distance').map(row => ({ distance: row.distanceCm, physicalResistance: null, simulatedResistance: row.resistanceKOhm }))].sort((a, b) => a.distance - b.distance);
  const intensityData = virtual.filter(row => row.mode === 'intensity').map(row => ({ ...row, conductance: 1 / row.resistanceKOhm })).sort((a, b) => a.intensityPercent - b.intensityPercent);
  const ivData = iv.flatMap(series => series.points);
  return <>
    <div className="page-title-row"><div><div className="eyebrow"><span /> ANALYSIS WORKSPACE · 02</div><h1>Read the <i>response.</i></h1><p>Formulae, observations, and six useful views of the experiment.</p></div><button className="button button-primary" onClick={onReport}><Download size={15} /> Export experiment report</button></div>
    <section className="formula-shelf surface"><div className="formula-intro"><span className="kicker">FORMULA EXPLORER</span><h2>From measurement<br />to resistance.</h2><p>Use voltage across the LDR and measured series current.</p></div><div className="formula-tile"><span>OHM'S LAW</span><b>V = I × R</b><small>Potential difference = current × resistance</small></div><div className="formula-tile featured"><span>LDR RESISTANCE</span><b>R<sub>LDR</sub> = V<sub>LDR</sub> / I</b><small>Conveniently: volts ÷ milliamps = kΩ</small></div><div className="formula-tile"><span>CONDUCTANCE</span><b>G = 1 / R</b><small>1 ÷ kΩ is numerically mS</small></div></section>
    <div className="analysis-head"><div><span className="kicker">DATA VISUALISATION</span><h2>Six views of the experiment</h2></div><div className="legend-key"><span><i className="legend-lime" /> Physical</span><span><i /> Simulated / derived</span></div></div>
    <div className="graph-grid">
      <GraphCard title="Resistance vs Distance" kicker="G1 · MANUAL REQUIRED" xLabel="Distance (cm)" yLabel="Resistance (kΩ)" xKey="distance" data={distanceData}>
        <Legend wrapperStyle={{ fontSize: 9, color: 'var(--subtle)' }} />
        <Line type="monotone" dataKey="physicalResistance" name="Physical (kΩ)" stroke={COLORS[1]} strokeWidth={2.2} connectNulls={false} dot={{ r: 3 }} />
        <Line type="monotone" dataKey="simulatedResistance" name="Simulated (kΩ)" stroke={COLORS[0]} strokeWidth={2.2} connectNulls={false} dot={{ r: 3 }} />
      </GraphCard>
      <GraphCard title="Resistance vs Light Intensity" kicker="G2 · MANUAL REQUIRED" xLabel="Intensity (%)" yLabel="Resistance (kΩ)" xKey="intensityPercent" data={intensityData} color={COLORS[1]} type="area" />
      <GraphCard title="LDR Voltage vs Intensity" kicker="G3 · EXTENDED ANALYSIS" xLabel="Intensity (%)" yLabel="LDR voltage (V)" xKey="intensityPercent" yKey="voltageLdrV" data={intensityData} color={COLORS[2]} />
      <GraphCard title="Circuit Current vs Intensity" kicker="G4 · EXTENDED ANALYSIS" xLabel="Intensity (%)" yLabel="Current (mA)" xKey="intensityPercent" yKey="currentMa" data={intensityData} color={COLORS[3]} />
      <GraphCard title="Conductance vs Intensity" kicker="G5 · EXTENDED · DERIVED" xLabel="Intensity (%)" yLabel="Conductance (mS)" xKey="intensityPercent" yKey="conductance" data={intensityData} color={COLORS[4]} />
      <GraphCard title="I–V at selected intensities" kicker="G6 · EXTENDED · SUPPLY SWEEP" xLabel="LDR voltage (V)" yLabel="Circuit current (mA)" xKey="voltageLdrV" yKey="currentMa" data={ivData} type="scatter">
        {iv.length > 0 && <Legend wrapperStyle={{ fontSize: 9, color: 'var(--subtle)' }} />}
        {iv.map((series, i) => <Scatter key={series.name} name={`${series.name} intensity`} data={series.points} fill={COLORS[i % COLORS.length]} />)}
      </GraphCard>
    </div>
    <div className="data-section-heading"><div><span className="kicker">OBSERVATION TABLES</span><h2>Keep measurement and model output distinct.</h2></div><span className="tag">SHARED DATASET</span></div>
    <div className="tables-grid"><ReadingTable title="Physical observations" label="MANUAL REQUIRED · DISTANCE" rows={physical} xLabel="Distance / type" xKey="distanceCm" isPhysical onAdd={addPhysical} onDelete={deletePhysical} /><ReadingTable title="Virtual observations" label="SIMULATED · INTENSITY & DISTANCE" rows={virtual} xLabel="Intensity / distance" xKey="intensityPercent" onDelete={deleteVirtual} /></div>
    <IVSweep onGenerate={onIV} />
    <div className="provenance-strip"><Info size={14} /><p><b>Graph scope</b> — G1 and G2 are specified by the course manual. G3–G6 are extended simulated analysis. G1 uses physical distance entries and clearly marked simulated distance sweeps.</p></div>
  </>;
}

function IVSweep({ onGenerate }) {
  const [levels, setLevels] = useState('20, 50, 80');
  return <section className="surface iv-sweep"><div><span className="kicker">EXTENDED SIMULATION ANALYSIS</span><h3>I–V characteristic sweep</h3><p>Calculate current and LDR voltage for a 0–10 V supply sweep at selected light levels.</p></div><div className="iv-actions"><label>INTENSITY %<input value={levels} onChange={e => setLevels(e.target.value)} /></label><button className="button button-outline" onClick={() => onGenerate(levels)}><Activity size={14} /> Generate sweep</button></div></section>;
}

function PhysicalDialog({ onClose, onSave }) {
  const [dark, setDark] = useState(false);
  const [distance, setDistance] = useState('15');
  const [voltage, setVoltage] = useState('');
  const [current, setCurrent] = useState('');
  function submit(event) {
    event.preventDefault();
    const v = Number(voltage), i = Number(current), d = Number(distance);
    if (!Number.isFinite(v) || v < 0 || v > 10 || !Number.isFinite(i) || i <= 0 || i > 10 || (!dark && (!Number.isFinite(d) || d < 0))) return;
    onSave({ source: 'physical', mode: dark ? 'dark' : 'distance', dark, distanceCm: dark ? null : d, intensityPercent: null, voltageLdrV: v, currentMa: i, resistanceKOhm: calculateResistanceKOhm(v, i), timestamp: new Date().toISOString(), id: makeId() });
    onClose();
  }
  return <div className="modal-scrim" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}><form className="measurement-modal" onSubmit={submit}>
    <div className="modal-head"><div><span className="kicker">PHYSICAL OBSERVATION</span><h2>Add a lab measurement</h2></div><button type="button" className="icon-button" onClick={onClose} aria-label="Close"><X size={17} /></button></div>
    <p>Enter readings from the actual apparatus. Resistance is calculated from the measured voltage across the LDR and series current.</p>
    <label className="dark-check"><input type="checkbox" checked={dark} onChange={e => setDark(e.target.checked)} /> LDR covered · record dark resistance</label>
    <div className="modal-fields"><label>Distance <small>cm</small><input type="number" min="0" step="any" required={!dark} disabled={dark} value={distance} onChange={e => setDistance(e.target.value)} placeholder="15" /></label><label>Voltmeter across LDR <small>V · max 10</small><input type="number" min="0" max="10" step="any" required value={voltage} onChange={e => setVoltage(e.target.value)} placeholder="2.4" /></label><label>Ammeter current <small>mA · max 10</small><input type="number" min="0.001" max="10" step="any" required value={current} onChange={e => setCurrent(e.target.value)} placeholder="1.8" /></label></div>
    <div className="modal-actions"><button className="button button-outline" type="button" onClick={onClose}>Cancel</button><button className="button button-primary" type="submit"><Check size={14} /> Save physical reading</button></div>
  </form></div>;
}

function ExperiencePage() {
  const videos = [
    ['01 · COMPONENT', 'Inside a physical LDR', 'Explore the photosensitive surface, conductive pattern, and carrier generation.', 'inside-physical-ldr.mp4', 'photo'],
    ['02 · APPARATUS', 'Physical circuit vs virtual lab', 'Compare supply, 1 kΩ resistor, series ammeter, LDR, and voltmeter connection.', 'physical-vs-virtual-circuit.mp4', 'circuit'],
    ['03 · PHYSICS', 'Photoconductivity explained', 'Follow photon absorption, carrier excitation, and the resistance response.', 'photoconductivity-explained.mp4', 'theory'],
  ];
  return <><div className="page-title-row"><div><div className="eyebrow"><span /> THE BENCH, BEYOND THE SCREEN · 03</div><h1>Meet the <i>real experiment.</i></h1><p>Connect the virtual model with the component, physical circuit, and underlying physics.</p></div></div>
    <div className="experience-grid">{videos.map(([eyebrow, title, description, file, kind]) => <article className="surface video-card" key={file}><div className={`video-stage stage-${kind}`}><div className="stage-art">{kind === 'photo' ? <div className="photoresistor-art"><span /></div> : kind === 'circuit' ? <CircuitBoard size={46} /> : <div className="photon-art"><span>hν</span><ArrowDownRight /></div>}<span className="video-placeholder">VIDEO ASSET NOT SUPPLIED</span><span className="video-time">{eyebrow}</span></div><video controls preload="metadata" src={`/assets/videos/${file}`} onError={e => { e.currentTarget.hidden = true; }} onLoadedMetadata={e => { e.currentTarget.hidden = false; }} aria-label={title} hidden /></div><div className="video-copy"><span className="kicker">VIDEO · {eyebrow}</span><h3>{title}</h3><p>{description}</p><small>Place sourced MP4 in <code>public/assets/videos/</code></small></div></article>)}</div>
    <div className="provenance-strip"><Info size={14} /><p><b>Media note</b> — No apparatus photos or videos were supplied. This page does not present generated apparatus as real lab footage. Video slots use standard browser players when assets are added.</p></div>
  </>;
}

function ConceptsPage() {
  const ideas = [
    ['01', 'What is an LDR?', 'A light-dependent resistor is a photosensitive component whose resistance changes with incident light. It is also called a photoresistor.'],
    ['02', 'Light absorption', 'Light carries energy in photons. Absorbed photons can transfer energy to charge carriers in photosensitive semiconductor material.'],
    ['03', 'Mobile carriers', 'Carrier excitation can create mobile electrons and holes. Their greater availability can support increased electrical conduction.'],
    ['04', 'Dark resistance', 'With the surface covered, fewer light-generated carriers are available. Measure voltage and current to derive dark resistance.'],
    ['05', 'Conductivity and resistance', 'For a fixed geometry, greater conductivity corresponds to lower resistance. Specific behavior depends on the material and component.'],
    ['06', 'Applications', 'Photoresistors can be used for light-sensitive controls such as automatic lighting and simple light-level detection.'],
  ];
  return <><div className="page-title-row"><div><div className="eyebrow"><span /> PHYSICS, MADE VISIBLE · 04</div><h1>Photons make <i>carriers move.</i></h1><p>A first-year look at the photoconductive effect inside an LDR.</p></div></div>
    <section className="concept-hero surface"><div className="concept-explainer"><span className="kicker">THE CORE IDEA · PHOTOCONDUCTIVITY</span><h2>Absorb energy.<br /><i>Conduct more easily.</i></h2><p>In a photosensitive semiconductor, absorbed photons can excite charge carriers into mobile states. More mobile carriers increase conductivity, so resistance falls as illumination rises.</p><div className="physics-chain"><span>PHOTON ABSORPTION</span><ArrowRight size={14} /><span>CARRIER EXCITATION</span><ArrowRight size={14} /><span>MORE CONDUCTION</span><ArrowRight size={14} /><span>LOWER RESISTANCE</span></div></div>
      <div className="energy-card"><div className="energy-title"><span>CONCEPTUAL ENERGY BANDS</span><span>SIMPLIFIED</span></div><div className="energy-plot"><label>CONDUCTION BAND</label><div className="band band-upper"><i>−</i><i>−</i><i>−</i></div><div className="photon-arrow"><span>hν</span><b>↑</b></div><div className="band band-lower"><i>−</i><i>○</i><i>−</i></div><label>VALENCE BAND</label></div><small>Concept illustration; actual LDR materials and mechanisms vary.</small></div></section>
    <div className="concept-grid">{ideas.map(([num, title, body], i) => <article className="surface concept-card" key={num}><span className="concept-num">{num}</span><span className="concept-icon">{[<Lightbulb />, <Sun />, <Zap />, <Moon />, <ArrowDownRight />, <CircuitBoard />][i]}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
    <div className="reference-panel surface"><span className="kicker">REFERENCE BASIS</span><p>The assigned apparatus, topology, procedure, and required plots follow the SRMIST Physics Instructional Manual, Course 26PYB1001J, Experiment 5. Theory is supported by the <a href="https://matse1.matse.illinois.edu/sc/c.html" target="_blank" rel="noreferrer">University of Illinois photoconductivity lab</a>, <a href="https://www.ece.rice.edu/~jdw/243_lab/exp1.2.html" target="_blank" rel="noreferrer">Rice University CdS photocell lab</a>, and <a href="https://www.mit.edu/course/6/6.732/www/6.732-pt2.pdf#page=108" target="_blank" rel="noreferrer">MIT OpenCourseWare on photoconductivity</a>. See SCIENTIFIC_SOURCES.md for claim notes.</p></div>
  </>;
}

async function buildReport(physical, virtual, iv) {
  const [{ jsPDF }, { default: autoTable }] = await Promise.all([import('jspdf'), import('jspdf-autotable')]);
  const pdf = new jsPDF({ unit: 'pt', format: 'a4' });
  pdf.setFillColor(6, 16, 28); pdf.rect(0, 0, 595, 82, 'F');
  pdf.setTextColor(114, 219, 255); pdf.setFontSize(9); pdf.text('LUMEN LAB · SRMIST PHYSICS · 26PYB1001J · EXPERIMENT 05', 42, 31);
  pdf.setTextColor(242, 247, 250); pdf.setFontSize(22); pdf.text('LDR resistance characteristics', 42, 59);
  pdf.setTextColor(40, 55, 68); pdf.setFontSize(9); pdf.text('Student: ____________________   Registration: ____________________   Date: __________', 42, 105);
  let y = 135;
  const section = (title, body) => { pdf.setTextColor(25, 60, 80); pdf.setFontSize(13); pdf.text(title, 42, y); y += 17; pdf.setTextColor(55, 68, 78); pdf.setFontSize(9); const lines = pdf.splitTextToSize(body, 510); pdf.text(lines, 42, y); y += lines.length * 12 + 13; };
  section('Aim and principle', 'Study the photoconductive nature and dark resistance of an LDR. Absorbed photons can excite mobile carriers in photosensitive semiconductor material; conductivity increases and resistance may decrease.');
  section('Apparatus and circuit', 'LDR, 1 kΩ fixed resistor, 0–10 mA ammeter in series, 0–10 V voltmeter connected across the LDR, light source, and regulated supply. Ideal simulation: 5.0 V source, 1 kΩ resistor.');
  section('Formulae and procedure', 'V = I R; R_LDR = V_LDR / I. V (volts) ÷ I (milliamps) gives resistance in kΩ. Physical procedure: record voltage/current at different distances, calculate resistance, and measure dark resistance with the LDR covered. Virtual procedure: fix distance, vary intensity from 10% to 100%, record model output, and plot resistance vs intensity.');
  section('Physical observations · G1', 'These are user-entered readings from the actual apparatus. No values are filled in when not recorded.');
  autoTable(pdf, { startY: y, head: [['#', 'Distance (cm)', 'V_LDR (V)', 'I (mA)', 'R (kΩ)']], body: physical.map((r, i) => [i + 1, r.dark ? 'Dark' : r.distanceCm ?? '—', fmt(r.voltageLdrV, 3), fmt(r.currentMa, 3), fmt(r.resistanceKOhm, 3)]), theme: 'grid', styles: { fontSize: 8, cellPadding: 5 }, headStyles: { fillColor: [21, 55, 75] } });
  y = pdf.lastAutoTable.finalY + 18;
  if (y > 700) { pdf.addPage(); y = 50; }
  section('Virtual observations · G2', 'Simulated model values are not physical measurements.');
  autoTable(pdf, { startY: y, head: [['#', 'Intensity (%)', 'V_LDR (V)', 'I (mA)', 'R (kΩ)']], body: virtual.filter(r => r.mode === 'intensity').map((r, i) => [i + 1, r.intensityPercent, fmt(r.voltageLdrV, 3), fmt(r.currentMa, 3), fmt(r.resistanceKOhm, 3)]), theme: 'grid', styles: { fontSize: 8, cellPadding: 5 }, headStyles: { fillColor: [21, 55, 75] } });
  y = pdf.lastAutoTable.finalY + 20;
  if (y > 680) { pdf.addPage(); y = 50; }
  section('Model and provenance', `G1 and G2 are the two manual-required graphs. ${iv.length ? 'An I–V supply sweep was generated as an extended simulation analysis.' : 'No extended I–V sweep was generated.'} The default response profile is illustrative and not calibrated to a specific LDR. The manual does not specify intensity-to-resistance or distance-to-resistance calibration. Sample calculation (illustrative only): 2.4 V ÷ 1.8 mA = 1.33 kΩ.`);
  pdf.save('Lumen-Lab-LDR-Experiment-Report.pdf');
}

export default function App() {
  const [tab, setTab] = useState(() => ['lab', 'graphs', 'experience', 'concepts'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'lab');
  const [theme, setTheme] = useState(() => localStorage.getItem('lumen-theme') || 'dark');
  const [mode, setMode] = useState('intensity');
  const [intensity, setIntensity] = useState(60);
  const [distance, setDistance] = useState(15);
  const [physical, setPhysical] = useState([]);
  const [virtual, setVirtual] = useState([]);
  const [iv, setIv] = useState([]);
  const [dialog, setDialog] = useState(false);
  const reading = useMemo(() => getReading(mode, distance, intensity), [mode, distance, intensity]);

  function navigate(id) { setTab(id); history.replaceState(null, '', `#${id}`); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  function recordReading(dark = false) {
    const recordMode = dark ? 'intensity' : mode;
    const value = dark ? resistanceAtIntensity(0) : getReading(mode, distance, intensity).resistanceKOhm;
    const circuit = calculateSeriesCircuit(MODEL.supplyVoltageV, MODEL.seriesResistanceOhm, value);
    setVirtual(rows => [...rows, { id: makeId(), source: 'simulation', mode: recordMode, dark, intensityPercent: dark ? 0 : mode === 'distance' ? null : intensity, distanceCm: distance, voltageLdrV: circuit.voltageLdrV, currentMa: circuit.currentMa, resistanceKOhm: calculateResistanceKOhm(circuit.voltageLdrV, circuit.currentMa), timestamp: new Date().toISOString() }]);
  }
  function generateIv(input) {
    const levels = [...new Set(input.split(',').map(Number).filter(value => Number.isFinite(value) && value >= 0 && value <= 100))].slice(0, 6);
    setIv(levels.map(intensityPercent => {
      const resistance = resistanceAtIntensity(intensityPercent);
      const points = Array.from({ length: 21 }, (_, index) => {
        const circuit = calculateSeriesCircuit(index * .5, MODEL.seriesResistanceOhm, resistance);
        return { voltageLdrV: circuit.voltageLdrV, currentMa: circuit.currentMa };
      });
      return { name: `${intensityPercent}%`, points };
    }));
  }

  return <div className={`app ${theme === 'light' ? 'light-theme' : ''}`}>
    <aside className="sidebar"><a className="brand" href="#lab" onClick={e => { e.preventDefault(); navigate('lab'); }}><span className="brand-mark"><Atom size={20} /></span><span className="brand-text">LUMEN<span>LAB</span><small>PHYSICS · EXPERIMENT 05</small></span></a>
      <div className="sidebar-label">WORKSPACE</div><nav className="side-nav" aria-label="Main navigation">{TABS.map(({ id, label, icon: Icon, index }) => <button key={id} className={`nav-item ${tab === id ? 'active' : ''}`} onClick={() => navigate(id)} aria-current={tab === id ? 'page' : undefined}><Icon size={16} /><span>{label}</span><kbd>{index}</kbd></button>)}</nav>
      <div className="sidebar-bottom"><div className="model-status"><span className="status-light" /><div><b>SIMULATION MODEL</b><small>Illustrative profile · v1.0</small></div><Info size={14} /></div><div className="side-meta"><span>SRMIST · 26PYB1001J</span><span>EXPERIMENT 05</span></div></div>
    </aside>
    <main className="main-shell"><header className="topbar"><div className="breadcrumbs"><span>VIRTUAL LAB</span><ChevronRight size={12} /><b>{TABS.find(x => x.id === tab)?.label.toUpperCase()}</b></div><div className="top-tools"><span className="session-tag"><i className="status-light" /> LOCAL SESSION</span><button className="icon-button" onClick={() => setTheme(current => { const next = current === 'dark' ? 'light' : 'dark'; localStorage.setItem('lumen-theme', next); return next; })} aria-label="Toggle theme">{theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}</button><span className="avatar">G</span></div></header>
      <div className="page-content">{tab === 'lab' && <LabPage reading={reading} intensity={intensity} setIntensity={setIntensity} distance={distance} setDistance={setDistance} mode={mode} setMode={setMode} records={[...physical, ...virtual]} onRecord={() => recordReading()} onDark={() => recordReading(true)} />}
        {tab === 'graphs' && <GraphsPage physical={physical} virtual={virtual} iv={iv} addPhysical={() => setDialog(true)} deletePhysical={id => setPhysical(rows => rows.filter(r => r.id !== id))} deleteVirtual={id => setVirtual(rows => rows.filter(r => r.id !== id))} onIV={generateIv} onReport={() => buildReport(physical, virtual, iv)} />}
        {tab === 'experience' && <ExperiencePage />}{tab === 'concepts' && <ConceptsPage />}
      </div><footer className="app-footer"><span>LUMEN LAB <i>·</i> SRMIST PHYSICS</span><span>SIMULATED OUTPUT IS ILLUSTRATIVE · PHYSICAL VALUES ARE ENTERED BY THE USER</span></footer>
    </main>
    {dialog && <PhysicalDialog onClose={() => setDialog(false)} onSave={record => setPhysical(rows => [...rows, record])} />}
  </div>;
}
