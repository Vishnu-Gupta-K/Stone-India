import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import ROICalculator from '../components/ROICalculator';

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

const services = [
  {
    icon: 'fas fa-drafting-compass', color: 'blue',
    title: 'Custom Battery Design & Engineering',
    desc: 'Our application engineers tailor battery pack architecture to your vehicle specs, range target, charging infrastructure and production volume.',
    features: ['MATLAB/Simulink pack simulation', 'Thermal and structural analysis', 'Cell selection optimisation', 'International certification support'],
  },
  {
    icon: 'fas fa-industry', color: 'purple',
    title: 'OEM Contract Manufacturing',
    desc: 'Full-service contract battery manufacturing for Indian and global OEMs — from prototype to mass production at GigaFactory scale.',
    features: ['Prototype in 6–8 weeks', '12 GWh annual capacity', 'JIT delivery capability', 'Dedicated production line option'],
  },
  {
    icon: 'fas fa-bus-alt', color: 'cyan',
    title: 'Fleet Battery-as-a-Service (BaaS)',
    desc: 'Subscription-based battery leasing for fleet operators — no upfront capex, predictable monthly cost, and complete lifecycle management.',
    features: ['Zero capex battery leasing', 'Predictive maintenance included', 'Battery health guarantee', 'Fleet dashboard with live telemetry'],
  },
  {
    icon: 'fas fa-cloud', color: 'blue',
    title: 'SI-Cloud Fleet Monitoring',
    desc: 'Our cloud-based telematics platform gives fleet operators real-time visibility into every battery pack in their fleet.',
    features: ['Real-time cell-level telemetry', 'Predictive fault alerts', 'State-of-health trending', 'Multi-site dashboard'],
  },
  {
    icon: 'fas fa-tools', color: 'purple',
    title: 'Aftersales & Warranty Service',
    desc: 'Nationwide service network with field engineers in 22 cities, ensuring minimal downtime and 24-hour response for critical failures.',
    features: ['22 city service coverage', '24h response SLA', 'On-site field engineers', 'Remote BMS diagnostics'],
  },
  {
    icon: 'fas fa-recycle', color: 'cyan',
    title: 'Battery Second-Life & Recycling',
    desc: 'Our closed-loop programme repurposes end-of-life EV packs for stationary storage and recovers 95%+ of lithium, cobalt and nickel.',
    features: ['Second-life BESS deployment', '95%+ material recovery', 'Zero landfill policy', 'ESG reporting support'],
  },
];

const processSteps = [
  { num: '01', title: 'Requirement Analysis', desc: 'Our application engineers study your vehicle specs, range target, charging infrastructure and duty cycle.' },
  { num: '02', title: 'Battery Design', desc: 'Custom pack architecture designed on MATLAB/Simulink — cell count, module layout, BMS tuning and thermal design.' },
  { num: '03', title: 'Prototype Build', desc: 'Alpha and beta prototype packs built and validated within 6–8 weeks in our Hyderabad R&D lab.' },
  { num: '04', title: 'Certification & Testing', desc: 'Full AIS 038 / UN 38.3 / IEC 62619 certification testing at NABL accredited labs.' },
  { num: '05', title: 'Volume Production', desc: 'Mass production on GigaFactory lines with real-time SPC quality monitoring. Lead time: 8–12 weeks.' },
  { num: '06', title: 'Aftersales & Monitoring', desc: 'Cloud-based fleet monitoring, warranty service, field support and end-of-life recycling.' },
];

const colorMap = {
  blue:   { bg: 'var(--blue-dim)',   border: 'var(--border-2)',         text: 'var(--blue-light)'  },
  cyan:   { bg: 'var(--cyan-dim)',   border: 'rgba(6,182,212,.2)',      text: 'var(--cyan-light)'  },
  purple: { bg: 'var(--purple-dim)', border: 'rgba(139,92,246,.2)',     text: 'var(--purple)'      },
};

/* ─── 3D TILT CARD ─────────────────────────────────────── */
function TiltCard({ children, className = '', style = {} }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rx = ((e.clientY - rect.top  - rect.height / 2) / (rect.height / 2)) * -6;
    const ry = ((e.clientX - rect.left - rect.width  / 2) / (rect.width  / 2)) *  6;
    el.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.03)`;
    el.style.transition = 'transform 0.08s ease';
  };
  const onLeave = () => {
    ref.current.style.transform = '';
    ref.current.style.transition = 'transform 0.5s cubic-bezier(.22,1,.36,1)';
  };
  return (
    <div ref={ref} className={className} style={style}
      onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
    </div>
  );
}

/* ─── INTERACTIVE PROCESS STEP ──────────────────────────── */
function ProcessStep({ step, i, active, onClick }) {
  return (
    <div
      className={`svc-process-step${active ? ' active' : ''}`}
      style={{ transitionDelay: `${i * 0.08}s` }}
      onClick={onClick}
    >
      <div className="svc-step-num">{step.num}</div>
      <div className="svc-step-body">
        <div className="svc-step-title">{step.title}</div>
        {active && (
          <div className="svc-step-desc">{step.desc}</div>
        )}
      </div>
      <i className={`fas fa-chevron-${active ? 'up' : 'down'} svc-step-chevron`} />
    </div>
  );
}

export default function Services() {
  useScrollReveal();
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div style={{ background: 'var(--bg-0)', paddingTop: '68px', minHeight: '100vh' }}>

      {/* Hero */}
      <section className="page-hero">
        <div className="container rv">
          <div className="section-label"><i className="fas fa-concierge-bell" /> Our Services</div>
          <h1 className="section-title">Complete <span className="grad-text">Battery Lifecycle</span><br />Services</h1>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>From custom design through mass production to aftersales monitoring and recycling — we are your 360° battery partner.</p>
        </div>
      </section>

      {/* ══ Services Grid with 3D Tilt ══ */}
      <section className="section">
        <div className="container">
          <div className="text-center rv mb-7">
            <div className="section-label"><i className="fas fa-th-large" /> Service Portfolio</div>
            <h2 className="section-title">Six <span className="grad-text">Core Services</span></h2>
          </div>
          <div className="grid-3">
            {services.map((s, i) => {
              const c = colorMap[s.color] || colorMap.blue;
              return (
                <TiltCard
                  key={i}
                  className="card rv svc-card"
                  style={{ transitionDelay: `${i * 0.08}s` }}
                >
                  <div style={{
                    width: '52px', height: '52px', borderRadius: 'var(--r-md)',
                    background: c.bg, border: `1px solid ${c.border}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: c.text, fontSize: '1.2rem', marginBottom: 'var(--space-5)',
                    transition: 'all var(--t-mid)',
                  }}>
                    <i className={s.icon} />
                  </div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 'var(--space-3)', color: 'var(--text-1)' }}>{s.title}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-3)', lineHeight: 1.75, marginBottom: 'var(--space-4)', flex: 1 }}>{s.desc}</p>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {s.features.map(f => (
                      <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--text-3)' }}>
                        <i className="fas fa-check" style={{ color: c.text, fontSize: '0.65rem', flexShrink: 0 }} /> {f}
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ ROI Calculator ══ */}
      <section className="section" style={{ background: 'var(--bg-1)', borderTop: '1px solid var(--border-0)' }}>
        <div className="container">
          <div className="rv">
            <ROICalculator />
          </div>
        </div>
      </section>

      {/* ══ Interactive Process Steps ══ */}
      <section className="section" style={{ background: 'var(--bg-0)', borderTop: '1px solid var(--border-0)' }}>
        <div className="container">
          <div className="text-center rv mb-7">
            <div className="section-label"><i className="fas fa-route" /> How We Deliver</div>
            <h2 className="section-title">From Enquiry to <span className="grad-text">Deployment</span></h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>Click each step to learn more about our process.</p>
          </div>

          <div className="svc-process-list rv">
            {processSteps.map((step, i) => (
              <ProcessStep
                key={i}
                step={step}
                i={i}
                active={activeStep === i}
                onClick={() => setActiveStep(activeStep === i ? -1 : i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm" style={{ background: 'var(--bg-1)', borderTop: '1px solid var(--border-0)' }}>
        <div className="container text-center rv">
          <h2 className="section-title mb-4">Ready to <span className="grad-text">Partner With Us?</span></h2>
          <p className="section-subtitle" style={{ margin: '0 auto var(--space-6)' }}>Talk to our team today — free technical consultation and quote within 48 hours.</p>
          <Link to="/contact" className="btn btn-primary btn-lg"><i className="fas fa-paper-plane" /> Get a Free Consultation</Link>
        </div>
      </section>
    </div>
  );
}
