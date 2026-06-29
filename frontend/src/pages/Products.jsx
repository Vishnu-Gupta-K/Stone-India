import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import './Products.css';

function useScrollReveal(deps = []) {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('on'); }),
      { threshold: 0.05, rootMargin: '0px 0px -30px 0px' }
    );
    const t = setTimeout(() => document.querySelectorAll('.rv,.rv-l,.rv-r,.rv-scale').forEach(el => obs.observe(el)), 50);
    return () => { clearTimeout(t); obs.disconnect(); };
  }, deps);
}

const allProducts = [
  {
    id: 'flagship', category: '2W/3W', badge: 'Flagship',
    img: '/images/prod_flagship_new.png',
    name: 'SI-NMC 72V High-Performance Pack',
    tagline: 'The benchmark for Indian passenger EV batteries.',
    specs: [
      ['Voltage', '72V'], ['Capacity', '100 Ah'], ['Energy Density', '280 Wh/kg'],
      ['Cycle Life', '3,000+ cycles'], ['Temp Range', '-20°C to 55°C'], ['Certification', 'AIS 038'],
    ],
    features: ['Integrated 16-layer Predictive BMS', 'Liquid + PCM thermal management', 'IP67 water & dust proof', '4G/BLE cloud connectivity', 'OTA firmware updates', '3-year / 1,00,000 km warranty'],
    cta: 'Request Datasheet',
  },
  {
    id: 'scooter', category: '2W/3W', badge: 'E-Scooter',
    img: '/images/prod_scooter_new.png',
    name: 'SI-LFP 48V E-Scooter Pack',
    tagline: 'Built for India\'s roads. Built to last.',
    specs: [
      ['Voltage', '48V'], ['Capacity', '30 Ah'], ['Chemistry', 'LFP'],
      ['Cycle Life', '2,500+ cycles'], ['Ingress', 'IP67'], ['Weight', '12 kg'],
    ],
    features: ['LFP chemistry — zero thermal runaway', 'Vibration-resistant casing', 'IP67 fully waterproof', 'Smart BMS with self-balancing', 'Fast swap compatible', '2-year warranty'],
    cta: 'Request Datasheet',
  },
  {
    id: 'pro-range', category: '2W/3W', badge: 'Long Range',
    img: '/images/prod_auto_new.png',
    name: 'SI-Pro 60V High-Range Pack',
    tagline: 'Engineered for extended range electric 3-wheelers.',
    specs: [
      ['Voltage', '60V'], ['Capacity', '150 Ah'], ['Chemistry', 'NMC'],
      ['Cycle Life', '3,000+ cycles'], ['Ingress', 'IP67'], ['Fast Charge', '0-80% in 45m'],
    ],
    features: ['High volumetric energy density', 'Advanced thermal throttling', 'IP67 fully waterproof', 'Dual CAN-bus support', 'Fast swap compatible', 'Extended 3-year warranty'],
    cta: 'Request Datasheet',
  },
  {
    id: 'fleet', category: 'Fleet', badge: 'Commercial',
    img: '/images/prod_commercial_new.png',
    name: 'SI-NMC 96V Fleet & Bus Pack',
    tagline: 'Engineered for the hardest duty cycles.',
    specs: [
      ['Voltage', '96V'], ['Capacity', '200 Ah'], ['Cycle Life', '4,000+ cycles'],
      ['Application', 'Bus / Fleet'], ['Monitoring', 'Real-time cloud'], ['Warranty', '2 years'],
    ],
    features: ['Modular capacity expansion', 'Heavy-duty vibration mounts', 'Fleet-wide cloud telemetry dashboard', 'Dedicated depot service engineers', 'Volume discount tiers from 100 units', 'Custom BMS tuning'],
    cta: 'Get Custom Quote',
  },
  {
    id: 'cargo', category: 'Fleet', badge: 'Heavy Duty',
    img: '/images/prod_cargo_new.png',
    name: 'SI-Cargo 48V Heavy-Duty Pack',
    tagline: 'Optimized for last-mile delivery and logistics.',
    specs: [
      ['Voltage', '48V'], ['Capacity', '120 Ah'], ['Cycle Life', '3,500+ cycles'],
      ['Application', 'Logistics'], ['Monitoring', 'Real-time GPS'], ['Warranty', '2 years'],
    ],
    features: ['High impact resistance aluminum casing', 'Active cell balancing', 'Predictive maintenance alerts', 'Swappable design for logistics', 'Wide operating temperature array', 'Fleet management integration'],
    cta: 'Request Datasheet',
  },
  {
    id: 'bess', category: 'Grid/BESS', badge: 'Grid Storage',
    img: '/images/prod_bess_new.png',
    name: 'SI-BESS 500V Grid Storage System',
    tagline: 'Utility-scale storage, deployable anywhere.',
    specs: [
      ['Voltage', '500V DC'], ['Capacity', '1 MWh'], ['Cycle Life', '6,000+ cycles'],
      ['Efficiency', '94.2% RTE'], ['Form Factor', 'Container-ready'], ['Standard', 'IEC 62619'],
    ],
    features: ['Containerised modular format', '20-ft ISO container ready', 'IEC 62619 & UL 9540 compliant', 'SCADA integration support', 'Active BMS with fault isolation', 'Grid-tie inverter compatible'],
    cta: 'Request Datasheet',
  },
  {
    id: 'residential', category: 'Grid/BESS', badge: 'Home Storage',
    img: '/images/prod_home_bess.png',
    name: 'SI-Residential Stack 48V',
    tagline: 'Modular, stackable home energy storage system.',
    specs: [
      ['Voltage', '48V DC'], ['Capacity', '5 kWh / module'], ['Cycle Life', '5,000+ cycles'],
      ['Scalability', 'Up to 30 kWh'], ['Form Factor', 'Wall-mounted/Stackable'], ['Inverter Comp.', 'Universal'],
    ],
    features: ['Plug-and-play stacking', 'Sleek premium design', 'App-based energy monitoring', 'Virtual Power Plant (VPP) ready', 'Passive cooling (silent)', '10-year scalable warranty'],
    cta: 'View Details',
  },
  {
    id: 'ssb', category: 'R&D', badge: 'Next-Gen',
    img: '/images/prod_solidstate_new.png',
    name: 'SI-SSB Next-Gen Solid-State Battery',
    tagline: 'The future of energy storage, in development today.',
    specs: [
      ['Target Density', '450+ Wh/kg'], ['Electrolyte', 'Solid-state (zero liquid)'], ['Cycle Life', '10,000+ projected'],
      ['Thermal Risk', 'Zero runaway'], ['Status', 'In Development'], ['Pilot', '2026 target'],
    ],
    features: ['No liquid electrolyte — zero fire risk', '450+ Wh/kg — 60% better than NMC', 'Ultra-fast charge support', '10,000+ projected cycle life', 'Sub-zero performance to -40°C', 'Join OEM partner waitlist'],
    cta: 'Join Waitlist',
  },
  {
    id: 'sodium', category: 'R&D', badge: 'Prototype',
    img: '/images/prod_sodium_new.png',
    name: 'SI-Sodium 1.0 Prototype',
    tagline: 'Sustainable, cost-effective sodium-ion technology.',
    specs: [
      ['Chemistry', 'Sodium-Ion'], ['Target Density', '160 Wh/kg'], ['Cycle Life', '4,000+ projected'],
      ['Abundant Mat.', 'Yes'], ['Low Temp Perf.', 'Excellent'], ['Pilot', 'Q4 2025 target'],
    ],
    features: ['Lithium-free sustainable supply chain', 'Significantly lower cost per kWh', 'Excellent capability in freezing temps', 'Zero thermal runaway under stress', 'Drop-in replacement for LFP systems', 'Partnerships available'],
    cta: 'Partner With Us',
  },
];

const categories = ['All', '2W/3W', 'Fleet', 'Grid/BESS', 'R&D'];

export default function Products() {
  const [active, setActive] = useState('All');
  const [selected, setSelected] = useState(null);
  const [compareIds, setCompareIds] = useState([]);
  const [showCompare, setShowCompare] = useState(false);
  const compareRef = useRef(null);
  useScrollReveal([active]);

  const toggleCompare = (id) => {
    setCompareIds(prev =>
      prev.includes(id)
        ? prev.filter(x => x !== id)
        : prev.length >= 3 ? prev : [...prev, id]
    );
  };

  useEffect(() => {
    if (compareIds.length >= 2) {
      setTimeout(() => setShowCompare(true), 300);
    } else {
      setShowCompare(false);
    }
  }, [compareIds]);

  const scrollToCompare = () => compareRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  // Configurator State
  const [configApp, setConfigApp] = useState('2W');
  const [configVoltage, setConfigVoltage] = useState(48);
  const [configRange, setConfigRange] = useState(100);
  const [configLoad, setConfigLoad] = useState(100);
  const [configDuration, setConfigDuration] = useState(5);
  const [configChemistry, setConfigChemistry] = useState('LFP');

  useEffect(() => {
    if (configApp === '2W') {
      setConfigVoltage(48);
      setConfigRange(100);
      setConfigChemistry('LFP');
    } else if (configApp === '3W') {
      setConfigVoltage(60);
      setConfigRange(120);
      setConfigChemistry('LFP');
    } else if (configApp === 'passenger') {
      setConfigVoltage(72);
      setConfigRange(250);
      setConfigChemistry('NMC');
    } else if (configApp === 'fleet') {
      setConfigVoltage(96);
      setConfigRange(200);
      setConfigChemistry('NMC');
    } else if (configApp === 'bess') {
      setConfigVoltage(500);
      setConfigChemistry('LFP');
    }
  }, [configApp]);

  const configResults = React.useMemo(() => {
    let energyKwh = 0;
    if (configApp === 'bess') {
      energyKwh = configLoad * configDuration;
    } else {
      const consumption = {
        '2W': 0.04,
        '3W': 0.08,
        'passenger': 0.15,
        'fleet': 0.70
      }[configApp] || 0.1;
      energyKwh = configRange * consumption;
    }

    const energyWh = energyKwh * 1000;
    const capacityAh = Math.round(energyWh / configVoltage);

    const density = {
      'LFP': 160,
      'NMC': 280,
      'SSB': 450
    }[configChemistry] || 200;

    const weightKg = Math.round(energyWh / density);

    // Find standard stock matches
    let match = null;
    if (configApp === '2W' && configVoltage === 48 && capacityAh <= 40) {
      match = allProducts.find(p => p.id === 'scooter');
    } else if (configApp === '3W' && configVoltage === 60) {
      match = allProducts.find(p => p.id === 'pro-range');
    } else if (configApp === 'passenger' && configVoltage === 72) {
      match = allProducts.find(p => p.id === 'flagship');
    } else if (configApp === 'fleet' && configVoltage === 96) {
      match = allProducts.find(p => p.id === 'fleet');
    } else if (configApp === 'bess' && configVoltage === 500) {
      match = allProducts.find(p => p.id === 'bess');
    }

    const appMapping = {
      '2W': 'Electric 2-Wheeler / E-Scooter',
      '3W': 'Electric 3-Wheeler / E-Rickshaw',
      'passenger': 'Electric Passenger Car',
      'fleet': 'Electric Bus / Commercial EV',
      'bess': 'Grid Storage / BESS'
    }[configApp] || 'Electric 2-Wheeler / E-Scooter';

    const message = `Hello, I configured a custom battery pack using your online configurator:
- Application: ${appMapping}
- Target Specification: ${configVoltage}V / ${capacityAh}Ah (${energyKwh.toFixed(1)} kWh)
- Chemistry: ${configChemistry}
- Estimated Weight: ${weightKg} kg
- Range/Load Configured: ${configApp === 'bess' ? `${configLoad} kW load for ${configDuration} hours` : `${configRange} km target range`}

Please send a technical proposal and quotation for this configuration.`;

    return {
      energyKwh,
      capacityAh,
      weightKg,
      match,
      appMapping,
      message
    };
  }, [configApp, configVoltage, configRange, configLoad, configDuration, configChemistry]);

  const filtered = active === 'All' ? allProducts : allProducts.filter(p => p.category === active);

  return (
    <div style={{ background: 'var(--bg-0)', paddingTop: '68px', minHeight: '100vh' }}>

      {/* Hero */}
      <section className="page-hero">
        <div className="container rv">
          <div className="section-label"><i className="fas fa-battery-full" /> Battery Products</div>
          <h1 className="section-title">Advanced <span className="grad-text">Battery Systems</span> for Every EV Segment</h1>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>Five carefully engineered product lines to power India's EV ecosystem — from e-scooters to grid storage.</p>
        </div>
      </section>

      {/* Filter Tabs */}
      <div style={{ borderBottom: '1px solid var(--border-0)', background: 'var(--bg-1)' }}>
        <div className="container">
          <div className="prod-tabs">
            {categories.map(cat => (
              <button key={cat} className={`prod-tab${active === cat ? ' active' : ''}`} onClick={() => setActive(cat)}>
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <section className="section">
        <div className="container">
          <div className="products-grid">
            {filtered.map((p, i) => (
              <div key={p.id} className="pcard rv" style={{ transitionDelay: `${i * 0.08}s` }}>
                <div className="pcard-img-wrap">
                  <img src={p.img} alt={p.name} loading="lazy" />
                  <span className="pcard-badge">{p.badge}</span>
                  {/* Compare toggle */}
                  <button
                    className={`compare-toggle${compareIds.includes(p.id) ? ' checked' : ''}`}
                    onClick={() => toggleCompare(p.id)}
                    title={compareIds.includes(p.id) ? 'Remove from compare' : 'Add to compare'}
                  >
                    <i className={`fas fa-${compareIds.includes(p.id) ? 'check' : 'plus'}`} />
                  </button>
                </div>
                <div className="pcard-body">
                  <h3 className="pcard-name">{p.name}</h3>
                  <p className="pcard-tagline">{p.tagline}</p>
                  <div className="pcard-specs">
                    {p.specs.slice(0, 3).map(([k, v]) => (
                      <div key={k} className="pspec">
                        <span className="pspec-key">{k}</span>
                        <span className="pspec-val">{v}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pcard-actions">
                    <button className="btn btn-ghost btn-sm" onClick={() => setSelected(p)}>
                      <i className="fas fa-info-circle" /> Full Specs
                    </button>
                    <Link to="/contact" className="btn btn-primary btn-sm">
                      <i className="fas fa-paper-plane" /> {p.cta}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selected && (
        <div className="pmodal-backdrop" onClick={() => setSelected(null)}>
          <div className="pmodal" onClick={e => e.stopPropagation()}>
            <button className="pmodal-close" onClick={() => setSelected(null)}><i className="fas fa-times" /></button>
            <div className="pmodal-inner">
              <div className="pmodal-img">
                <img src={selected.img} alt={selected.name} />
              </div>
              <div className="pmodal-info">
                <span className="badge badge-blue mb-4">{selected.badge}</span>
                <h2 style={{ marginBottom: 'var(--space-3)', fontSize: '1.4rem' }}>{selected.name}</h2>
                <p style={{ color: 'var(--text-3)', marginBottom: 'var(--space-6)', fontSize: '0.9rem' }}>{selected.tagline}</p>

                <h4 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: 'var(--space-4)' }}>Specifications</h4>
                <div className="pmodal-specs">
                  {selected.specs.map(([k, v]) => (
                    <div key={k} className="pmodal-spec-row">
                      <span style={{ color: 'var(--text-4)', fontSize: '0.82rem' }}>{k}</span>
                      <span style={{ color: 'var(--text-1)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 600 }}>{v}</span>
                    </div>
                  ))}
                </div>

                <h4 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: 'var(--space-4)', marginTop: 'var(--space-6)' }}>Key Features</h4>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {selected.features.map(f => (
                    <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', color: 'var(--text-2)' }}>
                      <i className="fas fa-check" style={{ color: 'var(--blue-light)', fontSize: '0.7rem', flexShrink: 0 }} /> {f}
                    </li>
                  ))}
                </ul>

                <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-6)' }}>
                  <Link to="/contact" className="btn btn-primary" onClick={() => setSelected(null)}>
                    <i className="fas fa-paper-plane" /> {selected.cta}
                  </Link>
                  <button className="btn btn-outline" onClick={() => setSelected(null)}>Close</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── COMPARISON TABLE ─── */}
      {compareIds.length >= 2 && (
        <section ref={compareRef} className="section compare-section" style={{ borderTop: '1px solid var(--border-0)' }}>
          <div className="container">
            <div className="text-center rv mb-6">
              <div className="section-label"><i className="fas fa-balance-scale" /> Compare Products</div>
              <h2 className="section-title">Side-by-Side <span className="grad-text">Comparison</span></h2>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
              <button className="btn btn-outline btn-sm" onClick={() => window.print()}>
                <i className="fas fa-print" /> Print / Export PDF
              </button>
              <button className="btn btn-ghost btn-sm" onClick={() => setCompareIds([])}>
                <i className="fas fa-times" /> Clear All
              </button>
            </div>

            <CompareTable ids={compareIds} />
          </div>
        </section>
      )}

      {/* ─── CONFIGURATOR ─── */}
      <section className="section configurator-section" style={{ borderTop: '1px solid var(--border-0)' }}>
        <div className="container">
          <div className="text-center rv mb-6">
            <div className="section-label"><i className="fas fa-calculator" /> Battery Configurator</div>
            <h2 className="section-title">Configure Your <span className="grad-text">Battery Pack</span></h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>Select your target vehicle class and specifications to simulate estimated pack metrics in real-time.</p>
          </div>

          <div className="config-grid rv">
            {/* Input Controls */}
            <div className="config-inputs-card">
              <h3 className="config-card-title"><i className="fas fa-sliders-h" /> Design Parameters</h3>
              
              <div className="config-form-group">
                <label>Vehicle / Application Type</label>
                <div className="config-app-selector">
                  {[
                    { id: '2W', label: 'E-Scooter (2W)', icon: 'fas fa-motorcycle' },
                    { id: '3W', label: 'E-Rickshaw (3W)', icon: 'fas fa-bolt' },
                    { id: 'passenger', label: 'Passenger EV', icon: 'fas fa-car' },
                    { id: 'fleet', label: 'Fleet Bus / Cargo', icon: 'fas fa-bus-alt' },
                    { id: 'bess', label: 'Solar/Grid BESS', icon: 'fas fa-industry' }
                  ].map(app => (
                    <button
                      type="button"
                      key={app.id}
                      className={`config-app-btn${configApp === app.id ? ' active' : ''}`}
                      onClick={() => setConfigApp(app.id)}
                    >
                      <i className={app.icon} />
                      <span>{app.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="config-form-group">
                <label>Battery Chemistry</label>
                <div className="config-chemistry-selector">
                  {[
                    { id: 'LFP', label: 'SI-LFP (Lithium Iron Phosphate)', desc: 'Safety & cycle life focus' },
                    { id: 'NMC', label: 'SI-NMC (Nickel Manganese Cobalt)', desc: 'High energy density focus' },
                    { id: 'SSB', label: 'SI-SSB (Solid-State Prototype)', desc: 'Next-gen performance (450+ Wh/kg)' }
                  ].map(chem => (
                    <button
                      type="button"
                      key={chem.id}
                      className={`config-chem-btn${configChemistry === chem.id ? ' active' : ''}`}
                      onClick={() => setConfigChemistry(chem.id)}
                    >
                      <span className="chem-label">{chem.label}</span>
                      <span className="chem-desc">{chem.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {configApp === 'bess' ? (
                <>
                  <div className="config-form-group">
                    <div className="flex-between mb-2">
                      <label style={{ margin: 0 }}>Required Peak Load (kW)</label>
                      <span className="config-val-indicator">{configLoad} kW</span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="1000"
                      step="50"
                      value={configLoad}
                      onChange={e => setConfigLoad(+e.target.value)}
                      className="config-slider"
                    />
                  </div>
                  <div className="config-form-group">
                    <div className="flex-between mb-2">
                      <label style={{ margin: 0 }}>Backup Duration (Hours)</label>
                      <span className="config-val-indicator">{configDuration} Hours</span>
                    </div>
                    <input
                      type="range"
                      min="2"
                      max="12"
                      step="1"
                      value={configDuration}
                      onChange={e => setConfigDuration(+e.target.value)}
                      className="config-slider"
                    />
                  </div>
                </>
              ) : (
                <div className="config-form-group">
                  <div className="flex-between mb-2">
                    <label style={{ margin: 0 }}>Target Range per Charge (km)</label>
                    <span className="config-val-indicator">{configRange} km</span>
                  </div>
                  <input
                    type="range"
                    min={configApp === '2W' ? 40 : configApp === '3W' ? 60 : 100}
                    max={configApp === '2W' ? 180 : configApp === '3W' ? 200 : configApp === 'fleet' ? 400 : 500}
                    step={configApp === '2W' || configApp === '3W' ? 10 : 20}
                    value={configRange}
                    onChange={e => setConfigRange(+e.target.value)}
                    className="config-slider"
                  />
                </div>
              )}

              <div className="config-form-group">
                <label>Nominal Pack Voltage</label>
                <select
                  value={configVoltage}
                  onChange={e => setConfigVoltage(+e.target.value)}
                  className="config-select"
                >
                  {configApp === '2W' && (
                    <>
                      <option value="48">48V System</option>
                      <option value="60">60V System</option>
                      <option value="72">72V System</option>
                    </>
                  )}
                  {configApp === '3W' && (
                    <>
                      <option value="48">48V System</option>
                      <option value="60">60V System</option>
                      <option value="72">72V System</option>
                    </>
                  )}
                  {configApp === 'passenger' && (
                    <>
                      <option value="72">72V System</option>
                      <option value="96">96V System</option>
                      <option value="350">350V High-Voltage</option>
                    </>
                  )}
                  {configApp === 'fleet' && (
                    <>
                      <option value="96">96V System</option>
                      <option value="500">500V Commercial Grid</option>
                    </>
                  )}
                  {configApp === 'bess' && (
                    <>
                      <option value="500">500V Containerized System</option>
                      <option value="750">750V Grid System</option>
                    </>
                  )}
                </select>
              </div>
            </div>

            {/* Results Dashboard Panel */}
            <div className="config-results-card">
              <h3 className="config-card-title"><i className="fas fa-chart-bar" /> Simulated Outputs</h3>
              
              <div className="config-metrics-list">
                <div className="config-metric-item">
                  <div className="config-metric-label">Estimated Pack Energy</div>
                  <div className="config-metric-val">{configResults.energyKwh.toFixed(1)} <span className="unit">kWh</span></div>
                </div>

                <div className="config-metric-item">
                  <div className="config-metric-label">Required Capacity</div>
                  <div className="config-metric-val">{configResults.capacityAh} <span className="unit">Ah</span></div>
                </div>

                <div className="config-metric-item">
                  <div className="config-metric-label">Estimated Pack Weight</div>
                  <div className="config-metric-val">{configResults.weightKg} <span className="unit">kg</span></div>
                  <div className="density-note">Based on {configChemistry} density ({configChemistry === 'LFP' ? '160 Wh/kg' : configChemistry === 'NMC' ? '280 Wh/kg' : '450 Wh/kg'})</div>
                </div>
              </div>

              {/* Product Match Recommendation */}
              <div className="config-recommendation">
                <h4 className="recommend-title">Standard Product Recommendation</h4>
                {configResults.match ? (
                  <div className="recommend-card">
                    <div className="recommend-img">
                      <img src={configResults.match.img} alt={configResults.match.name} />
                    </div>
                    <div className="recommend-info">
                      <h5>{configResults.match.name}</h5>
                      <p>{configResults.match.tagline}</p>
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSelected(configResults.match)}>
                        <i className="fas fa-info-circle" /> Details
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="recommend-custom">
                    <div className="custom-icon"><i className="fas fa-tools" /></div>
                    <div className="custom-info">
                      <h5>Custom Configuration Required</h5>
                      <p>Our standard catalog does not include this exact size. Our R&D team can build a custom pack to match these specs.</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="config-action-row">
                <Link
                  to="/contact"
                  state={{
                    application: configResults.appMapping,
                    message: configResults.message
                  }}
                  className="btn btn-primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <i className="fas fa-file-export" /> Export Configuration & Get Quote
                </Link>
                <div className="disclaimer">
                  <i className="fas fa-info-circle" /> Preliminary specs for evaluation only. Exact weights depend on cooling, BMS, and casing selection.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm" style={{ background: 'var(--bg-1)', borderTop: '1px solid var(--border-0)' }}>
        <div className="container text-center rv">
          <div className="section-label"><i className="fas fa-handshake" /> Custom Solutions</div>
          <h2 className="section-title" style={{ marginBottom: 'var(--space-4)' }}>Need a <span className="grad-text">Custom Battery</span> Design?</h2>
          <p className="section-subtitle" style={{ margin: '0 auto var(--space-6)' }}>Our application engineers will design a tailored pack for your exact vehicle specs, range target and production volume.</p>
          <Link to="/contact" className="btn btn-primary btn-lg"><i className="fas fa-paper-plane" /> Start Custom Project</Link>
        </div>
      </section>

      {/* ─── Floating compare bar ─── */}
      <div className={`compare-float-bar${showCompare ? ' visible' : ''}`}>
        <div className="compare-float-bar-info">
          <strong>{compareIds.length}</strong> products selected
        </div>
        <button className="btn btn-primary btn-sm" onClick={scrollToCompare}>
          <i className="fas fa-balance-scale" /> Compare Now
        </button>
        <button className="btn btn-ghost btn-sm" onClick={() => setCompareIds([])}>
          <i className="fas fa-times" />
        </button>
      </div>
    </div>
  );
}

/* ─── COMPARISON TABLE COMPONENT ────────────────────────── */
const compareRows = [
  { label: 'Voltage',       key: 0, numeric: true,  maxVal: 500,  unit: 'V' },
  { label: 'Capacity',      key: 1, numeric: true,  maxVal: 1000, unit: 'Ah/kWh' },
  { label: 'Cycle Life',    key: 2, numeric: false },
  { label: 'Certification', key: 3, numeric: false },
  { label: 'Temperature',   key: 4, numeric: false },
  { label: 'Weight / Size', key: 5, numeric: false },
];

function CompareTable({ ids }) {
  const prods = ids.map(id => allProducts.find(p => p.id === id)).filter(Boolean);
  const [barsVisible, setBarsVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setBarsVisible(true), 200);
    return () => clearTimeout(t);
  }, [ids]);

  const getNumericVal = (valStr) => {
    const num = parseFloat(valStr?.replace(/[^0-9.]/g, '') || '0');
    return isNaN(num) ? 0 : num;
  };

  return (
    <div className="compare-scroll rv">
      <table className="compare-table">
        <thead>
          <tr>
            <th style={{ minWidth: 140 }}>
              <div className="compare-th-label first">Specification</div>
            </th>
            {prods.map(p => (
              <th key={p.id}>
                <div className="compare-th-label">{p.badge}</div>
                <img src={p.img} alt={p.name} className="compare-th-img" />
                <div className="compare-th-name">{p.name}</div>
                <span className="compare-th-badge">{p.category}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {compareRows.map((row) => {
            const vals = prods.map(p => p.specs[row.key]?.[1] || '—');
            let numericVals = row.numeric ? vals.map(getNumericVal) : [];
            const maxNum = row.numeric ? Math.max(...numericVals, 1) : 1;

            return (
              <tr key={row.label}>
                <td>{row.label}</td>
                {vals.map((val, i) => {
                  const num   = numericVals[i] || 0;
                  const pct   = row.numeric ? Math.max(10, (num / maxNum) * 100) : 0;
                  const isBest  = row.numeric && num === Math.max(...numericVals);
                  const isWorst = row.numeric && num === Math.min(...numericVals) && numericVals.filter(v => v > 0).length > 1;
                  return (
                    <td key={i} className={isBest ? 'is-best' : isWorst ? 'is-worst' : ''}>
                      {row.numeric && val !== '—' ? (
                        <div className="compare-bar-cell">
                          <span className="compare-bar-val">{val}</span>
                          <div className="compare-bar-track">
                            <div
                              className="compare-bar-fill"
                              style={{ width: barsVisible ? `${pct}%` : '0%' }}
                            />
                          </div>
                        </div>
                      ) : val}
                    </td>
                  );
                })}
              </tr>
            );
          })}
          {/* Features row */}
          <tr>
            <td>Key Features</td>
            {prods.map(p => (
              <td key={p.id} style={{ textAlign: 'left', fontSize: '0.72rem', lineHeight: 1.6, minWidth: 180 }}>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {p.features.slice(0, 3).map(f => (
                    <li key={f} style={{ display: 'flex', gap: 6, alignItems: 'flex-start' }}>
                      <i className="fas fa-check" style={{ color: 'var(--blue-light)', fontSize: '0.6rem', marginTop: 3, flexShrink: 0 }} />
                      {f}
                    </li>
                  ))}
                </ul>
              </td>
            ))}
          </tr>
          {/* CTA row */}
          <tr>
            <td>Get Quote</td>
            {prods.map(p => (
              <td key={p.id}>
                <Link to="/contact" className="btn btn-primary btn-sm">
                  <i className="fas fa-paper-plane" /> {p.cta}
                </Link>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
