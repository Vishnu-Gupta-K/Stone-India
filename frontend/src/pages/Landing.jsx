import React, { useEffect, useState, useRef, useCallback, useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../App';
import './Landing.css';

/* ─── HERO PRODUCT TABS ──────────────────────────────────── */
const heroProducts = [
  {
    tab: 'Flagship',
    badge: 'Best Seller',
    img: '/images/prod_flagship_new.png',
    name: 'SI-NMC 72V High-Performance',
    desc: 'Flagship NMC battery for passenger EVs and premium three-wheelers. 280 Wh/kg with integrated 16-layer BMS.',
    specs: [
      { label: 'Energy Density', val: '280 Wh/kg', pct: 90 },
      { label: 'Cycle Life',     val: '3,000+',    pct: 70 },
      { label: 'Charge Speed',   val: '45 min',    pct: 85 },
    ],
  },
  {
    tab: 'Grid BESS',
    badge: 'Enterprise',
    img: '/images/prod_bess_new.png',
    name: 'SI-BESS 500V Grid System',
    desc: 'Container-ready utility-scale storage for solar farms and microgrids. 94.2% round-trip efficiency.',
    specs: [
      { label: 'Capacity',    val: '1 MWh',      pct: 100 },
      { label: 'Efficiency',  val: '94.2% RTE',  pct: 94 },
      { label: 'Cycle Life',  val: '6,000+',     pct: 95 },
    ],
  },
  {
    tab: 'Solid-State',
    badge: 'Next-Gen',
    img: '/images/prod_solidstate_new.png',
    name: 'SI-SSB Next-Gen Solid-State',
    desc: 'Zero liquid electrolyte — ultra-safe, 450+ Wh/kg target. Our 2026 flagship R&D program.',
    specs: [
      { label: 'Energy Density', val: '450+ Wh/kg', pct: 100 },
      { label: 'Cycle Life',     val: '10,000+',    pct: 100 },
      { label: 'Safety',         val: 'Zero Risk',  pct: 100 },
    ],
  },
];

/* ─── PRODUCTS DATA ─────────────────────────────────────── */
const products = [
  {
    badge: 'Flagship',
    img: '/images/prod_flagship_new.png',
    cat: 'High Performance Series',
    name: 'SI-NMC 72V High-Performance Pack',
    desc: 'Flagship NMC battery engineered for passenger EVs and premium three-wheelers. 280 Wh/kg with integrated BMS and thermal management.',
    specs: [{ icon: 'fas fa-bolt', label: '72V / 100Ah' }, { icon: 'fas fa-sync', label: '3,000 cycles' }, { icon: 'fas fa-thermometer-half', label: '-20°C to 55°C' }],
  },
  {
    badge: 'Two-Wheeler',
    img: '/images/prod_scooter_new.png',
    cat: 'E-Scooter Series',
    name: 'SI-LFP 48V E-Scooter Pack',
    desc: 'LFP chemistry for maximum safety and longevity. IP67 waterproof, vibration-resistant casing ideal for Indian road conditions.',
    specs: [{ icon: 'fas fa-bolt', label: '48V / 30Ah' }, { icon: 'fas fa-sync', label: '2,500 cycles' }],
  },
  {
    badge: 'Commercial',
    img: '/images/prod_commercial_new.png',
    cat: 'Fleet & Bus Series',
    name: 'SI-NMC 96V Fleet & Bus Pack',
    desc: 'Designed for electric buses and cargo vehicles. Modular architecture for easy capacity expansion and cloud telemetry.',
    specs: [{ icon: 'fas fa-bolt', label: '96V / 200Ah' }, { icon: 'fas fa-sync', label: '4,000 cycles' }],
  },
  {
    badge: 'Grid / BESS',
    img: '/images/prod_bess_new.png',
    cat: 'Grid Storage Series',
    name: 'SI-BESS 500V Grid Storage System',
    desc: 'Large-scale battery energy storage for solar farms, microgrids and industrial power backup. Container-ready modular design.',
    specs: [{ icon: 'fas fa-bolt', label: '500V / 1 MWh' }, { icon: 'fas fa-sync', label: '6,000 cycles' }],
  },
  {
    badge: 'R&D',
    img: '/images/prod_solidstate_new.png',
    cat: 'Solid-State R&D',
    name: 'SI-SSB Next-Gen Solid-State',
    desc: 'Our next-generation solid-state program targeting 450+ Wh/kg — zero liquid electrolyte, ultra-safe chemistry, pilot 2026.',
    specs: [{ icon: 'fas fa-flask', label: 'In Development' }, { icon: 'fas fa-bolt', label: '450+ Wh/kg' }],
  },
];

/* ─── WHY US DATA ────────────────────────────────────────── */
const whyCards = [
  { num: '01', icon: 'fas fa-industry', title: 'GigaFactory Scale', desc: "Our 45-acre Hyderabad facility operates 24×7 with 12 GWh annual capacity — one of India's largest dedicated EV battery plants." },
  { num: '02', icon: 'fas fa-flask', title: 'In-House R&D', desc: '240+ engineers and electrochemists in our Hyderabad R&D centre develop proprietary cell formulations, BMS algorithms and pack architectures.' },
  { num: '03', icon: 'fas fa-rupee-sign', title: 'Make in India', desc: '85% domestic components, PLI scheme beneficiary. We offer the most competitive battery pricing for Indian OEMs, fleets and project developers.' },
  { num: '04', icon: 'fas fa-headset', title: 'Lifetime Support', desc: 'Dedicated battery health monitoring, warranty service, second-life repurposing and recycling — a complete 360° battery lifecycle partner.' },
];

/* ─── TECH SPECS ─────────────────────────────────────────── */
const techSpecs = [
  { icon: 'fas fa-microchip', title: 'Smart BMS (16-Layer)', desc: 'Smart predictive diagnostics prevent thermal runaway 18 seconds before it occurs.', pill: 'Predictive BMS' },
  { icon: 'fas fa-thermometer-half', title: 'Advanced Thermal Management', desc: 'Liquid + PCM composite regulation maintains ±1.5°C across -20°C to 55°C.', pill: '±1.5°C Precision' },
  { icon: 'fas fa-shield-alt', title: 'Multi-Layer Safety', desc: '7-layer safety barriers. IP67 certified. UN 38.3 for global air, sea and road transport.', pill: 'IP67 Certified' },
  { icon: 'fas fa-wifi', title: 'IoT Connected + OTA', desc: 'Built-in 4G/BLE connectivity. Real-time telemetry via SI-Cloud. Firmware OTA updatable.', pill: '4G + BLE' },
];

/* ─── MFG CARDS ──────────────────────────────────────────── */
const mfgCards = [
  { num: '01', tag: 'Shamshabad, Hyderabad', title: '45-Acre GigaFactory', img: '/images/hero_ev_pro.png', desc: '12 fully automated production lines with Japanese-licensed cell assembly, German GROB robotic pack assembly, and class-10,000 dry room.' },
  { num: '02', tag: 'Hyderabad R&D Centre', title: 'Advanced Research Lab', img: '/images/hero_battery_visual_1773831972049.png', desc: '20,000 sq.ft. facility for electrochemical analysis, cycle life testing, CT scanning, and degradation model training.' },
  { num: '03', tag: 'Green Energy', title: '100% Solar-Powered Plant', img: '/images/hero_dark_mode_1773822005259.png', desc: '18MW of rooftop solar capacity makes our manufacturing process carbon-net-zero from day one.' },
  { num: '04', tag: 'Quality Assurance', title: 'Precision Quality Control', img: '/images/hero_after_toggle_click_1773822092339.png', desc: 'Every cell passes a 48-point automated QA protocol including CT scanning, EIS, and thermal imaging — in under 4 minutes per cell.' },
];

/* ─── TESTIMONIALS ───────────────────────────────────────── */
const testimonials = [
  { quote: "Stone India's 72V NMC packs have outperformed every other supplier. Our e-rickshaws now achieve 130km range per charge — a 40% improvement.", name: 'Vikram Singh', role: 'CTO, GreenWheels EV, Delhi' },
  { quote: "We've deployed 3,200 Stone India packs in our electric bus fleet. Smart BMS telemetry cut our unplanned downtime by 68%. World-class after-sales support.", name: 'Ananya Krishnan', role: 'Head of Operations, CityFleet Mobility' },
  { quote: "Their BESS 500V transformed our 5MW solar farm economics. 94.2% round-trip efficiency and zero failures in 18 months of 24/7 operation.", name: 'Ramesh Patel', role: 'MD, SunCore Energy Projects' },
  { quote: "Stone India's fast-charge NMC packs reduced our e-scooter charge time from 5 hours to 45 minutes. Customer satisfaction jumped 35% that quarter.", name: 'Priya Mehta', role: 'Founder, ZipZap E-Scooters, Bangalore' },
];

function Initials({ name }) {
  const parts = name.split(' ');
  return `${parts[0][0]}${parts[parts.length - 1][0]}`;
}

/* ─── HOOKS ──────────────────────────────────────────────── */
function useScrollReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('on'); }),
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    const t = setTimeout(() => {
      document.querySelectorAll('.rv,.rv-l,.rv-r,.rv-scale').forEach(el => obs.observe(el));
    }, 50);
    return () => { clearTimeout(t); obs.disconnect(); };
  }, []);
}

function useCountUp() {
  useEffect(() => {
    const countUp = (el, target, suffix = '+') => {
      let c = 0;
      const step = target / 60;
      const iv = setInterval(() => {
        c += step;
        if (c >= target) { el.textContent = target + suffix; clearInterval(iv); }
        else el.textContent = Math.floor(c) + suffix;
      }, 20);
    };
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting && e.target.dataset.count && !e.target.dataset.counted) {
          countUp(e.target, +e.target.dataset.count, e.target.dataset.suffix || '+');
          e.target.dataset.counted = 'true';
        }
      });
    }, { threshold: 0.5 });
    const t = setTimeout(() => document.querySelectorAll('[data-count]').forEach(el => obs.observe(el)), 100);
    return () => { clearTimeout(t); obs.disconnect(); };
  }, []);
}

/* ─── TECHNICAL TAGS OVERLAY ─────────────────────────────── */
function TechTagsOverlay() {
  return (
    <div className="hero-product-spec-tag">
      <span className="tag-item">◈ AIS 038 / 156 CERTIFIED</span>
      <span className="tag-item">◈ IP67 ENCLOSURE</span>
    </div>
  );
}

/* ─── TESTIMONIALS SLIDER ────────────────────────────────── */
function TestiSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dragStart, setDragStart] = useState(null);
  const intervalRef = useRef(null);
  const n = testimonials.length;

  const goTo = useCallback((i) => setActive(((i % n) + n) % n), [n]);
  const prev = useCallback(() => goTo(active - 1), [active, goTo]);
  const next = useCallback(() => goTo(active + 1), [active, goTo]);

  useEffect(() => {
    if (!paused) {
      intervalRef.current = setInterval(() => goTo(active + 1), 5000);
    }
    return () => clearInterval(intervalRef.current);
  }, [active, paused, goTo]);

  // Keyboard nav
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [prev, next]);

  // Touch/drag
  const onDragStart = (e) => setDragStart(e.touches?.[0]?.clientX ?? e.clientX);
  const onDragEnd   = (e) => {
    if (dragStart === null) return;
    const x = e.changedTouches?.[0]?.clientX ?? e.clientX;
    const diff = dragStart - x;
    if (Math.abs(diff) > 40) diff > 0 ? next() : prev();
    setDragStart(null);
  };

  const t = testimonials[active];

  return (
    <div
      className="testi-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onDragStart} onTouchEnd={onDragEnd}
      onMouseDown={onDragStart}  onMouseUp={onDragEnd}
    >
      <div className="testi-slide" key={active}>
        <div className="testi-quote-mark">"</div>
        <div className="testi-stars">★★★★★</div>
        <p className="testi-quote-text">{t.quote}</p>
        <div className="testi-author">
          <div className="testi-av"><Initials name={t.name} /></div>
          <div>
            <div className="testi-name">{t.name}</div>
            <div className="testi-role">{t.role}</div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="testi-controls">
        <button className="testi-arrow" onClick={prev} aria-label="Previous">
          <i className="fas fa-chevron-left" />
        </button>
        <div className="testi-dots">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`testi-dot${i === active ? ' active' : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Go to testimonial ${i + 1}`}
            >
              {i === active && !paused && (
                <span className="testi-dot-progress" style={{ animationDuration: '5000ms' }} />
              )}
            </button>
          ))}
        </div>
        <button className="testi-arrow" onClick={next} aria-label="Next">
          <i className="fas fa-chevron-right" />
        </button>
      </div>
    </div>
  );
}

/* ─── INDIA MAP (SVG) ────────────────────────────────────── */
const indiaLocations = [
  { name: 'Hyderabad HQ', sub: 'Corporate Head Office', cx: 38, cy: 34, stats: '240+ Engineers' },
  { name: 'Hyderabad', sub: '45-acre GigaFactory', cx: 40, cy: 31, stats: '12 GWh Capacity' },
  { name: 'Tirupati', sub: 'Andhra Pradesh', cx: 42, cy: 62, stats: 'Pincode 517501' },
];

function IndiaMap() {
  const [hovered, setHovered] = useState(null);
  return (
    <div className="india-map-wrap rv">
      <div className="section-label"><i className="fas fa-map-marker-alt" /> Our Presence</div>
      <h2 className="section-title">Rooted in <span className="grad-text">India</span></h2>
      <p className="section-subtitle">From our Hyderabad headquarters to facilities across India — powering the nation's EV ecosystem.</p>
      <div className="india-map-container">
        {/* Simplified India outline using SVG path */}
        <svg
          viewBox="0 0 100 120"
          className="india-svg"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(184,142,76,0.06)" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          {/* India approximate outline */}
          <path
            d="M38,8 L45,6 L55,8 L62,12 L68,18 L72,24 L74,32 L70,38 L72,44 L68,50 L64,56 L60,62 L56,70 L52,78 L50,85 L48,90 L46,95 L44,100 L42,95 L40,88 L38,82 L36,76 L32,70 L28,65 L24,58 L20,52 L18,45 L16,38 L18,30 L20,24 L24,18 L30,12 Z"
            fill="url(#mapGlow)"
            stroke="rgba(184,142,76,0.2)"
            strokeWidth="0.5"
            className="india-path"
          />
          {/* Dotted grid overlay */}
          {[...Array(8)].flatMap((_, row) =>
            [...Array(7)].map((_, col) => (
              <circle
                key={`${row}-${col}`}
                cx={20 + col * 8}
                cy={10 + row * 12}
                r="0.3"
                fill="rgba(184,142,76,0.15)"
              />
            ))
          )}
          {/* Location pins */}
          {indiaLocations.map((loc, i) => (
            <g key={i} onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}>
              {/* Pulse ring */}
              <circle
                cx={loc.cx} cy={loc.cy} r="6"
                fill="none"
                stroke={i < 2 ? 'rgba(184,142,76,0.4)' : 'rgba(141,162,179,0.3)'}
                strokeWidth="0.5"
                className={`map-pulse-ring map-pulse-ring-${i}`}
              />
              {/* Outer ring */}
              <circle
                cx={loc.cx} cy={loc.cy} r="3.5"
                fill="none"
                stroke={i < 2 ? 'rgba(184,142,76,0.5)' : 'rgba(141,162,179,0.4)'}
                strokeWidth="0.4"
              />
              {/* Center dot */}
              <circle
                cx={loc.cx} cy={loc.cy} r="2"
                fill={i < 2 ? '#b88e4c' : '#8da2b3'}
                filter={hovered === i ? 'url(#glow)' : undefined}
              />
              {/* Label */}
              {(hovered === i || i < 2) && (
                <text
                  x={loc.cx + 4} y={loc.cy - 3}
                  fontSize="3.5"
                  fill={i < 2 ? '#d9b87f' : '#b0c3d4'}
                  fontFamily="'JetBrains Mono', monospace"
                >
                  {loc.name}
                </text>
              )}
              <defs>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="1.5" result="blur" />
                  <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
              </defs>
            </g>
          ))}
        </svg>

        {/* Location cards */}
        <div className="india-location-list">
          {indiaLocations.map((loc, i) => (
            <div
              key={i}
              className={`india-loc-card${hovered === i ? ' hovered' : ''}`}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className={`india-loc-dot${i < 2 ? ' primary' : ''}`} />
              <div>
                <div className="india-loc-name">{loc.name}</div>
                <div className="india-loc-sub">{loc.sub}</div>
                <div className="india-loc-stat">{loc.stats}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── CONTACT FORM with smart validation ─────────────────── */
function ContactForm() {
  const [formStatus, setFormStatus] = useState(null);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [focused, setFocused] = useState({});

  const validate = (name, value) => {
    switch (name) {
      case 'name':    return value.trim().length < 2 ? 'Name must be at least 2 characters' : '';
      case 'company': return value.trim().length < 2 ? 'Company name required' : '';
      case 'email':   return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? 'Enter a valid email address' : '';
      case 'phone': {
        const digits = value.replace(/\D/g, '');
        return digits.length < 10 ? 'Enter a valid phone number' : '';
      }
      case 'message': return value.trim().length < 10 ? 'Please provide more details (min 10 chars)' : '';
      default: return '';
    }
  };

  const formatPhone = (value) => {
    const digits = value.replace(/\D/g, '').slice(0, 12);
    if (digits.startsWith('91') && digits.length > 2) {
      const num = digits.slice(2);
      if (num.length <= 5) return `+91 ${num}`;
      return `+91 ${num.slice(0, 5)} ${num.slice(5)}`;
    }
    if (digits.length <= 5) return digits;
    return `${digits.slice(0, 5)} ${digits.slice(5)}`;
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(t => ({ ...t, [name]: true }));
    setErrors(er => ({ ...er, [name]: validate(name, value) }));
    setFocused(f => ({ ...f, [name]: false }));
  };
  const handleFocus  = (e) => setFocused(f => ({ ...f, [e.target.name]: true }));
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      e.target.value = formatPhone(value);
    }
    if (touched[name]) {
      setErrors(er => ({ ...er, [name]: validate(name, e.target.value) }));
    }
  };

  const sendForm = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = Object.fromEntries(new FormData(form).entries());

    // Validate all required fields
    const required = ['name', 'company', 'email', 'phone', 'message'];
    const newErrors = {};
    required.forEach(f => { newErrors[f] = validate(f, data[f] || ''); });
    setErrors(newErrors);
    setTouched(Object.fromEntries(required.map(f => [f, true])));

    if (Object.values(newErrors).some(Boolean)) return;

    const btn = form.querySelector('.f-submit');
    if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…'; }
    setFormStatus(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) { setFormStatus('ok'); form.reset(); setTouched({}); setErrors({}); }
      else throw new Error('fail');
    } catch {
      setFormStatus('err');
    } finally {
      if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Enquiry'; }
    }
  };

  const field = (name, label, extra = {}) => {
    const hasError = touched[name] && errors[name];
    const isFloat  = focused[name] || (extra.value !== undefined ? extra.value : true);
    return (
      <div className={`form-group float-group${hasError ? ' has-error' : ''}${focused[name] ? ' is-focused' : ''}`}>
        <label className="float-label">{label}{extra.required !== false ? ' *' : ''}</label>
        {extra.type === 'textarea' ? (
          <textarea
            name={name} rows={4} required={extra.required !== false}
            onChange={handleChange} onBlur={handleBlur} onFocus={handleFocus}
            placeholder={extra.placeholder || ''}
          />
        ) : (
          <input
            name={name} type={extra.type || 'text'}
            required={extra.required !== false}
            placeholder={extra.placeholder || ''}
            onChange={handleChange} onBlur={handleBlur} onFocus={handleFocus}
          />
        )}
        {hasError && (
          <span className="field-error"><i className="fas fa-exclamation-circle" /> {errors[name]}</span>
        )}
      </div>
    );
  };

  return (
    <form className="contact-form rv-r" onSubmit={sendForm} noValidate>
      {formStatus === 'ok' && (
        <div className="form-ok" style={{ display: 'block' }}>
          <i className="fas fa-check-circle" /> Enquiry received! We'll respond within 24 hours.
        </div>
      )}
      {formStatus === 'err' && (
        <div className="form-ok" style={{ display: 'block', color: 'var(--rose)', borderColor: 'rgba(244,63,94,.3)', background: 'rgba(244,63,94,.08)' }}>
          <i className="fas fa-exclamation-circle" /> Error sending. Please try again or email us directly.
        </div>
      )}

      <div className="form-row">
        {field('name', 'Full Name', { placeholder: 'Rajesh Kumar' })}
        {field('company', 'Company', { placeholder: 'ABC EV Motors Ltd.' })}
      </div>
      <div className="form-row">
        {field('email', 'Email', { type: 'email', placeholder: 'you@company.com' })}
        {field('phone', 'Phone', { type: 'tel', placeholder: '+91 98765 43210' })}
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Battery Application</label>
          <select name="application">
            <option value="">Select Application</option>
            <option>Electric 2-Wheeler / E-Scooter</option>
            <option>Electric 3-Wheeler / E-Rickshaw</option>
            <option>Electric Passenger Car</option>
            <option>Electric Bus / Commercial EV</option>
            <option>Grid Storage / BESS</option>
            <option>Industrial / AGV</option>
            <option>Marine / Off-Road EV</option>
          </select>
        </div>
        <div className="form-group">
          <label>Monthly Volume</label>
          <select name="volume">
            <option value="">Select Volume</option>
            <option>1–10 units (Pilot)</option>
            <option>10–100 units</option>
            <option>100–1,000 units</option>
            <option>1,000+ units</option>
          </select>
        </div>
      </div>
      {field('message', 'Message / Requirements', {
        type: 'textarea',
        placeholder: 'Describe your vehicle specs, range requirements, charging infrastructure and expected volumes…',
      })}

      <button type="submit" className="btn btn-primary f-submit" style={{ width: '100%', justifyContent: 'center' }}>
        <i className="fas fa-paper-plane" /> Send Enquiry
      </button>


    </form>
  );
}

/* ─── MAIN LANDING COMPONENT ─────────────────────────────── */
export default function Landing() {
  useScrollReveal();
  useCountUp();

  const [heroTab, setHeroTab] = useState(0);
  const [specVisible, setSpecVisible] = useState(false);
  const heroRef = useRef(null);

  // Animate spec bars when tab changes
  useEffect(() => {
    setSpecVisible(false);
    const t = setTimeout(() => setSpecVisible(true), 80);
    return () => clearTimeout(t);
  }, [heroTab]);

  const hp = heroProducts[heroTab];

  return (
    <>
      {/* ══ HERO ══ */}
      <section className="hero" ref={heroRef}>
        <div className="hero-blobs">
          <div className="hero-grid-overlay" />
        </div>

        <div className="hero-inner">
          {/* Left */}
          <div>
            <div className="hero-eyebrow">
              <i className="fas fa-bolt" /> Powering India's Clean Energy Revolution
            </div>
            <h1 className="hero-title">
              Next-Gen <span className="hl">EV Battery</span><br />
              Manufacturing<br />
              by Stone India
            </h1>
            <p className="hero-sub">
              India's most advanced lithium-ion and solid-state EV battery manufacturer. Engineering the future of sustainable mobility with cutting-edge cell technology, precision automated QA, and GigaFactory-grade production.
            </p>
            <div className="hero-btns">
              <Link to="/products" className="btn btn-primary btn-lg">
                <i className="fas fa-bolt" /> Explore Batteries
              </Link>
              <Link to="/contact" className="btn btn-outline btn-lg">
                <i className="fas fa-file-alt" /> Request Datasheet
              </Link>
            </div>
          </div>

          {/* Right — Interactive Product Tabs */}
          <div className="hero-visual">
            {/* Tab selector */}
            <div className="hero-tabs">
              {heroProducts.map((p, i) => (
                <button
                  key={i}
                  className={`hero-tab${heroTab === i ? ' active' : ''}`}
                  onClick={() => setHeroTab(i)}
                >
                  {p.tab}
                </button>
              ))}
            </div>

            {/* Product card */}
            <div className="hero-product-card" key={heroTab}>
              <div className="hero-product-badge">{hp.badge}</div>
              <div className="hero-product-img-wrap">
                <img src={hp.img} alt={hp.name} />
                <TechTagsOverlay />
              </div>
              <div className="hero-product-body">
                <div className="hero-product-name">{hp.name}</div>
                <p className="hero-product-desc">{hp.desc}</p>
                {/* Animated spec bars */}
                <div className="hero-spec-bars">
                  {hp.specs.map((s, i) => (
                    <div key={i} className="hero-spec-bar-row">
                      <div className="hero-spec-bar-meta">
                        <span className="hero-spec-bar-label">{s.label}</span>
                        <span className="hero-spec-bar-val">{s.val}</span>
                      </div>
                      <div className="hero-spec-bar-track">
                        <div
                          className="hero-spec-bar-fill"
                          style={{
                            width: specVisible ? `${s.pct}%` : '0%',
                            transitionDelay: `${i * 0.1}s`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="hero-stats-strip">
          {[
            { val: 12,   suffix: '+', label: 'GWh Annual Capacity' },
            { val: 280,  suffix: '',  label: 'Wh/kg Energy Density' },
            { val: 3000, suffix: '+', label: 'Charge Cycles' },
            { val: 25,   suffix: '+', label: 'Years of Innovation' },
          ].map(({ val, suffix, label }) => (
            <div key={label} className="hero-stat">
              <div className="hero-stat-num" data-count={val} data-suffix={suffix}>{val}{suffix}</div>
              <div className="hero-stat-label">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ TRUSTED BY ══ */}
      <div className="trusted-section">
        <div className="trusted-label">Trusted by India's leading EV companies</div>
        <div className="trusted-marquee-wrap">
          <div className="trusted-marquee">
            {[...Array(2)].flatMap(() => [
              { icon: 'fas fa-bus-alt',    name: 'CityFleet Mobility' },
              { icon: 'fas fa-bolt',       name: 'GreenWheels EV' },
              { icon: 'fas fa-sun',        name: 'SunCore Energy' },
              { icon: 'fas fa-motorcycle', name: 'ZipZap E-Scooters' },
              { icon: 'fas fa-truck',      name: 'LogiEV India' },
              { icon: 'fas fa-industry',   name: 'PowerGrid BESS' },
              { icon: 'fas fa-car',        name: 'BlueAuto Motors' },
            ]).map((item, i) => (
              <div key={i} className="trusted-item">
                <i className={item.icon} />
                {item.name}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══ PRODUCTS ══ */}
      <section className="section products-section">
        <div className="container">
          <div className="text-center rv">
            <div className="section-label"><i className="fas fa-battery-three-quarters" /> Our Battery Range</div>
            <h2 className="section-title">Advanced <span className="grad-text">EV Battery</span> Systems</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>Five product lines engineered for every segment of India's EV ecosystem — from e-scooters to grid storage.</p>
          </div>

          <div className="prod-grid">
            {products.map((p, i) => (
              <div key={i} className="prod-card rv" style={{ transitionDelay: `${i * 0.08}s` }}>
                <div className="prod-card-img">
                  <img src={p.img} alt={p.name} loading="lazy" />
                  <div className="prod-card-badge">{p.badge}</div>
                  {/* Shimmer overlay */}
                  <div className="prod-card-shimmer" />
                </div>
                <div className="prod-card-body">
                  <div className="prod-card-cat">◈ {p.cat}</div>
                  <div className="prod-card-name">{p.name}</div>
                  <p className="prod-card-desc">{p.desc}</p>
                  <div className="prod-card-specs">
                    {p.specs.map((s, j) => (
                      <span key={j} className="prod-spec-chip">
                        <i className={s.icon} /> {s.label}
                      </span>
                    ))}
                  </div>
                  <Link to="/contact" className="prod-card-link">
                    Request Datasheet <i className="fas fa-arrow-right" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-6 rv">
            <Link to="/products" className="btn btn-outline">
              <i className="fas fa-th-large" /> View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* ══ WHY US ══ */}
      <section className="section why-section">
        <div className="container">
          <div className="text-center rv">
            <div className="section-label"><i className="fas fa-star" /> Why Choose Us</div>
            <h2 className="section-title">The Stone India <span className="grad-text">Edge</span></h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>Four pillars that make us India's most trusted EV battery partner.</p>
          </div>

          <div className="why-grid">
            {whyCards.map((c, i) => (
              <div key={i} className="why-card rv" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="why-num">{c.num}</div>
                <div className="why-icon"><i className={c.icon} /></div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ TECHNOLOGY ══ */}
      <section className="section tech-section">
        <div className="container">
          <div className="rv">
            <div className="section-label"><i className="fas fa-microchip" /> Core Technology</div>
            <h2 className="section-title">Engineering <span className="grad-text">Breakthroughs</span></h2>
            <p className="section-subtitle">Proprietary innovations that set Stone India batteries apart from every competitor in the market.</p>
          </div>

          <div className="tech-wrap">
            <div className="tech-img-side rv-l">
              <img src="/images/hero_battery_visual_1773831972049.png" alt="Battery management circuitry" loading="lazy" />
              <div className="tech-overlay-card">
                <div className="tech-overlay-title">◈ SI-NMC Cell Specs</div>
                {[
                  ['Energy Density', '280 Wh/kg'],
                  ['Nominal Voltage', '3.65V'],
                  ['Capacity', '100 Ah'],
                  ['Cycle Life', '3,000+'],
                  ['Self-discharge', '<3% / mo'],
                ].map(([k, v]) => (
                  <div key={k} className="tech-spec-row">
                    <span className="tech-spec-key">{k}</span>
                    <span className="tech-spec-val">{v}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="tech-specs-list rv-r">
              {techSpecs.map((s, i) => (
                <div key={i} className="tech-spec-item">
                  <div className="tech-spec-icon"><i className={s.icon} /></div>
                  <div className="tech-spec-content">
                    <h4>{s.title}</h4>
                    <p>{s.desc}</p>
                    <span className="tech-spec-pill"><i className="fas fa-check" /> {s.pill}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-6 rv">
            <Link to="/technology" className="btn btn-outline">
              <i className="fas fa-flask" /> Explore Our Technology
            </Link>
          </div>
        </div>
      </section>

      {/* ══ MANUFACTURING ══ */}
      <section className="section mfg-section">
        <div className="container">
          <div className="text-center rv">
            <div className="section-label"><i className="fas fa-industry" /> Our Facilities</div>
            <h2 className="section-title">World-Class <span className="grad-text">Manufacturing</span></h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>State-of-the-art infrastructure built for the future of clean energy production.</p>
          </div>

          <div className="mfg-grid">
            {mfgCards.map((c, i) => (
              <div key={i} className="mfg-card rv" style={{ transitionDelay: `${i * 0.1}s` }}>
                <img src={c.img} alt={c.title} loading="lazy" />
                <div className="mfg-overlay">
                  <div className="mfg-num">{c.num}</div>
                  <div className="mfg-tag">{c.tag}</div>
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ INDIA MAP ══ */}
      <section className="section india-section">
        <div className="container">
          <IndiaMap />
        </div>
      </section>

      {/* ══ TESTIMONIALS ══ */}
      <section className="section testi-section">
        <div className="container">
          <div className="text-center rv mb-7">
            <div className="section-label"><i className="fas fa-quote-right" /> Client Voices</div>
            <h2 className="section-title">Trusted by India's <span className="grad-text">EV Leaders</span></h2>
          </div>
          <TestiSlider />
        </div>
      </section>

      {/* ══ CTA BANNER ══ */}
      <section className="cta-banner">
        <div className="container">
          <div className="cta-inner rv">
            <h2>Ready to Power Your EV Project<br /><span className="grad-text">With Stone India Batteries?</span></h2>
            <p>Whether you're an OEM, fleet operator, EV startup or project developer — our battery engineers will design the perfect solution for you within 48 hours.</p>
            <div className="cta-btns">
              <Link to="/contact" className="btn btn-primary btn-lg">
                <i className="fas fa-paper-plane" /> Request a Free Quote
              </Link>
              <a href="tel:+919505306561" className="btn btn-outline btn-lg">
                <i className="fas fa-phone-alt" /> +91 95053 06561
              </a>
            </div>
            <div className="cta-metrics">
              {[
                { val: 12,  suffix: '+', label: 'GWh Capacity' },
                { val: 98,  suffix: '%', label: 'Customer Retention' },
                { val: 240, suffix: '+', label: 'Engineers & Scientists' },
                { val: 48,  suffix: 'h', label: 'Quote Turnaround' },
              ].map(({ val, suffix, label }) => (
                <div key={label} className="cta-metric">
                  <div className="cta-metric-val" data-count={val} data-suffix={suffix}>{val}{suffix}</div>
                  <div className="cta-metric-lbl">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ CONTACT ══ */}
      <section id="landing-contact" className="section contact-section">
        <div className="container">
          <div className="text-center rv">
            <div className="section-label"><i className="fas fa-envelope" /> Get In Touch</div>
            <h2 className="section-title">Start Your <span className="grad-text">EV Battery</span> Journey</h2>
          </div>

          <div className="contact-wrap">
            <div className="contact-info rv-l">
              <h3>Talk to Our <span className="grad-text">Battery Engineers</span></h3>
              <p>Our team of application engineers, electrochemists and business development executives will respond within 24 hours with a preliminary technical proposal.</p>

              <div className="cinfo-list">
                {[
                  { icon: 'fas fa-map-marker-alt', title: 'Corporate Head Office', text: 'Near raviryal Road Shamshabad Hyderabad 501818, India' },
                  { icon: 'fas fa-industry',       title: 'GigaFactory',           text: 'Near raviryal Road Shamshabad Hyderabad 501818, India' },
                  { icon: 'fas fa-phone-alt',      title: 'Call',       text: <><a href="tel:+919505306561">+91 95053 06561</a><br /><a href="tel:+919505306561">+91 95053 06561 (Sales)</a></> },
                  { icon: 'fas fa-envelope',       title: 'Email',                 text: <><a href="mailto:stonelithiumbatteries@gmail.com">stonelithiumbatteries@gmail.com</a><br /><a href="mailto:stonelithiumbatteries@gmail.com">stonelithiumbatteries@gmail.com</a></> },
                ].map(({ icon, title, text }) => (
                  <div key={title} className="cinfo-item">
                    <div className="cinfo-icon"><i className={icon} /></div>
                    <div className="cinfo-txt"><h4>{title}</h4><p>{text}</p></div>
                  </div>
                ))}
              </div>

              <div className="social-links">
                {[
                  { icon: 'fab fa-linkedin-in', href: '#' },
                  { icon: 'fab fa-youtube',     href: '#' },
                  { icon: 'fab fa-twitter',     href: '#' },
                  { icon: 'fab fa-instagram',   href: '#' },
                ].map(({ icon, href }) => (
                  <a key={icon} href={href} className="social-link"><i className={icon} /></a>
                ))}
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
