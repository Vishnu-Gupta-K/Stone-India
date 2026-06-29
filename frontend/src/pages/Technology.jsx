import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';

function useScrollReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('on'); }),
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    const t = setTimeout(() => document.querySelectorAll('.rv,.rv-l,.rv-r,.rv-scale').forEach(el => obs.observe(el)), 50);
    return () => { clearTimeout(t); obs.disconnect(); };
  }, []);
}

const techPillars = [
  {
    icon: 'fas fa-microchip', color: 'blue', title: 'Smart BMS — 16-Layer Predictive Control',
    specs: [
      ['Monitoring Layers', '16 parallel'], ['Thermal Warning Time', '18 seconds'],
      ['Connectivity', '4G + BLE'], ['Balancing', 'Active cell balancing'], ['Update Method', 'OTA firmware'],
    ],
    desc: 'Our proprietary Battery Management System monitors every cell in real-time across 16 independent layers. Predictive thermal diagnostics detect abnormal patterns and issue thermal runaway warnings 18 seconds before they occur.',
    pill: 'Predictive BMS',
  },
  {
    icon: 'fas fa-thermometer-half', color: 'cyan', title: 'Precision Thermal Management',
    specs: [
      ['Method', 'Liquid + PCM composite'], ['Precision', '±1.5°C'],
      ['Ambient Range', '-20°C to 55°C'], ['Cooling Channels', 'Aluminium serpentine'], ['PCM Phase', '40°C transition'],
    ],
    desc: 'A two-stage thermal system combines liquid-cooled aluminium channels with a phase-change material (PCM) layer that absorbs peak heat loads. Cell temperature is maintained within ±1.5°C regardless of ambient conditions.',
    pill: '±1.5°C Precision',
  },
  {
    icon: 'fas fa-shield-alt', color: 'purple', title: 'Multi-Layer Safety Architecture',
    specs: [
      ['Safety Layers', '7 independent'], ['Ingress Protection', 'IP67'],
      ['Mechanical', 'AIS 038 compliant'], ['Transport', 'UN 38.3 certified'], ['Chemical', 'NMC + ceramic separator'],
    ],
    desc: 'Seven independent safety barriers — mechanical, electrical, chemical, thermal, BMS-software, system-level, and user-interface — ensure no single failure can cascade into a safety event.',
    pill: 'IP67 Certified',
  },
  {
    icon: 'fas fa-charging-station', color: 'blue', title: 'Fast-Charge Technology',
    specs: [
      ['C-Rate', '1.5C supported'], ['Time to 80%', '35 minutes'],
      ['Cycle Retention', '>97% at 1,000 FC cycles'], ['Protocol', 'CCS2 / CHAdeMO'], ['Algorithm', 'Adaptive multi-step'],
    ],
    desc: 'Our adaptive multi-step fast-charge algorithm adjusts current in real-time to maximise charge speed without degrading cell health. 80% charge in 35 minutes, with 97%+ capacity retention after 1,000 fast-charge cycles.',
    pill: '35 Min Fast Charge',
  },
];

const roadmap = [
  { year: 'Now',  label: 'NMC Gen 3',                done: true,  desc: '280 Wh/kg, 3,000-cycle commercial platform — in full production.' },
  { year: '2025', label: 'NMC Gen 4',                done: false, desc: '320 Wh/kg target, silicon-anode integration. Pilot production underway.' },
  { year: '2026', label: 'Solid-State Pilot',        done: false, desc: 'SI-SSB solid-state pilot packs delivered to select OEM partners.' },
  { year: '2028', label: 'Solid-State Mass Prod.',   done: false, desc: '450+ Wh/kg at GigaFactory scale. Full commercial launch.' },
  { year: '2030', label: 'Next-Gen Platform',        done: false, desc: 'Post-lithium exploratory research — sodium-ion and lithium-sulphur.' },
];

const colorMap = {
  blue:   { bg: 'var(--blue-dim)',   border: 'var(--border-2)',         text: 'var(--blue-light)'  },
  cyan:   { bg: 'var(--cyan-dim)',   border: 'rgba(6,182,212,.2)',      text: 'var(--cyan-light)'  },
  purple: { bg: 'var(--purple-dim)', border: 'rgba(139,92,246,.2)',     text: 'var(--purple)'      },
};

/* ─── LIVE BMS TELEMETRY DASHBOARD ──────────────────────── */
function CellBar({ temp, voltage, isWarning }) {
  const normalPct = Math.min(100, Math.max(0, ((voltage - 3.0) / (4.2 - 3.0)) * 100));
  return (
    <div className={`bms-cell${isWarning ? ' warning' : ''}`} title={`${voltage.toFixed(3)}V | ${temp.toFixed(1)}°C`}>
      <div className="bms-cell-bar" style={{ height: `${normalPct}%` }} />
      <div className="bms-cell-temp">{temp.toFixed(0)}°</div>
    </div>
  );
}

function BMSTelemetry() {
  const CELLS = 16;
  const [cells, setCells] = useState(() =>
    Array.from({ length: CELLS }, (_, i) => ({
      voltage: 3.65 + (Math.random() - 0.5) * 0.1,
      temp: 27 + (Math.random() - 0.5) * 4,
    }))
  );
  const [pack, setPack] = useState({ soc: 82, soh: 97.4, current: 42, power: 3.07 });
  const [alertActive, setAlertActive] = useState(false);

  useEffect(() => {
    const iv = setInterval(() => {
      setCells(prev => prev.map(c => ({
        voltage: Math.min(4.18, Math.max(3.2, c.voltage + (Math.random() - 0.5) * 0.008)),
        temp:    Math.min(42,   Math.max(22,  c.temp    + (Math.random() - 0.5) * 0.3)),
      })));
      setPack(p => ({
        soc:     Math.min(100, Math.max(0,   p.soc     + (Math.random() - 0.48) * 0.3)),
        soh:     Math.min(100, Math.max(90,  p.soh     + (Math.random() - 0.5)  * 0.02)),
        current: Math.min(80,  Math.max(10,  p.current + (Math.random() - 0.5)  * 2)),
        power:   +(Math.max(0.5, p.current * 72 / 1000 + (Math.random() - 0.5) * 0.2)).toFixed(2),
      }));
    }, 1200);
    return () => clearInterval(iv);
  }, []);

  // Simulate occasional warning
  useEffect(() => {
    const iv = setInterval(() => {
      setAlertActive(true);
      setTimeout(() => setAlertActive(false), 3000);
    }, 18000);
    return () => clearInterval(iv);
  }, []);

  const maxTemp = Math.max(...cells.map(c => c.temp));
  const minV    = Math.min(...cells.map(c => c.voltage));
  const maxV    = Math.max(...cells.map(c => c.voltage));
  const delta   = (maxV - minV) * 1000;

  return (
    <div className="bms-dash rv">
      {/* Header */}
      <div className="bms-header">
        <div className="bms-header-left">
          <div className="live-dot" />
          <span className="bms-title">SI-NMC 72V — Live BMS Telemetry</span>
        </div>
        <div className="bms-header-right">
          {alertActive && (
            <div className="bms-alert"><i className="fas fa-exclamation-triangle" /> Cell imbalance detected — auto-balancing active</div>
          )}
          <span className="bms-status ok"><i className="fas fa-check-circle" /> Normal Operation</span>
        </div>
      </div>

      {/* Pack metrics */}
      <div className="bms-pack-metrics">
        {[
          { label: 'State of Charge',  val: `${pack.soc.toFixed(1)}%`, icon: 'fa-battery-three-quarters', color: '#10B981' },
          { label: 'State of Health',  val: `${pack.soh.toFixed(1)}%`, icon: 'fa-heartbeat',               color: '#b88e4c' },
          { label: 'Pack Current',     val: `${pack.current.toFixed(1)}A`, icon: 'fa-bolt',               color: '#8da2b3' },
          { label: 'Output Power',     val: `${pack.power}kW`,         icon: 'fa-tachometer-alt',          color: '#a78bfa' },
          { label: 'Max Cell Temp',    val: `${maxTemp.toFixed(1)}°C`, icon: 'fa-thermometer-half',        color: maxTemp > 38 ? '#ef4444' : '#10B981' },
          { label: 'Voltage Delta',    val: `${delta.toFixed(0)}mV`,   icon: 'fa-wave-square',             color: delta > 30 ? '#f59e0b' : '#10B981' },
        ].map(m => (
          <div key={m.label} className="bms-pack-metric">
            <i className={`fas ${m.icon} bms-pack-icon`} style={{ color: m.color }} />
            <div className="bms-pack-val" style={{ color: m.color }}>{m.val}</div>
            <div className="bms-pack-lbl">{m.label}</div>
          </div>
        ))}
      </div>

      {/* Cell visualization */}
      <div className="bms-cell-section">
        <div className="bms-cell-header">
          <span className="bms-cell-title">Cell Array — 16s Configuration</span>
          <div className="bms-cell-legend">
            <span className="bms-leg-item low">Low SoC</span>
            <span className="bms-leg-item ok">Nominal</span>
            <span className="bms-leg-item warn">Warning</span>
          </div>
        </div>
        <div className="bms-cells-grid">
          {cells.map((c, i) => (
            <div key={i} className="bms-cell-wrap">
              <CellBar
                temp={c.temp}
                voltage={c.voltage}
                isWarning={c.temp > 38 || c.voltage < 3.3 || c.voltage > 4.1}
              />
              <div className="bms-cell-id">C{String(i + 1).padStart(2, '0')}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bms-footer">
        <span><i className="fas fa-info-circle" /> Data updates every 1.2 seconds · Simulated demonstration</span>
        <span>Firmware v4.2.1-OTA · 4G Connected</span>
      </div>
    </div>
  );
}

/* ─── INTERACTIVE ROADMAP ────────────────────────────────── */
function Roadmap() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div className="roadmap-wrap rv">
      {/* Timeline track */}
      <div className="roadmap-track">
        {roadmap.map((r, i) => (
          <div
            key={i}
            className={`roadmap-node${i <= activeIdx ? ' past' : ''}${i === 0 ? ' current' : ''}`}
            onClick={() => setActiveIdx(i)}
          >
            <div className="roadmap-dot">
              {r.done ? <i className="fas fa-check" /> : <span>{i + 1}</span>}
            </div>
            <div className="roadmap-year">{r.year}</div>
          </div>
        ))}
        <div className="roadmap-line">
          <div className="roadmap-progress" style={{ width: `${(activeIdx / (roadmap.length - 1)) * 100}%` }} />
        </div>
      </div>

      {/* Active card */}
      <div className="roadmap-card" key={activeIdx}>
        <div className="roadmap-card-year">{roadmap[activeIdx].year}</div>
        <h3 className="roadmap-card-title">{roadmap[activeIdx].label}</h3>
        <p className="roadmap-card-desc">{roadmap[activeIdx].desc}</p>
        <div className="roadmap-card-nav">
          <button
            className="btn btn-ghost btn-sm"
            disabled={activeIdx === 0}
            onClick={() => setActiveIdx(i => Math.max(0, i - 1))}
          ><i className="fas fa-chevron-left" /> Previous</button>
          <button
            className="btn btn-outline btn-sm"
            disabled={activeIdx === roadmap.length - 1}
            onClick={() => setActiveIdx(i => Math.min(roadmap.length - 1, i + 1))}
          >Next <i className="fas fa-chevron-right" /></button>
        </div>
      </div>
    </div>
  );
}

export default function Technology() {
  useScrollReveal();

  return (
    <div style={{ background: 'var(--bg-0)', paddingTop: '68px', minHeight: '100vh' }}>

      {/* Hero */}
      <section className="page-hero">
        <div className="container rv">
          <div className="section-label"><i className="fas fa-atom" /> Core Technology</div>
          <h1 className="section-title">Engineering <span className="grad-text">Breakthroughs</span><br />That Define the Industry</h1>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>Proprietary innovations in BMS, thermal management, fast-charge and cell chemistry that set Stone India apart.</p>
        </div>
      </section>

      {/* ══ LIVE BMS TELEMETRY ══ */}
      <section className="section">
        <div className="container">
          <div className="text-center rv mb-7">
            <div className="section-label"><i className="fas fa-tachometer-alt" /> Live Telemetry</div>
            <h2 className="section-title">Real-Time <span className="grad-text">BMS Dashboard</span></h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>This is what our SI-Cloud platform shows fleet operators — 24/7 cell-level intelligence.</p>
          </div>
          <BMSTelemetry />
        </div>
      </section>

      {/* Tech Pillars */}
      <section className="section" style={{ background: 'var(--bg-1)', borderTop: '1px solid var(--border-0)' }}>
        <div className="container">
          <div className="text-center rv mb-7">
            <div className="section-label"><i className="fas fa-cogs" /> Technology Pillars</div>
            <h2 className="section-title">Four <span className="grad-text">Core Innovations</span></h2>
          </div>

          {techPillars.map((t, i) => {
            const c = colorMap[t.color] || colorMap.blue;
            const isEven = i % 2 === 0;
            return (
              <div key={i} className="rv" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-8)', alignItems: 'center', marginBottom: 'var(--space-10)' }}>
                {/* Spec Panel */}
                <div style={{ order: isEven ? 1 : 2, background: 'var(--bg-card)', border: `1px solid ${c.border}`, borderRadius: 'var(--r-xl)', padding: 'var(--space-7)', backdropFilter: 'blur(20px)', boxShadow: `0 0 40px ${c.bg}` }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
                    <div style={{ width: '52px', height: '52px', borderRadius: 'var(--r-md)', background: c.bg, border: `1px solid ${c.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: c.text, fontSize: '1.2rem', flexShrink: 0 }}>
                      <i className={t.icon} />
                    </div>
                    <div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: c.text, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '3px' }}>Technical Specification</div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-1)', lineHeight: 1.3 }}>{t.title}</div>
                    </div>
                  </div>
                  {t.specs.map(([k, v]) => (
                    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border-0)', fontSize: '0.85rem' }}>
                      <span style={{ color: 'var(--text-4)' }}>{k}</span>
                      <span style={{ color: 'var(--text-1)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 600 }}>{v}</span>
                    </div>
                  ))}
                  <div style={{ marginTop: 'var(--space-4)' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: c.text, background: c.bg, border: `1px solid ${c.border}`, padding: '5px 12px', borderRadius: 'var(--r-full)' }}>
                      <i className="fas fa-check" /> {t.pill}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <div style={{ order: isEven ? 2 : 1 }}>
                  <h3 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: 'var(--space-4)', lineHeight: 1.2 }}>{t.title}</h3>
                  <p style={{ color: 'var(--text-3)', lineHeight: 1.8, fontSize: '0.95rem', marginBottom: 'var(--space-5)' }}>{t.desc}</p>
                  <Link to="/contact" className="btn btn-outline">
                    <i className="fas fa-file-alt" /> Request Technical Whitepaper
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ══ INTERACTIVE ROADMAP ══ */}
      <section className="section" style={{ background: 'var(--bg-0)', borderTop: '1px solid var(--border-0)' }}>
        <div className="container">
          <div className="text-center rv mb-7">
            <div className="section-label"><i className="fas fa-road" /> R&D Roadmap</div>
            <h2 className="section-title">What's Coming <span className="grad-text">Next</span></h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>Click any milestone to explore our technology roadmap.</p>
          </div>
          <Roadmap />
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm" style={{ background: 'var(--bg-1)', borderTop: '1px solid var(--border-0)' }}>
        <div className="container text-center rv">
          <h2 className="section-title mb-4">Want the Full <span className="grad-text">Technical Documentation?</span></h2>
          <div style={{ display: 'flex', gap: 'var(--space-4)', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-primary btn-lg"><i className="fas fa-download" /> Download Datasheets</Link>
            <Link to="/products" className="btn btn-outline btn-lg"><i className="fas fa-bolt" /> Explore Products</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
