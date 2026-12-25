import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CATALOG, LED_COLORS, SNAP, uid, getPinWorldPos, wirePathD,
  fmtI, fmtV, fmtP, fmtR, getResistorBands, nearestE24, solveCircuit, buildPreset,
} from './circuitlab/engine.js';

const PRESET_OPTIONS = [
  ['led_basic', 'Preset: LED & Resistor'],
  ['voltage_divider', 'Preset: Voltage Divider'],
  ['transistor_switch', 'Preset: Transistor Switch'],
  ['diode_polarity', 'Preset: Diode Polarity'],
  ['ohms_law', "Preset: Ohm's Law Lab"],
  ['series_bulbs', 'Preset: Series Bulbs'],
  ['parallel_bulbs', 'Preset: Parallel Bulbs'],
  ['empty', 'Blank Canvas'],
  ['mosfet_switch', 'Preset: MOSFET Switch'],
  ['cap_inductor', 'Preset: Cap & Inductor'],
];

const QUIZ_CHOICES = [10, 220, 330, 10000, 1000000];

function ohmsLabel(ohms) {
  return ohms >= 1000000 ? '1 MΩ' : ohms >= 1000 ? `${ohms / 1000} kΩ` : `${ohms} Ω`;
}

const LEAD = (
  <>
    <line x1={-48} y1={0} x2={-22} y2={0} stroke="#0F172A" strokeWidth={2} />
    <line x1={22} y1={0} x2={48} y2={0} stroke="#0F172A" strokeWidth={2} />
  </>
);

function componentSymbolSVG(c, res = null) {
  switch (c.type) {
    case 'battery':
      return (
        <g>
          <line x1={-48} y1={0} x2={-8} y2={0} stroke="#0F172A" strokeWidth={2} />
          <line x1={8} y1={0} x2={48} y2={0} stroke="#0F172A" strokeWidth={2} />
          <line x1={-8} y1={-19} x2={-8} y2={19} stroke="#DC2626" strokeWidth={3.5} />
          <line x1={8} y1={-10} x2={8} y2={10} stroke="#0F172A" strokeWidth={5} />
          <text x={-20} y={-13} fontSize={14} fontWeight={700} fill="#DC2626">+</text>
          <text x={20} y={-13} fontSize={14} fontWeight={700} fill="#475569">−</text>
          <text x={0} y={34} fontSize={11} fontWeight={600} textAnchor="middle" fill="#0F172A">{c.voltage}V</text>
        </g>
      );
    case 'resistor': {
      const bands = getResistorBands(c.resistance);
      return (
        <g>
          {LEAD}
          <rect x={-24} y={-11} width={48} height={22} rx={5} fill="#FDE68A" stroke="#92400E" strokeWidth={1.8} />
          <rect x={-16} y={-10} width={4.5} height={20} fill={bands[0]} />
          <rect x={-7} y={-10} width={4.5} height={20} fill={bands[1]} />
          <rect x={2} y={-10} width={4.5} height={20} fill={bands[2]} />
          <rect x={13} y={-10} width={3.5} height={20} fill={bands[3]} />
          <text x={0} y={28} fontSize={10.5} fontWeight={600} textAnchor="middle" fill="#0F172A">{fmtR(c.resistance)}</text>
        </g>
      );
    }
    case 'led': {
      const info = LED_COLORS[c.color] || LED_COLORS.red;
      const amps = res?.current || 0;
      const brightness = !c.burned && amps > 0.0005 ? Math.min(1, amps / 0.022) : 0;
      const label = c.burned ? 'BURNED' : 'LED';
      return (
        <g>
          {brightness > 0.02 && (
            <circle r={16 + brightness * 16} fill={info.glow} opacity={0.55} filter="url(#glowRed)" />
          )}
          {LEAD}
          <circle r={18} fill={c.burned ? '#475569' : '#CBD5E1'} stroke="#334155" strokeWidth={1.6} />
          <polygon
            points="-10,-11 -10,11 9,0"
            fill={c.burned ? '#334155' : brightness > 0.02 ? info.hex : '#F1F5F9'}
            stroke={info.hex}
            strokeWidth={1.8}
          />
          <line x1={10} y1={-11} x2={10} y2={11} stroke="#0F172A" strokeWidth={2} />
          {c.burned && (
            <g stroke="#EF4444" strokeWidth={2}>
              <line x1={-13} y1={-13} x2={13} y2={13} />
              <line x1={13} y1={-13} x2={-13} y2={13} />
            </g>
          )}
          <text x={-20} y={-15} fontSize={11} fontWeight={700} fill="#DC2626">+</text>
          <text
            x={0} y={32} fontSize={10} fontWeight={700} textAnchor="middle"
            fill={c.burned ? '#DC2626' : '#475569'}
            transform={c.rot === 180 ? 'rotate(180 0 28)' : undefined}
          >
            {label}
          </text>
        </g>
      );
    }
    case 'bulb': {
      const pwr = res?.power ?? 0;
      const b = pwr > 0.01 ? Math.min(1, pwr / 1.0) : 0;
      const bright = b > 0.05;
      return (
        <g>
          {bright && <circle r={18 + b * 18} fill="#FDE047" opacity={0.5} filter="url(#glowAmber)" />}
          {LEAD}
          <circle r={19} fill={bright ? '#FEF3C7' : '#FFFFFF'} stroke={bright ? '#D97706' : '#334155'} strokeWidth={2.2} />
          <path
            d="M -11 0 L -6 0 L -4 -7 L 0 7 L 4 -7 L 6 0 L 11 0"
            fill="none"
            stroke={bright ? '#B45309' : '#64748B'}
            strokeWidth={1.6}
          />
          <text x={0} y={34} fontSize={10.5} fontWeight={600} textAnchor="middle" fill="#0F172A">{fmtR(c.resistance)}</text>
        </g>
      );
    }
    case 'switch': {
      const closed = !!c.closed;
      return (
        <g>
          {LEAD}
          <rect x={-24} y={-22} width={48} height={36} fill="transparent" />
          <circle cx={-18} cy={0} r={4} fill="#fff" stroke="#0F172A" strokeWidth={2} />
          <circle cx={18} cy={0} r={4} fill="#fff" stroke="#0F172A" strokeWidth={2} />
          <line
            x1={-15} y1={-2}
            x2={closed ? 15 : 13} y2={closed ? -2 : -18}
            stroke={closed ? '#0D9488' : '#D97706'}
            strokeWidth={3.2} strokeLinecap="round"
          />
          <text x={0} y={25} fontSize={11} fontWeight={700} textAnchor="middle" fill={closed ? '#0D9488' : '#D97706'}>
            {closed ? 'ON' : 'OFF'}
          </text>
        </g>
      );
    }
    case 'ammeter':
      return (
        <g>
          {LEAD}
          <circle r={22} fill="#fff" stroke="#0D9488" strokeWidth={2.4} />
          <text x={0} y={-3} fontSize={15} fontWeight={800} textAnchor="middle" fill="#0D9488">A</text>
          <text x={0} y={12} fontSize={9} textAnchor="middle" fill="#334155" className="cl-mono">
            {fmtI(res?.current || 0)}
          </text>
        </g>
      );
    case 'voltmeter':
      return (
        <g>
          {LEAD}
          <circle r={22} fill="#fff" stroke="#2563EB" strokeWidth={2.4} />
          <text x={0} y={-3} fontSize={15} fontWeight={800} textAnchor="middle" fill="#2563EB">V</text>
          <text x={0} y={12} fontSize={9} textAnchor="middle" fill="#334155" className="cl-mono">
            {fmtV(Math.abs(res?.vDrop || 0))}
          </text>
        </g>
      );
    case 'diode': {
      const on = Math.abs(res?.current || 0) > 1e-4;
      return (
        <g>
          {LEAD}
          <polygon points="-10,-11 -10,11 10,0" fill={on ? '#0D9488' : '#E2E8F0'} stroke="#0F172A" strokeWidth={1.6} />
          <line x1={11} y1={-11} x2={11} y2={11} stroke="#0F172A" strokeWidth={2} />
          <text x={0} y={28} fontSize={9.5} fontWeight={700} textAnchor="middle" fill={on ? '#0D9488' : '#64748B'}>
            {on ? 'ON' : 'BLOCK'}
          </text>
        </g>
      );
    }
    case 'npn': {
      const on = res?.mode && res.mode !== 'off';
      return (
        <g>
          <line x1={-48} y1={0} x2={-12} y2={0} stroke="#0F172A" strokeWidth={2} />
          <line x1={0} y1={-48} x2={0} y2={-22} stroke="#0F172A" strokeWidth={2} />
          <line x1={0} y1={22} x2={0} y2={48} stroke="#0F172A" strokeWidth={2} />
          <circle r={22} fill={on ? '#CCFBF1' : '#fff'} stroke={on ? '#0D9488' : '#334155'} strokeWidth={2.2} />
          <line x1={-11} y1={-12} x2={-11} y2={12} stroke="#0F172A" strokeWidth={2.4} />
          <line x1={-11} y1={-6} x2={-3} y2={-14} stroke="#0F172A" strokeWidth={1.4} />
          <line x1={-11} y1={6} x2={-3} y2={14} stroke="#0F172A" strokeWidth={1.4} />
          <polygon points="-2,18 -6,11 1,13" fill="#0F172A" stroke="#0F172A" strokeWidth={1} />
          <text x={-30} y={-8} fontSize={10} fontWeight={700} fill="#475569">B</text>
          <text x={11} y={-31} fontSize={10} fontWeight={700} fill="#475569">C</text>
          <text x={11} y={37} fontSize={10} fontWeight={700} fill="#475569">E</text>
          <text x={34} y={4} fontSize={9.5} fontWeight={800} fill={on ? '#0D9488' : '#64748B'}>{on ? 'ON' : 'OFF'}</text>
        </g>
      );
    }
      case 'capacitor':
        return (
          <g>
            {LEAD}
            <path
              d="M -18 0 A 18 18 0 0 1 -18 -18 L 18 -18 A 18 18 0 0 1 18 0 L -18 0"
              fill="#E5E7EB"
              stroke="#0F172A"
              strokeWidth="1.5"
              strokeDasharray="6,3"
            />
            <text x={0} y={28} fontSize={10.5} fontWeight={600} textAnchor="middle" fill="#0F172A">C</text>
          </g>
        );
      case 'inductor':
        return (
          <g>
            {LEAD}
            <path
              d="M -18 0 A 6 6 0 0 1 -12 6 A 6 6 0 0 1 -6 0 A 6 6 0 0 1 0 6 A 6 6 0 0 1 6 0 A 6 6 0 0 1 12 6 A 6 6 0 0 1 18 0"
              fill="none"
              stroke="#0F172A"
              strokeWidth="2.5"
            />
            <text x={0} y={28} fontSize={10.5} fontWeight={600} textAnchor="middle" fill="#0F172A">L</text>
          </g>
        );
      case 'pnp':
        return (
          <g>
            {LEAD}
            <path
              d="M -18 -8 L 0 -8 L 0 8 L 18 8 L 18 4 L 0 4 L 0 -4 L 18 -4 L 18 8"
              fill="#E5E7EB"
              stroke="#0F172A"
              strokeWidth="1.5"
            />
            <path
              d="M 0 -8 L 6 -2 L 12 -8"
              fill="none"
              stroke="#16A34A"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M 0 8 L 6 2 L 12 8"
              fill="none"
              stroke="#EF4444"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <text x={-9} y={16} fontSize={10.5} fontWeight={600} fill="#0F172A">NPN</text>
          </g>
        );
      case 'mosfet':
        return (
          <g>
            {LEAD}
            <path
              d="M -18 -6 L -18 0 L 18 0 L 18 6"
              fill="#E5E7EB"
              stroke="#0F172A"
              strokeWidth="1.5"
            />
            <path
              d="M 0 -8 L 0 8 M -8 4 L 8 4 M -4 -4 L 4 4 M -4 4 L 4 -4"
              fill="none"
              stroke="#E5E7EB"
              strokeWidth="2"
            />
            <text x={0} y={28} fontSize={10.5} fontWeight={600} textAnchor="middle" fill="#0F172A">MOS</text>
          </g>
        );
      case 'buzzer':
        return (
          <g>
            {LEAD}
            <path
              d="M -16 -10 L -16 10 L 16 10 L 16 -10 L -16 -10"
              fill="#E5E7EB"
              stroke="#0F172A"
              strokeWidth="1.5"
            />
            <path
              d="M -12 -2 L -12 2 M -8 -2 L -8 2 M -4 -2 L -4 2 M 0 -2 L 0 2 M 4 -2 L 4 2 M 8 -2 L 8 2 M 12 -2 L 12 2"
              fill="none"
              stroke="#0F172A"
              strokeWidth="1.5"
            />
            <text x={0} y={28} fontSize={10.5} fontWeight={600} textAnchor="middle" fill="#0F172A">B</text>
          </g>
        );
    default:
      return null;
  }
}

function BandsSVG({ ohms }) {
  const bands = getResistorBands(ohms);
  return (
    <svg viewBox="-32 -14 64 28" width="128" height="56" aria-hidden="true">
      <rect x={-30} y={-8} width={60} height={16} rx={4} fill="#FDE68A" stroke="#92400E" strokeWidth={1} />
      <rect x={-15} y={-9} width={4} height={18} fill={bands[0]} />
      <rect x={-7} y={-9} width={4} height={18} fill={bands[1]} />
      <rect x={1} y={-9} width={4} height={18} fill={bands[2]} />
      <rect x={12} y={-9} width={3} height={18} fill={bands[3]} />
    </svg>
  );
}

export default function CircuitBoard() {
  const boot = useMemo(() => buildPreset('led_basic'), []);
  const [components, setComponents] = useState(boot.components);
  const [wires, setWires] = useState(boot.wires);
  const [presetSel, setPresetSel] = useState('led_basic');
  const [selectedId, setSelectedId] = useState(null);
  const [selectedType, setSelectedType] = useState(null);
  const [wiringFrom, setWiringFrom] = useState(null);
  const [mouseWorld, setMouseWorld] = useState(null);
  const [simulating, setSimulating] = useState(true);
  const [flowMode, setFlowMode] = useState('conventional');
  const [showLabels, setShowLabels] = useState(true);
  const [presentMode, setPresentMode] = useState(false);
  const [rightTab, setRightTab] = useState('inspector');
  const [calc, setCalc] = useState({
    ledVs: 9, ledColor: 'red', ledMa: 15,
    divVin: 9, divR1: 1000, divR2: 2000,
    spR1: 220, spR2: 330, ccVal: 330,
  });
  const [challengeRes, setChallengeRes] = useState(null);
  const [view, setView] = useState({ zoom: 1, pan: { x: 0, y: 0 } });
  const [leftOpen, setLeftOpen] = useState(false);
  const [rightOpen, setRightOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  const wrapRef = useRef(null);
  const flowLayerRef = useRef(null);
  const wirePathRefs = useRef(new Map());
  const panningRef = useRef(false);
  const panStartRef = useRef(null);
  const dragMovedRef = useRef(false);

  const viewRef = useRef(view);
  viewRef.current = view;
  const componentsRef = useRef(components);
  componentsRef.current = components;

  const solve = useMemo(
    () => solveCircuit(components, wires, simulating),
    [components, wires, simulating]
  );
  const { results, summary, shortCircuit } = solve;

  function pushToast(msg, tone = 'ok') {
    const id = uid('t');
    setToasts((ts) => [...ts.slice(-3), { id, msg, tone }]);
    setTimeout(() => setToasts((ts) => ts.filter((t) => t.id !== id)), 3400);
  }

  useEffect(() => {
    if (!solve.burnNotices.length) return;
    const burned = new Set(solve.burnNotices.map((n) => n.compId));
    setComponents((cs) => cs.map((c) => (burned.has(c.id) ? { ...c, burned: true } : c)));
    for (const n of solve.burnNotices) {
      pushToast(`LED burned out! ${fmtI(n.current)} — add a higher resistor.`, 'bad');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [solve.burnNotices]);

  function screenToWorld(cx, cy) {
    const rect = wrapRef.current.getBoundingClientRect();
    const v = viewRef.current;
    return { x: (cx - rect.left - v.pan.x) / v.zoom, y: (cy - rect.top - v.pan.y) / v.zoom };
  }

  function centerViewWith(comps) {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!comps.length) {
      setView({ zoom: 1, pan: { x: rect.width / 2, y: rect.height / 2 } });
      return;
    }
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const c of comps) {
      for (const p of CATALOG[c.type].pins) {
        const w = getPinWorldPos(c, p.id);
        minX = Math.min(minX, w.x); maxX = Math.max(maxX, w.x);
        minY = Math.min(minY, w.y); maxY = Math.max(maxY, w.y);
      }
    }
    minX -= 70; maxX += 70; minY -= 70; maxY += 70;
    const bw = maxX - minX, bh = maxY - minY;
    const zoom = Math.min(1.35, Math.max(0.55, Math.min((rect.width - 80) / bw, (rect.height - 80) / bh)));
    setView({ zoom, pan: { x: rect.width / 2 - (zoom * (minX + maxX)) / 2, y: rect.height / 2 - (zoom * (minY + maxY)) / 2 } });
  }

  function loadPreset(name) {
    const built = buildPreset(name);
    setComponents(built.components);
    setWires(built.wires);
    setSelectedId(null);
    setSelectedType(null);
    setWiringFrom(null);
    setChallengeRes(null);
    setPresetSel(name);
    centerViewWith(built.components);
  }

  function addComponent(type, x, y) {
    const meta = CATALOG[type];
    setComponents((cs) => [
      ...cs,
      { id: uid('c'), type, x: SNAP(x), y: SNAP(y), rot: 0, ...JSON.parse(JSON.stringify(meta.defaults)) },
    ]);
  }

  function palettePlace(type) {
    const rect = wrapRef.current.getBoundingClientRect();
    const v = viewRef.current;
    addComponent(
      type,
      (rect.width / 2 - v.pan.x) / v.zoom + (Math.random() - 0.5) * 48,
      (rect.height / 2 - v.pan.y) / v.zoom + (Math.random() - 0.5) * 48
    );
    setLeftOpen(false);
  }

  function addWire(a, b) {
    if (a.compId === b.compId) return;
    setWires((ws) => {
      const dup = ws.some(
        (w) =>
          (w.from.compId === a.compId && w.from.pinId === a.pinId && w.to.compId === b.compId && w.to.pinId === b.pinId) ||
          (w.from.compId === b.compId && w.from.pinId === b.pinId && w.to.compId === a.compId && w.to.pinId === a.pinId)
      );
      if (dup) return ws;
      return [...ws, { id: uid('w'), from: a, to: b }];
    });
  }

  function deleteSelected() {
    if (selectedType === 'comp') {
      setComponents((cs) => cs.filter((c) => c.id !== selectedId));
      setWires((ws) => ws.filter((w) => w.from.compId !== selectedId && w.to.compId !== selectedId));
    } else if (selectedType === 'wire') {
      setWires((ws) => ws.filter((w) => w.id !== selectedId));
    }
    setSelectedId(null);
    setSelectedType(null);
  }

  function rotateSelected() {
    if (selectedType !== 'comp' || !selectedId) return;
    setComponents((cs) => cs.map((c) => (c.id === selectedId ? { ...c, rot: ((c.rot || 0) + 90) % 360 } : c)));
  }

  function updateComp(id, patch) {
    setComponents((cs) => cs.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  }

  function handlePinClick(compId, pinId) {
    if (!wiringFrom) { setWiringFrom({ compId, pinId }); return; }
    if (wiringFrom.compId === compId && wiringFrom.pinId === pinId) { setWiringFrom(null); return; }
    addWire(wiringFrom, { compId, pinId });
    setWiringFrom(null);
  }

  function deleteWire(id) {
    setWires((ws) => ws.filter((w) => w.id !== id));
    if (selectedType === 'wire' && selectedId === id) { setSelectedId(null); setSelectedType(null); }
    pushToast('Wire removed');
  }

  function share() {
    const json = JSON.stringify({ components, wires });
    const fallback = () => {
      try {
        const ta = document.createElement('textarea');
        ta.value = json;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        pushToast('Circuit JSON copied to clipboard!');
      } catch {
        pushToast('Copy unavailable in this browser', 'bad');
      }
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(json).then(
        () => pushToast('Circuit JSON copied to clipboard!'),
        fallback
      );
    } else {
      fallback();
    }
  }

  // ---- canvas pointer handling ----
  function onSvgPointerDown(e) {
    if (e.target.closest?.('.cl-comp-group') || e.target.closest?.('.cl-wire') || e.target.closest?.('.cl-pin')) return;
    setSelectedId(null);
    setSelectedType(null);
    setWiringFrom(null);
    panningRef.current = true;
    panStartRef.current = { cx: e.clientX - viewRef.current.pan.x, cy: e.clientY - viewRef.current.pan.y };
  }

  function onSvgPointerMove(e) {
    setMouseWorld(screenToWorld(e.clientX, e.clientY));
    if (panningRef.current && panStartRef.current) {
      setView((v) => ({ zoom: v.zoom, pan: { x: e.clientX - panStartRef.current.cx, y: e.clientY - panStartRef.current.cy } }));
    }
  }

  function onSvgPointerUp() {
    panningRef.current = false;
    panStartRef.current = null;
  }

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;
    const onWheel = (e) => {
      e.preventDefault();
      setView((v) => {
        const factor = e.deltaY < 0 ? 1.1 : 0.91;
        const z = Math.min(2.2, Math.max(0.45, v.zoom * factor));
        const rect = el.getBoundingClientRect();
        const mx = e.clientX - rect.left, my = e.clientY - rect.top;
        return {
          zoom: z,
          pan: { x: mx - (mx - v.pan.x) * (z / v.zoom), y: my - (my - v.pan.y) * (z / v.zoom) },
        };
      });
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  function startCompDrag(e, c) {
    if (e.button !== 0) return;
    e.stopPropagation();
    const startWorld = screenToWorld(e.clientX, e.clientY);
    const orig = { x: c.x, y: c.y };
    dragMovedRef.current = false;
    const onMove = (ev) => {
      const w = screenToWorld(ev.clientX, ev.clientY);
      if (!dragMovedRef.current && Math.hypot(w.x - startWorld.x, w.y - startWorld.y) < 4 / viewRef.current.zoom) return;
      dragMovedRef.current = true;
      setComponents((cs) =>
        cs.map((k) =>
          k.id === c.id
            ? { ...k, x: SNAP(orig.x + (w.x - startWorld.x)), y: SNAP(orig.y + (w.y - startWorld.y)) }
            : k
        )
      );
    };
    const onUp = (ev) => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      if (!dragMovedRef.current && c.type === 'switch' && !(ev.target?.closest?.('.cl-pin'))) {
        updateComp(c.id, { closed: !c.closed });
      }
      dragMovedRef.current = false;
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  }

  // ---- boot + resize ----
  useEffect(() => {
    const onResize = () => centerViewWith(componentsRef.current);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const t = setTimeout(() => centerViewWith(componentsRef.current), 60);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---- keyboard ----
  const kbRef = useRef({});
  kbRef.current = {
    clearWiring: () => setWiringFrom(null),
    deleteSelected,
    rotateSelected,
    toggleSim: () => setSimulating((s) => !s),
  };

  useEffect(() => {
    const onKey = (e) => {
      const t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'SELECT' || t.tagName === 'TEXTAREA')) return;
      if (e.key === 'Escape') kbRef.current.clearWiring();
      else if (e.key === 'Delete' || e.key === 'Backspace') kbRef.current.deleteSelected();
      else if (e.key === 'r' || e.key === 'R') kbRef.current.rotateSelected();
      else if (e.key === ' ') { e.preventDefault(); kbRef.current.toggleSim(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // ---- flow dot animation ----
  const flowState = useRef({});
  flowState.current = { results, simulating, flowMode, wires };

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let phase = 0;
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      phase += dt;
      const s = flowState.current;
      const layer = flowLayerRef.current;
      if (layer) {
        if (s.simulating && s.flowMode !== 'off') {
          const dotColor = s.flowMode === 'electron' ? '#2563EB' : '#D97706';
          const dirMult = s.flowMode === 'electron' ? -1 : 1;
          let html = '';
          for (const w of s.wires) {
            const curr = s.results.wire[w.id] || 0;
            if (Math.abs(curr) < 0.0004) continue;
            const path = wirePathRefs.current.get(w.id);
            if (!path) continue;
            const len = path.getTotalLength();
            if (len < 16) continue;
            const speed = Math.min(180, 26 + Math.sqrt(Math.abs(curr) * 1000) * 14);
            const spacing = 36;
            const count = Math.max(1, Math.floor(len / spacing));
            const sign = Math.sign(curr) * dirMult;
            for (let k = 0; k < count; k += 1) {
              let dist = (k * spacing + sign * phase * speed) % len;
              if (dist < 0) dist += len;
              const pt = path.getPointAtLength(dist);
              html += `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="3.3" fill="${dotColor}" stroke="#FFF" stroke-width="0.8"/>`;
            }
          }
          layer.innerHTML = html;
        } else if (layer.innerHTML) {
          layer.innerHTML = '';
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  // ---- derived: selected, BOM, calc ----
  const selected = selectedType === 'comp' ? components.find((c) => c.id === selectedId) : null;
  const selRes = selected ? results.comp[selected.id] : null;

  const bomGroups = {};
  for (const c of components) {
    let key = CATALOG[c.type].name;
    if (c.type === 'battery') key = `Battery ${c.voltage}V`;
    else if (c.type === 'resistor') key = `Resistor ${fmtR(c.resistance)}`;
    else if (c.type === 'bulb') key = `Bulb ${fmtR(c.resistance)}`;
    else if (c.type === 'led') key = `LED (${c.color})`;
    bomGroups[key] = (bomGroups[key] || 0) + 1;
  }

  const k = calc;
  const vf = (LED_COLORS[k.ledColor] || LED_COLORS.red).vf;
  const rawR = Math.max(0, (k.ledVs - vf) / (k.ledMa / 1000));
  const stdR = nearestE24(rawR);
  const actualMa = ((k.ledVs - vf) / stdR) * 1000;
  const vOut = k.divVin * (k.divR2 / Math.max(1, k.divR1 + k.divR2));
  const rSeries = k.spR1 + k.spR2;
  const rParallel = (k.spR1 * k.spR2) / Math.max(1, k.spR1 + k.spR2);

  function runLedCalc() {
    loadPreset('led_basic');
    setComponents((cs) =>
      cs.map((c) => {
        if (c.type === 'battery') return { ...c, voltage: k.ledVs };
        if (c.type === 'resistor') return { ...c, resistance: stdR };
        if (c.type === 'led') return { ...c, color: k.ledColor, burned: false };
        return c;
      })
    );
    pushToast(`Loaded ${k.ledVs}V + ${fmtR(stdR)} + ${k.ledColor} LED`);
  }

  function runDividerCalc() {
    loadPreset('voltage_divider');
    setComponents((cs) => {
      const resIdx = cs.map((c, i) => (c.type === 'resistor' ? i : -1)).filter((i) => i >= 0);
      return cs.map((c, i) => {
        if (c.type === 'battery') return { ...c, voltage: k.divVin };
        if (c.type === 'resistor') {
          const n = resIdx.indexOf(i);
          if (n === 0) return { ...c, resistance: k.divR1 };
          if (n === 1) return { ...c, resistance: k.divR2 };
        }
        return c;
      });
    });
    pushToast(`Loaded Divider: Vout = ${vOut.toFixed(2)} V`);
  }

  function runQuiz(ohms) {
    const built = buildPreset('led_basic');
    const comps = built.components.map((c) => {
      if (c.type === 'battery') return { ...c, voltage: 9 };
      if (c.type === 'resistor') return { ...c, resistance: ohms };
      if (c.type === 'led') return { ...c, color: 'red', burned: false };
      return c;
    });
    const silent = solveCircuit(comps, built.wires, false);
    const led = comps.find((c) => c.type === 'led');
    const iMa = Math.abs(silent.results.comp[led.id]?.current ?? 0) * 1000;

    loadPreset('led_basic');
    setComponents((cs) =>
      cs.map((c) => {
        if (c.type === 'resistor') return { ...c, resistance: ohms };
        if (c.type === 'led') return iMa > 45 ? { ...c, burned: true } : { ...c, color: 'red', burned: false };
        return c;
      })
    );

    let badge, tone, msg;
    if (iMa > 45) {
      badge = '✗ Burned Out!';
      tone = 'burn';
      msg = 'Resistance khub kom — 45 mA er beshi current giye LED kete geche!';
    } else if (iMa >= 10 && iMa <= 35) {
      badge = '✓ Safe & Bright (Pass!)';
      tone = 'pass';
      msg = 'Ektu perfect! Safe current (10–35 mA) er moddhe LED bhalo bhabe jolche.';
    } else {
      badge = '△ Too Dim';
      tone = 'dim';
      msg = 'Resistance onek beshi — current khub kom howay LED prai jolche na.';
    }
    setChallengeRes({ ohms, measured: iMa >= 1 ? iMa.toFixed(1) : iMa.toFixed(3), badge, tone, msg });
  }

  const statusClass = shortCircuit ? 'short' : !simulating ? 'paused' : 'live';
  const statusText = shortCircuit ? 'Short Circuit!' : !simulating ? 'Paused' : `Live DC · ${fmtI(summary.totalI)}`;

  function formulaSteps() {
    if (!selected || !selRes) return [];
    const c = selected;
    switch (c.type) {
      case 'resistor':
      case 'bulb':
        return [
          `I = V / R = ${Math.abs(selRes.vDrop || 0).toFixed(2)}V / ${c.resistance}Ω = ${fmtI(selRes.current)}`,
          `P = V × I = ${fmtP(selRes.power)}`,
        ];
      case 'battery':
        return [`P = V × I = ${c.voltage}V × ${fmtI(selRes.current)}`];
      case 'led':
        return [
          `Vf = ${(LED_COLORS[c.color]?.vf ?? 1.8).toFixed(1)}V | Current = ${fmtI(selRes.current)}`,
          'Safe limit: ≤ 25 mA',
        ];
      case 'diode':
        return [
          `Vf ≈ 0.7V | Current = ${fmtI(selRes.current)}`,
          `Status: ${Math.abs(selRes.current) > 1e-4 ? 'Forward (ON)' : 'Reverse (Blocked)'}`,
        ];
      case 'npn':
        return [
          `Mode: ${(selRes.mode || 'off').toUpperCase()}`,
          `Ib = ${fmtI(selRes.ib || 0)} | Ic = ${fmtI(selRes.current)}`,
        ];
      case 'capacitor':
        return [
          `ΔV = ${fmtV(Math.abs(selRes.vDrop || 0))} | I = 0 (DC open)`,
        ];
      case 'inductor':
        return [
          `ΔV = ${fmtV(Math.abs(selRes.vDrop || 0))} | I = V / L × dt, DC: V=0`,
        ];
      case 'pnp':
        return [
          `Mode: ${(selRes.mode || 'off').toUpperCase()}`,
          `Ib = ${fmtI(selRes.ib || 0)} | Ic = ${fmtI(selRes.current)}`,
        ];
      case 'mosfet':
        return [
          `Vgs = ${Math.max(0, (selRes?.vgs || 0)).toFixed(2)}V | Vds = ${Math.max(0, (selRes?.vds || 0)).toFixed(2)}V | ON resistance = 0.05Ω`,
        ];
      case 'buzzer':
        return [
          `P = I² × R = ${fmtP(selRes.power)} | R = ${fmtR(selected.resistance)}Ω`,
        ];
      default:
        return [`ΔV = ${fmtV(Math.abs(selRes.vDrop || 0))} | I = ${fmtI(selRes.current)}`];
    }
  }

  return (
    <div className="cl-app">
      {/* ---------- Toolbar ---------- */}
      <header className="cl-toolbar">
        <button className="cl-ibtn cl-hamburger" onClick={() => { setLeftOpen((v) => !v); setRightOpen(false); }} aria-label="Toggle components">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
        <div className="cl-brandbox">
          <div className="cl-brand-logo">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12h4l2-5 4 10 2-5h6" />
            </svg>
          </div>
          <div className="cl-brand-txt">
            <div className="cl-brand-name">CircuitLab</div>
            <div className="cl-brand-sub">DC Simulator</div>
          </div>
        </div>
        <select className="cl-select" value={presetSel} onChange={(e) => loadPreset(e.target.value)} aria-label="Load preset">
          {PRESET_OPTIONS.map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
        <button className="cl-sim-btn" onClick={() => setSimulating((s) => !s)}>
          {simulating ? (
            <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
              <rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
          {simulating ? 'Pause' : 'Simulate'}
        </button>
        <div className="cl-flow-group">
          <button className={`cl-flow-btn ${flowMode === 'conventional' ? 'active' : ''}`} onClick={() => setFlowMode('conventional')} title="Conventional flow (+ → −)">+ → −</button>
          <button className={`cl-flow-btn ${flowMode === 'electron' ? 'active' : ''}`} onClick={() => setFlowMode('electron')} title="Electron flow">e⁻</button>
          <button className={`cl-flow-btn ${flowMode === 'off' ? 'active' : ''}`} onClick={() => setFlowMode('off')} title="Hide flow dots">Off</button>
        </div>
        <button className={`cl-ghost-btn cl-labelsbtn ${showLabels ? 'active' : ''}`} onClick={() => setShowLabels((v) => !v)}>
          Labels
        </button>
        <button className="cl-ghost-btn" onClick={share}>Share</button>
        <button className="cl-ghost-btn" onClick={() => { setPresentMode((v) => !v); setTimeout(() => centerViewWith(componentsRef.current), 50); }}>
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4" />
          </svg>
          Present
        </button>
        <button className="cl-ghost-btn" onClick={() => { setPresetSel('empty'); loadPreset('empty'); }}>
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12h10l1-12M9 7V4h6v3" />
          </svg>
          Clear
        </button>
        <button className="cl-ibtn cl-righttoggle" onClick={() => { setRightOpen((v) => !v); setLeftOpen(false); }} aria-label="Toggle panel">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <rect x="4" y="4" width="16" height="16" rx="2" /><line x1="15" y1="4" x2="15" y2="20" />
          </svg>
        </button>
      </header>

      <div className="cl-body">
        {/* ---------- Left palette ---------- */}
        <aside className={`cl-panel cl-left ${leftOpen ? 'open' : ''}`} style={presentMode ? { display: 'none' } : undefined}>
          <div className="cl-panel-head">
            <strong>Components</strong>
            <span className="cl-panel-sub">Click or drag</span>
          </div>
          <div className="cl-palette">
            {Object.entries(CATALOG).map(([type, meta]) => (
              <div
                key={type}
                className="cl-pal-item"
                draggable
                onDragStart={(e) => e.dataTransfer.setData('text/plain', type)}
                onClick={() => palettePlace(type)}
              >
                <div className="cl-pal-icon">
                  <svg viewBox="-52 -24 104 48" width="46" height="30">
                    {componentSymbolSVG({ type, ...JSON.parse(JSON.stringify(meta.defaults)) }, null)}
                  </svg>
                </div>
                <div>
                  <div className="cl-pal-name">{meta.name}</div>
                  <div className="cl-pal-short">{meta.short}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="cl-guide">
            <h4>Quick Guide</h4>
            <ol>
              <li>Component click/drag korun.</li>
              <li>Pin circle e click kore wire jorun.</li>
              <li>Switch click kore ON/OFF korun.</li>
              <li>Wire click korle delete hobe.</li>
            </ol>
          </div>
        </aside>

        {/* ---------- Canvas ---------- */}
        <main
          ref={wrapRef}
          className="cl-canvas-wrap"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const type = e.dataTransfer.getData('text/plain');
            if (!CATALOG[type]) return;
            const p = screenToWorld(e.clientX, e.clientY);
            addComponent(type, p.x, p.y);
          }}
        >
          <svg
            className="cl-svg"
            onPointerDown={onSvgPointerDown}
            onPointerMove={onSvgPointerMove}
            onPointerUp={onSvgPointerUp}
          >
            <defs>
              <filter id="glowRed" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur stdDeviation="7" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
              <filter id="glowAmber" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            <g transform={`translate(${view.pan.x} ${view.pan.y}) scale(${view.zoom})`}>
              <g>
                {wires.map((w) => {
                  const cf = components.find((c) => c.id === w.from.compId);
                  const ct = components.find((c) => c.id === w.to.compId);
                  if (!cf || !ct) return null;
                  const p1 = getPinWorldPos(cf, w.from.pinId);
                  const p2 = getPinWorldPos(ct, w.to.pinId);
                  const curr = results.wire[w.id] || 0;
                  const isSel = selectedType === 'wire' && selectedId === w.id;
                  return (
                    <path
                      key={w.id}
                      className="cl-wire"
                      ref={(el) => {
                        if (el) wirePathRefs.current.set(w.id, el);
                        else wirePathRefs.current.delete(w.id);
                      }}
                      d={wirePathD(p1, p2)}
                      fill="none"
                      stroke={isSel ? '#EF4444' : Math.abs(curr) > 1e-4 ? '#0F172A' : '#64748B'}
                      strokeWidth={isSel ? 4 : 2.8}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isSel) deleteWire(w.id);
                        else { setSelectedId(w.id); setSelectedType('wire'); }
                      }}
                    />
                  );
                })}
              </g>
              <g ref={flowLayerRef} style={{ pointerEvents: 'none' }} />
              <g style={{ pointerEvents: 'none' }}>
                {wiringFrom && mouseWorld && (() => {
                  const comp = components.find((c) => c.id === wiringFrom.compId);
                  if (!comp) return null;
                  const p1 = getPinWorldPos(comp, wiringFrom.pinId);
                  return (
                    <path
                      d={wirePathD(p1, { x: SNAP(mouseWorld.x), y: SNAP(mouseWorld.y) })}
                      stroke="#D97706"
                      strokeWidth={2.5}
                      strokeDasharray="5 4"
                      fill="none"
                    />
                  );
                })()}
              </g>
              <g>
                {components.map((c) => {
                  const meta = CATALOG[c.type];
                  const isSel = selectedType === 'comp' && selectedId === c.id;
                  return (
                    <g
                      key={c.id}
                      className={`cl-comp-group ${isSel ? 'selected' : ''}`}
                      transform={`translate(${c.x} ${c.y}) rotate(${c.rot || 0})`}
                      onPointerDown={(e) => startCompDrag(e, c)}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!dragMovedRef.current) {
                          setSelectedId(c.id);
                          setSelectedType('comp');
                        }
                      }}
                    >
                      <rect className="cl-sel-ring" x={-56} y={-34} width={112} height={68} rx={10} fill="none" />
                      {componentSymbolSVG(c, results.comp[c.id] || null)}
                      {meta.pins.map((p) => {
                        const active = wiringFrom?.compId === c.id && wiringFrom?.pinId === p.id;
                        return (
                          <circle
                            key={p.id}
                            className="cl-pin"
                            cx={p.x}
                            cy={p.y}
                            r={active ? 7 : 5.5}
                            fill={wiringFrom ? (active ? '#D97706' : '#fff') : '#fff'}
                            stroke={wiringFrom ? '#D97706' : '#0F172A'}
                            strokeWidth={1.5}
                            onPointerUp={(e) => {
                              e.stopPropagation();
                              if (!dragMovedRef.current) handlePinClick(c.id, p.id);
                            }}
                          />
                        );
                      })}
                    </g>
                  );
                })}
              </g>
              <g style={{ pointerEvents: 'none' }}>
                {showLabels && simulating &&
                  components.map((c) => {
                    const res = results.comp[c.id];
                    if (!res || c.type === 'ammeter' || c.type === 'voltmeter') return null;
                    const text =
                      c.type === 'battery'
                        ? fmtI(res.current)
                        : `${fmtV(Math.abs(res.vDrop || 0))} · ${fmtI(res.current)}`;
                    const w = Math.max(54, text.length * 6.4 + 12);
                    return (
                      <g key={c.id} opacity={0.95}>
                        <rect x={c.x - w / 2} y={c.y - 64} width={w} height={18} rx={9} fill="#fff" stroke="#E2E8F0" />
                        <text x={c.x} y={c.y - 51} textAnchor="middle" fontSize={10.5} fill="#0F172A" className="cl-mono">
                          {text}
                        </text>
                      </g>
                    );
                  })}
              </g>
            </g>
          </svg>

          <div className={`cl-status-pill ${statusClass}`}>
            <span className="cl-status-dot" />
            {statusText}
          </div>

          {wiringFrom && (
            <div className="cl-wire-hint">
              Click another pin to finish wire
              <button onClick={() => setWiringFrom(null)}>Cancel</button>
            </div>
          )}

          <div className="cl-toasts">
            {toasts.map((t) => (
              <div key={t.id} className={`cl-toast ${t.tone}`}>{t.msg}</div>
            ))}
          </div>

          <div className="cl-zoombar">
            <button className="cl-ibtn" onClick={() => setView((v) => ({ ...v, zoom: Math.min(2.2, v.zoom * 1.15) }))}>−</button>
            <span className="cl-zoom-label">{Math.round(view.zoom * 100)}%</span>
            <button className="cl-ibtn" onClick={() => setView((v) => ({ ...v, zoom: Math.max(0.45, v.zoom * 0.87) }))}>+</button>
            <button className="cl-ibtn" onClick={() => centerViewWith(components)} title="Center view">⌖</button>
            <button className="cl-ibtn" onClick={rotateSelected} title="Rotate selected (R)">R</button>
            <button className="cl-ibtn" onClick={deleteSelected} title="Delete selected (Del)">Del</button>
          </div>
        </main>

        {/* ---------- Right panel ---------- */}
        <aside className={`cl-panel cl-right ${rightOpen ? 'open' : ''}`} style={presentMode ? { display: 'none' } : undefined}>
          <div className="cl-rtabs">
            <button className={`cl-rtab ${rightTab === 'inspector' ? 'active' : ''}`} onClick={() => setRightTab('inspector')}>Inspect</button>
            <button className={`cl-rtab ${rightTab === 'calculators' ? 'active' : ''}`} onClick={() => setRightTab('calculators')}>Calculators</button>
            <button className={`cl-rtab ${rightTab === 'quiz' ? 'active' : ''}`} onClick={() => setRightTab('quiz')}>Quiz Lab</button>
            <button className="cl-close-x" onClick={() => setRightOpen(false)} aria-label="Close panel">✕</button>
          </div>

          {rightTab === 'inspector' && (
            <div className="cl-insp">
              {!selected && (
                <>
                  <div className="cl-box cl-ohm">
                    <div className="cl-box-title">Circuit Summary</div>
                    <div className="cl-summary-grid">
                      <div className="cl-summary-cell">
                        <div className="cl-summary-label">Source V</div>
                        <div className="cl-summary-val">{fmtV(summary.sourceV)}</div>
                      </div>
                      <div className="cl-summary-cell">
                        <div className="cl-summary-label">Current</div>
                        <div className="cl-summary-val teal">{fmtI(summary.totalI)}</div>
                      </div>
                      <div className="cl-summary-cell">
                        <div className="cl-summary-label">Power</div>
                        <div className="cl-summary-val amber">{fmtP(summary.totalP)}</div>
                      </div>
                      <div className="cl-summary-cell">
                        <div className="cl-summary-label">Eq R</div>
                        <div className="cl-summary-val">{summary.eqR ? fmtR(summary.eqR) : '∞'}</div>
                      </div>
                    </div>
                  </div>

                  <div className="cl-box">
                    <div className="cl-box-title">Ohm&apos;s Law Live Check</div>
                    <div className="cl-desc">I = V / R</div>
                    {summary.eqR ? (
                      <div className="cl-formula">
                        <span className="cl-mono">
                          = {summary.sourceV.toFixed(1)} V / {summary.eqR.toFixed(1)} Ω = {fmtI(summary.totalI)}
                        </span>
                      </div>
                    ) : (
                      <div className="cl-desc">Circuit open (no current flowing)</div>
                    )}
                  </div>

                  <div className="cl-box">
                    <div className="cl-box-title">Parts List</div>
                    <ul className="cl-bom">
                      {Object.keys(bomGroups).length === 0 && <li className="cl-desc">Empty canvas — add components from the left panel.</li>}
                      {Object.entries(bomGroups).map(([name, n]) => (
                        <li key={name}>{name} <span className="cl-mono">×{n}</span></li>
                      ))}
                    </ul>
                  </div>

                  <div className="cl-hintbox">
                    Kono component er details, slider, ebong step-by-step formula dekhte canvas e shei component e click korun.
                  </div>
                </>
              )}

              {selected && selRes && (
                <>
                  <div className="cl-symbox">
                    <svg viewBox="-56 -28 112 56" width="144" height="64">
                      {componentSymbolSVG(selected, selRes)}
                    </svg>
                    <div>
                      <div className="cl-sym-name">{CATALOG[selected.type].name}</div>
                      <div className="cl-sym-short">{CATALOG[selected.type].short}</div>
                    </div>
                  </div>
                  <div className="cl-desc">{CATALOG[selected.type].desc}</div>

                  {(selected.type === 'battery' || selected.type === 'resistor' || selected.type === 'bulb') && (
                    <div className="cl-box">
                      <div className="cl-ctl-label">
                        {selected.type === 'battery' ? 'Voltage' : 'Resistance'}:{' '}
                        <span className="cl-mono">{selected.type === 'battery' ? `${selected.voltage} V` : fmtR(selected.resistance)}</span>
                      </div>
                      <input
                        className="cl-range"
                        type="range"
                        min={selected.type === 'battery' ? 1.5 : 10}
                        max={selected.type === 'battery' ? 24 : 2000}
                        step={selected.type === 'battery' ? 0.5 : 10}
                        value={selected.type === 'battery' ? selected.voltage : selected.resistance}
                        onChange={(e) =>
                          updateComp(selected.id, selected.type === 'battery' ? { voltage: Number(e.target.value) } : { resistance: Number(e.target.value) })
                        }
                      />
                    </div>
                  )}

                  {selected.type === 'capacitor' && (
                    <div className="cl-box">
                      <div className="cl-ctl-label">Capacitance</div>
                      <div className="cl-mono">{fmtR(selected.capacitance)} μF</div>
                    </div>
                  )}

                  {selected.type === 'inductor' && (
                    <div className="cl-box">
                      <div className="cl-ctl-label">Inductance</div>
                      <div className="cl-mono">{fmtR(selected.inductance)} mH</div>
                    </div>
                  )}

                  {selected.type === 'pnp' && (
                    <div className="cl-box">
                      <div className="cl-ctl-label">Mode</div>
                      <div className="cl-mono">{selRes?.mode || 'off'}</div>
                      <div className="cl-ctl-label">Ib</div>
                      <div className="cl-mono">{fmtI(selRes?.ib || 0)}</div>
                      <div className="cl-ctl-label">Ic</div>
                      <div className="cl-mono">{fmtI(selRes?.current || 0)}</div>
                    </div>
                  )}

                  {selected.type === 'mosfet' && (
                    <div className="cl-box">
                      <div className="cl-ctl-label">Vgs</div>
                      <div className="cl-mono">{Math.max(0, (selRes?.vgs || 0)).toFixed(2)}V</div>
                      <div className="cl-ctl-label">Vds</div>
                      <div className="cl-mono">{Math.max(0, (selRes?.vds || 0)).toFixed(2)}V</div>
                      <div className="cl-ctl-label">Mode</div>
                      <div className="cl-mono">{selRes?.mode || 'OFF'}</div>
                    </div>
                  )}

                  {selected.type === 'buzzer' && (
                    <div className="cl-box">
                      <div className="cl-ctl-label">Resistance</div>
                      <div className="cl-mono">{fmtR(selected.resistance)} Ω</div>
                    </div>
                  )}

                  {selected.type === 'led' && (
                    <div className="cl-box">
                      <div className="cl-ctl-label">LED Color</div>
                      <div className="cl-led-colors">
                        {Object.entries(LED_COLORS).map(([color, meta]) => (
                          <button
                            key={color}
                            className={`cl-led-cbtn ${selected.color === color ? 'active' : ''}`}
                            style={{ background: meta.hex }}
                            title={meta.label}
                            onClick={() => updateComp(selected.id, { color })}
                          />
                        ))}
                      </div>
                      {selected.burned && (
                        <button
                          className="cl-abtn teal"
                          onClick={() => {
                            updateComp(selected.id, { burned: false });
                            pushToast('LED replaced');
                          }}
                        >
                          Replace Burned LED
                        </button>
                      )}
                    </div>
                  )}

                  {selected.type === 'switch' && (
                    <div className="cl-box">
                      <button className="cl-abtn" onClick={() => updateComp(selected.id, { closed: !selected.closed })}>
                        {selected.closed ? 'Switch is ON (Closed) — Click to Open' : 'Switch is OFF (Open) — Click to Close'}
                      </button>
                    </div>
                  )}

                  <div className="cl-valgrid">
                    <div className="cl-valcell">
                      <div className="cl-summary-label">Voltage</div>
                      <div className="cl-summary-val">{fmtV(Math.abs(selRes.vDrop || 0))}</div>
                    </div>
                    <div className="cl-valcell">
                      <div className="cl-summary-label">Current</div>
                      <div className="cl-summary-val teal">{fmtI(selRes.current)}</div>
                    </div>
                    <div className="cl-valcell">
                      <div className="cl-summary-label">Power</div>
                      <div className="cl-summary-val amber">{fmtP(selRes.power)}</div>
                    </div>
                  </div>

                  <div className="cl-box">
                    <div className="cl-box-title">
                      <span className="cl-mono">{CATALOG[selected.type].formula}</span>
                    </div>
                    {formulaSteps().map((line, i) => (
                      <div key={i} className="cl-desc cl-mono">{line}</div>
                    ))}
                  </div>

                  <div className="cl-abtnrow">
                    <button className="cl-abtn" onClick={rotateSelected}>Rotate 90°</button>
                    <button className="cl-abtn danger" onClick={deleteSelected}>Delete</button>
                  </div>
                </>
              )}
            </div>
          )}

          {rightTab === 'calculators' && (
            <div className="cl-insp">
              <div className="cl-calc-section">
                <div className="cl-calc-title">LED Resistor</div>
                <div className="cl-calc-sub">R = (Vs − Vf) / I — nearest E24 standard value</div>
                <div className="cl-fieldgrid">
                  <div className="cl-field">
                    <label>Source Voltage (Vs)</label>
                    <input type="number" min="1.5" max="24" step="0.5" value={k.ledVs} onChange={(e) => setCalc({ ...k, ledVs: Number(e.target.value) || 0 })} />
                  </div>
                  <div className="cl-field">
                    <label>Target Current (mA)</label>
                    <input type="number" min="2" max="25" value={k.ledMa} onChange={(e) => setCalc({ ...k, ledMa: Number(e.target.value) || 0 })} />
                  </div>
                  <div className="cl-field">
                    <label>LED Color</label>
                    <select value={k.ledColor} onChange={(e) => setCalc({ ...k, ledColor: e.target.value })}>
                      {Object.entries(LED_COLORS).map(([color, meta]) => (
                        <option key={color} value={color}>{meta.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="cl-calc-result">
                  <div>Recommended Resistor</div>
                  <div className="big">{fmtR(stdR)}</div>
                  <div className="note">Actual current ≈ {actualMa.toFixed(1)} mA</div>
                  <BandsSVG ohms={stdR} />
                </div>
                <button className="cl-run-btn teal" onClick={runLedCalc}>Run in Simulator →</button>
              </div>

              <div className="cl-calc-section">
                <div className="cl-calc-title">Voltage Divider</div>
                <div className="cl-calc-sub">Vout = Vin × R2 / (R1 + R2)</div>
                <div className="cl-fieldgrid">
                  <div className="cl-field">
                    <label>Input Voltage (Vin)</label>
                    <input type="number" min="1" max="24" step="0.5" value={k.divVin} onChange={(e) => setCalc({ ...k, divVin: Number(e.target.value) || 0 })} />
                  </div>
                  <div className="cl-field">
                    <label>R1 (top)</label>
                    <input type="number" min="10" max="1000000" step="10" value={k.divR1} onChange={(e) => setCalc({ ...k, divR1: Number(e.target.value) || 0 })} />
                  </div>
                  <div className="cl-field">
                    <label>R2 (bottom)</label>
                    <input type="number" min="10" max="1000000" step="10" value={k.divR2} onChange={(e) => setCalc({ ...k, divR2: Number(e.target.value) || 0 })} />
                  </div>
                </div>
                <div className="cl-calc-result">
                  <div>Output Voltage</div>
                  <div className="big">{vOut.toFixed(2)} V</div>
                </div>
                <button className="cl-run-btn blue" onClick={runDividerCalc}>Run Divider in Simulator →</button>
              </div>

              <div className="cl-calc-section">
                <div className="cl-calc-title">Series / Parallel</div>
                <div className="cl-calc-sub">Rs = R1 + R2 &nbsp;·&nbsp; Rp = R1×R2 / (R1+R2)</div>
                <div className="cl-fieldgrid">
                  <div className="cl-field">
                    <label>R1</label>
                    <input type="number" min="1" max="1000000" step="1" value={k.spR1} onChange={(e) => setCalc({ ...k, spR1: Number(e.target.value) || 0 })} />
                  </div>
                  <div className="cl-field">
                    <label>R2</label>
                    <input type="number" min="1" max="1000000" step="1" value={k.spR2} onChange={(e) => setCalc({ ...k, spR2: Number(e.target.value) || 0 })} />
                  </div>
                </div>
                <div className="cl-calc-result">
                  <div>Series Total: <span className="big">{fmtR(rSeries)}</span></div>
                  <div>Parallel Total: <span className="big">{fmtR(rParallel)}</span></div>
                </div>
              </div>

              <div className="cl-calc-section">
                <div className="cl-calc-title">Resistor Color Code</div>
                <div className="cl-calc-sub">4-band (E24) bands for a given value</div>
                <div className="cl-fieldgrid">
                  <div className="cl-field">
                    <label>Resistance (Ω)</label>
                    <input type="number" min="1" max="1000000" step="1" value={k.ccVal} onChange={(e) => setCalc({ ...k, ccVal: Number(e.target.value) || 0 })} />
                  </div>
                </div>
                <div className="cl-calc-result">
                  <div>Nearest E24: <span className="big">{fmtR(nearestE24(k.ccVal))}</span></div>
                  <BandsSVG ohms={k.ccVal} />
                </div>
              </div>
            </div>
          )}

          {rightTab === 'quiz' && (
            <div className="cl-insp cl-quiz">
              <div className="cl-box">
                <div className="cl-box-title">LED Survival Quiz</div>
                <div className="cl-quiz-prompt">
                  A 9V battery is wired to a red LED. Which resistor keeps it safe &amp; bright? (LED burns above 45 mA)
                </div>
                <div className="cl-quiz-choices">
                  {QUIZ_CHOICES.map((ohms) => (
                    <button
                      key={ohms}
                      className={`cl-rbtn ${challengeRes?.ohms === ohms ? 'active' : ''}`}
                      onClick={() => runQuiz(ohms)}
                    >
                      {ohmsLabel(ohms)}
                    </button>
                  ))}
                </div>
              </div>

              {challengeRes && (
                <div className={`cl-box cl-quiz-verdict ${challengeRes.tone}`}>
                  <div className="head">{challengeRes.badge}</div>
                  <div className="cl-desc">{challengeRes.msg}</div>
                  <div className="cl-desc cl-mono">
                    Measured current: {challengeRes.measured} mA (target 10–35 mA)
                  </div>
                </div>
              )}

              <div className="cl-box">
                <div className="cl-box-title">Try These Circuits</div>
                <div className="cl-demo-grid">
                  <button className="cl-demo-btn" onClick={() => { setPresetSel('transistor_switch'); loadPreset('transistor_switch'); }}>Transistor Switch</button>
                  <button className="cl-demo-btn" onClick={() => { setPresetSel('voltage_divider'); loadPreset('voltage_divider'); }}>Voltage Divider</button>
                  <button className="cl-demo-btn" onClick={() => { setPresetSel('diode_polarity'); loadPreset('diode_polarity'); }}>Diode Polarity</button>
                </div>
                <div className="cl-desc">Switch/npn click kore ON/OFF korun, resistor slider badle dekhun koto current berie.</div>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
