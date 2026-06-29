import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

function useScrollReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('on'); }),
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    const t = setTimeout(() => {
      document.querySelectorAll('.rv,.rv-l,.rv-r,.rv-scale').forEach(el => obs.observe(el));
    }, 50);
    return () => { clearTimeout(t); obs.disconnect(); };
  }, []);
}

const milestones = [
  { year: '2025', title: 'Founded', desc: 'Stone India EV Battery Manufacturing Division officially launched in Shamshabad, Hyderabad.' },
  { year: '2026', title: 'GigaFactory Groundbreaking', desc: 'Construction begins on state-of-the-art 45-acre facility in Hyderabad.' },
  { year: '2026', title: 'First Prototypes', desc: 'First batch of SI-NMC 72V packs developed and tested. Solid-state R&D pilot program underway.' },
];

const team = [
  { name: 'Mithun Reddy', role: 'CEO', desc: 'Leading Stone India\'s vision in the clean energy and EV battery manufacturing sector.' },
  { name: 'Dr. Priya Nair', role: 'Chief Technology Officer', desc: 'PhD Electrochemistry, IIT Bombay. Previously at Panasonic Energy Japan.' },
  { name: 'Rohit Kapoor', role: 'VP Manufacturing', desc: '20+ years in automotive battery manufacturing and operations excellence.' },
  { name: 'Sneha Gupta', role: 'Head of R&D', desc: 'Lead researcher in solid-state battery development with 12 patents.' },
];

const certs = [
  { code: 'AIS', label: '038 / 156', sub: 'India EV Standard' },
  { code: 'UN',  label: '38.3',      sub: 'Transport Safety' },
  { code: 'ISO', label: '9001:2015', sub: 'Quality Management' },
  { code: 'BIS', label: 'IS 16046',  sub: 'National Standard' },
  { code: 'IEC', label: '62619',     sub: 'Grid Storage' },
  { code: 'IP',  label: '67',        sub: 'Ingress Protection' },
];

export default function About() {
  useScrollReveal();

  return (
    <div style={{ background: 'var(--bg-0)', paddingTop: '68px', minHeight: '100vh' }}>

      {/* ── PAGE HERO ── */}
      <section className="page-hero">
        <div className="container">
          <div className="rv">
            <div className="section-label"><i className="fas fa-building" /> About Us</div>
            <h1 className="section-title">Building a<br /><span className="grad-text">Clean Energy Powerhouse</span></h1>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Since 2025, Stone India has continuously pushed the boundaries of EV battery manufacturing — powering the clean mobility revolution from our base in Hyderabad.
            </p>
          </div>
        </div>
      </section>

      {/* ── COMPANY STORY ── */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div className="rv-l">
              <div style={{ position: 'relative' }}>
                <img src="/images/hero_ev_pro.png" alt="Stone India GigaFactory" loading="lazy"
                  style={{ borderRadius: 'var(--r-xl)', border: '1px solid var(--border-1)', boxShadow: 'var(--shadow-lg)' }} />
                <div style={{ position: 'absolute', bottom: '-20px', right: '-20px', background: 'rgba(20,22,26,0.96)', border: '1px solid var(--border-2)', borderRadius: 'var(--r-lg)', padding: '20px 24px', backdropFilter: 'blur(20px)', minWidth: '180px' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-4)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '8px' }}>GigaFactory</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, background: 'var(--grad-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>45 acres</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-4)' }}>Shamshabad, Hyderabad</div>
                </div>
              </div>
            </div>
            <div className="rv-r">
              <div className="section-label"><i className="fas fa-info-circle" /> Who We Are</div>
              <h2 className="section-title">Powering India's <span className="grad-text">Clean Energy</span> Future</h2>
              <p style={{ color: 'var(--text-3)', lineHeight: 1.8, marginBottom: 'var(--space-5)', fontSize: '0.95rem' }}>
                Stone India Pvt. Ltd. evolved from India's premier natural stone exporter into a diversified industrial powerhouse. Our EV Battery Manufacturing Division represents our bold leap into the clean energy economy — building world-class lithium-ion and solid-state battery cells for every segment of India's EV market.
              </p>
              <p style={{ color: 'var(--text-3)', lineHeight: 1.8, marginBottom: 'var(--space-6)', fontSize: '0.95rem' }}>
                Headquartered in Hyderabad with a 45-acre GigaFactory in the Hyderabad RIICO Industrial Area, we combine Japanese cell technology licensing, German automation systems, and Indian engineering talent to produce batteries that exceed international benchmarks.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {['Lithium-Ion NMC', 'Solid-State R&D', 'Computer-Vision QA', 'Green Factory', 'ISO 9001 Certified', 'AIS 038 Compliant'].map(tag => (
                  <span key={tag} className="badge badge-blue"><i className="fas fa-check" style={{ fontSize: '0.6rem' }} /> {tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <div style={{ background: 'var(--bg-1)', borderTop: '1px solid var(--border-0)', borderBottom: '1px solid var(--border-0)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1px', background: 'var(--border-0)' }}>
            {[
              { val: '12 GWh', label: 'Annual Capacity' },
              { val: '240+',   label: 'Engineers & Scientists' },
              { val: '45',     label: 'Acre GigaFactory' },
              { val: '25+',    label: 'Years of Excellence' },
            ].map(({ val, label }) => (
              <div key={label} className="rv-scale" style={{ padding: 'var(--space-7) var(--space-6)', textAlign: 'center', background: 'var(--bg-1)' }}>
                <div className="stat-num">{val}</div>
                <div className="stat-label" style={{ marginTop: '8px' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── TIMELINE ── */}
      <section className="section" style={{ background: 'var(--bg-1)' }}>
        <div className="container">
          <div className="text-center rv mb-7">
            <div className="section-label"><i className="fas fa-history" /> Our Journey</div>
            <h2 className="section-title">Our Innovation <span className="grad-text">Journey</span></h2>
          </div>

          <div style={{ position: 'relative', padding: '0 0 0 48px' }}>
            <div style={{ position: 'absolute', left: '20px', top: 0, bottom: 0, width: '2px', background: 'linear-gradient(180deg, var(--blue), var(--purple), transparent)' }} />
            {milestones.map((m, i) => (
              <div key={i} className="rv" style={{ position: 'relative', marginBottom: 'var(--space-7)', transitionDelay: `${i * 0.08}s` }}>
                <div style={{ position: 'absolute', left: '-40px', top: '4px', width: '16px', height: '16px', borderRadius: '50%', background: 'var(--grad-primary)', boxShadow: 'var(--shadow-blue)', border: '3px solid var(--bg-1)' }} />
                <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-1)', borderRadius: 'var(--r-lg)', padding: 'var(--space-5) var(--space-6)', backdropFilter: 'blur(16px)', transition: 'border-color var(--t-mid)' }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-2)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-1)'}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-3)', flexWrap: 'wrap' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', fontWeight: 700, background: 'var(--grad-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{m.year}</span>
                    <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-1)' }}>{m.title}</h3>
                  </div>
                  <p style={{ fontSize: '0.87rem', color: 'var(--text-3)', lineHeight: 1.75 }}>{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="section">
        <div className="container">
          <div className="text-center rv mb-7">
            <div className="section-label"><i className="fas fa-users" /> Leadership</div>
            <h2 className="section-title">The Team Behind the <span className="grad-text">Innovation</span></h2>
          </div>
          <div className="grid-4">
            {team.map((m, i) => (
              <div key={i} className="card rv" style={{ textAlign: 'center', transitionDelay: `${i * 0.1}s` }}>
                <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: 'var(--grad-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-4)', fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 700, color: '#fff', boxShadow: '0 2px 10px rgba(16,185,129,0.2)' }}>
                  {m.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '4px' }}>{m.name}</h3>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--blue-light)', letterSpacing: '1px', marginBottom: 'var(--space-3)', textTransform: 'uppercase' }}>{m.role}</div>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-3)', lineHeight: 1.7 }}>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CERTIFICATIONS ── */}
      <section className="section" style={{ background: 'var(--bg-1)' }}>
        <div className="container">
          <div className="text-center rv mb-7">
            <div className="section-label"><i className="fas fa-certificate" /> Compliance</div>
            <h2 className="section-title">Certified to the <span className="grad-text">Highest Standards</span></h2>
          </div>
          <div className="grid-3">
            {certs.map((c, i) => (
              <div key={i} className="rv" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-1)', borderRadius: 'var(--r-lg)', padding: 'var(--space-6)', display: 'flex', alignItems: 'center', gap: 'var(--space-4)', backdropFilter: 'blur(16px)', transition: 'border-color var(--t-mid)', transitionDelay: `${i * 0.08}s` }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-2)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-1)'}
              >
                <div style={{ width: '52px', height: '52px', background: 'var(--grad-primary)', borderRadius: 'var(--r-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontSize: '0.7rem', fontWeight: 800, color: '#fff', flexShrink: 0 }}>{c.code}</div>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-1)', marginBottom: '3px' }}>{c.label}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-4)' }}>{c.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section-sm" style={{ background: 'var(--bg-0)', borderTop: '1px solid var(--border-0)' }}>
        <div className="container text-center">
          <div className="rv">
            <h2 className="section-title mb-4">Want to Know More?</h2>
            <div style={{ display: 'flex', gap: 'var(--space-4)', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn-primary btn-lg"><i className="fas fa-paper-plane" /> Get in Touch</Link>
              <Link to="/products" className="btn btn-outline btn-lg"><i className="fas fa-bolt" /> View Products</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
