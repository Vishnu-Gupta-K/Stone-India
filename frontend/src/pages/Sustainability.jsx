import React, { useEffect } from 'react';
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

const initiatives = [
  { icon: 'fas fa-solar-panel',  color: 'blue',   stat: '18 MW', statLbl: 'Solar Capacity',   title: '100% Solar-Powered Factory', desc: '18MW of rooftop + ground-mount solar powers our entire Hyderabad GigaFactory, making Stone India manufacturing carbon-net-zero from day one.' },
  { icon: 'fas fa-recycle',      color: 'cyan',   stat: '95%+',  statLbl: 'Material Recovery', title: 'Closed-Loop Battery Recycling', desc: 'We recover 95%+ of lithium, cobalt and nickel from returned end-of-life packs through our proprietary hydrometallurgical recovery process.' },
  { icon: 'fas fa-tint',         color: 'blue',   stat: '85%',   statLbl: 'Water Reduction',   title: 'Water-Positive Manufacturing', desc: 'Our dry-room electrode processes reduce water consumption by 85% vs. industry standard. Rainwater harvesting returns more water than we consume.' },
  { icon: 'fas fa-leaf',         color: 'purple', stat: '2030',  statLbl: 'Net-Zero Target',   title: 'Carbon-Net-Zero by 2030', desc: 'We are committed to full Scope 1, 2 and 3 carbon neutrality by 2030 — covering manufacturing, supply chain and end-of-life operations.' },
  { icon: 'fas fa-box-open',     color: 'cyan',   stat: '100%',  statLbl: 'Recyclable Packaging', title: 'Green Packaging Programme', desc: 'All Stone India product packaging is 100% recyclable or biodegradable. Our logistics fleet is transitioning to EV trucks powered by our own packs.' },
  { icon: 'fas fa-wind',         color: 'blue',   stat: '22+',   statLbl: 'Partner Utilities', title: 'Renewable Energy Advocacy', desc: 'We partner with 22+ renewable utility providers across India to help customers and fleet operators source green electricity for EV charging.' },
];

const colorMap = { blue: { bg: 'var(--blue-dim)', border: 'var(--border-2)', text: 'var(--blue-light)' }, cyan: { bg: 'var(--cyan-dim)', border: 'rgba(6,182,212,.2)', text: 'var(--cyan-light)' }, purple: { bg: 'var(--purple-dim)', border: 'rgba(139,92,246,.2)', text: 'var(--purple)' } };

export default function Sustainability() {
  useScrollReveal();

  return (
    <div style={{ background: 'var(--bg-0)', paddingTop: '68px', minHeight: '100vh' }}>

      {/* Hero */}
      <section className="page-hero">
        <div className="container rv">
          <div className="section-label"><i className="fas fa-leaf" /> Sustainability</div>
          <h1 className="section-title">Powering Green India — <span className="grad-text">Sustainably</span></h1>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Our 45-acre GigaFactory runs on 100% renewable energy. Every battery we produce is enrolled in our closed-loop second-life and recycling programme.
          </p>
        </div>
      </section>

      {/* Impact Stats */}
      <div style={{ background: 'var(--bg-1)', borderTop: '1px solid var(--border-0)', borderBottom: '1px solid var(--border-0)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1px', background: 'var(--border-0)' }}>
            {[
              { val: '100%', label: 'Renewable Energy' },
              { val: 'Net Zero', label: 'By 2030 Target' },
              { val: '95%+', label: 'Materials Recovered' },
              { val: '85%', label: 'Water Reduction' },
            ].map(({ val, label }) => (
              <div key={label} className="rv-scale" style={{ padding: 'var(--space-7) var(--space-6)', textAlign: 'center', background: 'var(--bg-1)' }}>
                <div className="stat-num">{val}</div>
                <div className="stat-label" style={{ marginTop: '8px' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Initiatives */}
      <section className="section">
        <div className="container">
          <div className="text-center rv mb-7">
            <div className="section-label"><i className="fas fa-seedling" /> Our Initiatives</div>
            <h2 className="section-title">Green <span className="grad-text">by Design</span></h2>
          </div>
          <div className="grid-3">
            {initiatives.map((item, i) => {
              const c = colorMap[item.color];
              return (
                <div key={i} className="card rv" style={{ transitionDelay: `${i * 0.08}s` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-5)' }}>
                    <div style={{ width: '52px', height: '52px', borderRadius: 'var(--r-md)', background: c.bg, border: `1px solid ${c.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: c.text, fontSize: '1.15rem' }}>
                      <i className={item.icon} />
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, background: 'var(--grad-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{item.stat}</div>
                      <div style={{ fontSize: '0.65rem', color: 'var(--text-4)', letterSpacing: '1px', textTransform: 'uppercase' }}>{item.statLbl}</div>
                    </div>
                  </div>
                  <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: 'var(--space-3)', color: 'var(--text-1)' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-3)', lineHeight: 1.75 }}>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pledge Banner */}
      <section className="section" style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.08), rgba(16,185,129,0.06))', borderTop: '1px solid var(--border-0)' }}>
        <div className="container text-center rv">
          <div className="section-label"><i className="fas fa-handshake" /> Our Commitment</div>
          <h2 className="section-title">A Sustainable <span className="grad-text">Energy Future</span></h2>
          <p className="section-subtitle" style={{ margin: '0 auto var(--space-7)' }}>
            Sustainability is not an afterthought at Stone India — it is engineered into every decision we make, from cell chemistry formulation to packaging and end-of-life recycling.
          </p>
          <Link to="/contact" className="btn btn-primary btn-lg"><i className="fas fa-leaf" /> Learn About Our ESG Report</Link>
        </div>
      </section>
    </div>
  );
}
