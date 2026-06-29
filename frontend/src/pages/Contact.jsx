import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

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

export default function Contact() {
  useScrollReveal();
  const location = useLocation();
  const [status, setStatus] = useState(null);

  // Prefill state from route navigation (e.g. from Products configurator)
  const [application, setApplication] = useState(location.state?.application || '');
  const [message, setMessage] = useState(location.state?.message || '');

  const sendForm = async (e) => {
    e.preventDefault();
    const form = e.target;
    const btn  = form.querySelector('.submit-btn');
    const data = Object.fromEntries(new FormData(form).entries());
    if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...'; }
    setStatus(null);
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      if (res.ok) { setStatus('ok'); form.reset(); setApplication(''); setMessage(''); }
      else throw new Error();
    } catch {
      setStatus('err');
    } finally {
      if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message'; }
    }
  };

  return (
    <div style={{ background: 'var(--bg-0)', paddingTop: '68px', minHeight: '100vh' }}>

      {/* Hero */}
      <section className="page-hero">
        <div className="container rv">
          <div className="section-label"><i className="fas fa-envelope" /> Contact Us</div>
          <h1 className="section-title">Let's Build Something <span className="grad-text">Together</span></h1>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>Our team of battery engineers and business development executives are ready to discuss your project and provide a free preliminary proposal within 24 hours.</p>
        </div>
      </section>

      {/* Main */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 'var(--space-9)', alignItems: 'start' }}>

            {/* Info Side */}
            <div className="rv-l">
              <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: 'var(--space-4)' }}>
                Talk to Our <span className="grad-text">Battery Experts</span>
              </h2>
              <p style={{ color: 'var(--text-3)', lineHeight: 1.8, fontSize: '0.92rem', marginBottom: 'var(--space-6)' }}>
                Whether you're an OEM, fleet operator, startup, or project developer — fill the form and our engineers will respond within 24 hours with a preliminary technical proposal and quote.
              </p>

              {[
                { icon: 'fas fa-map-marker-alt', title: 'Corporate Head Office', lines: ['Near raviryal Road', 'Shamshabad Hyderabad 501818'] },
                { icon: 'fas fa-industry',        title: 'GigaFactory',           lines: ['Near raviryal Road', 'Shamshabad Hyderabad 501818'] },
                { icon: 'fas fa-phone-alt',       title: 'Phone',       links: [{ href: 'tel:+919505306561', label: '+91 95053 06561' }, { href: 'tel:+919505306561', label: '+91 95053 06561 (Sales)' }] },
                { icon: 'fas fa-envelope',        title: 'Email',                  links: [{ href: 'mailto:stonelithiumbatteries@gmail.com', label: 'stonelithiumbatteries@gmail.com' }, { href: 'mailto:stonelithiumbatteries@gmail.com', label: 'stonelithiumbatteries@gmail.com' }] },
                { icon: 'fas fa-clock',           title: 'Business Hours',          lines: ['Monday – Saturday', '9:00 AM – 6:00 PM IST'] },
              ].map(({ icon, title, lines, links }) => (
                <div key={title} style={{ display: 'flex', gap: 'var(--space-4)', marginBottom: 'var(--space-5)' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: 'var(--r-md)', background: 'var(--blue-dim)', border: '1px solid var(--border-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--blue-light)', fontSize: '0.9rem', flexShrink: 0 }}>
                    <i className={icon} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-2)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.8px' }}>{title}</div>
                    {lines && lines.map((l, j) => <div key={j} style={{ fontSize: '0.85rem', color: 'var(--text-3)' }}>{l}</div>)}
                    {links && links.map(({ href, label }) => (
                      <div key={href}><a href={href} style={{ fontSize: '0.85rem', color: 'var(--blue-light)', transition: 'color var(--t-fast)' }} onMouseEnter={e => e.target.style.color = 'var(--text-1)'} onMouseLeave={e => e.target.style.color = 'var(--blue-light)'}>{label}</a></div>
                    ))}
                  </div>
                </div>
              ))}

              <div style={{ display: 'flex', gap: '10px', marginTop: 'var(--space-5)' }}>
                {[
                  { icon: 'fab fa-linkedin-in', href: '#' },
                  { icon: 'fab fa-youtube',     href: '#' },
                  { icon: 'fab fa-twitter',     href: '#' },
                ].map(({ icon, href }) => (
                  <a key={icon} href={href} style={{ width: '38px', height: '38px', borderRadius: 'var(--r-sm)', background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-4)', transition: 'all var(--t-fast)', fontSize: '0.85rem' }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'var(--blue-dim)'; e.currentTarget.style.borderColor = 'var(--border-2)'; e.currentTarget.style.color = 'var(--blue-light)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'var(--border-1)'; e.currentTarget.style.color = 'var(--text-4)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                  ><i className={icon} /></a>
                ))}
              </div>
            </div>

            {/* Form */}
            <form className="rv-r" onSubmit={sendForm} style={{ background: 'var(--bg-card)', border: '1px solid var(--border-1)', borderRadius: 'var(--r-xl)', padding: 'var(--space-7)', backdropFilter: 'blur(20px)' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 'var(--space-6)' }}>Send Us an Enquiry</h3>

              {status === 'ok' && (
                <div style={{ padding: '14px 18px', borderRadius: 'var(--r-md)', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', color: 'var(--emerald)', fontSize: '0.87rem', marginBottom: 'var(--space-5)' }}>
                  <i className="fas fa-check-circle" /> Enquiry received! We'll respond within 24 hours.
                </div>
              )}
              {status === 'err' && (
                <div style={{ padding: '14px 18px', borderRadius: 'var(--r-md)', background: 'rgba(244,63,94,0.08)', border: '1px solid rgba(244,63,94,0.3)', color: 'var(--rose)', fontSize: '0.87rem', marginBottom: 'var(--space-5)' }}>
                  <i className="fas fa-exclamation-circle" /> Failed to send. Please email us directly at stonelithiumbatteries@gmail.com.
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
                <div className="form-group"><label>Full Name *</label><input name="name" type="text" placeholder="Rajesh Kumar" required /></div>
                <div className="form-group"><label>Company *</label><input name="company" type="text" placeholder="ABC EV Motors Ltd." required /></div>
                <div className="form-group"><label>Email *</label><input name="email" type="email" placeholder="you@company.com" required /></div>
                <div className="form-group"><label>Phone *</label><input name="phone" type="tel" placeholder="+91 98765 43210" required /></div>
                <div className="form-group">
                  <label>Battery Application</label>
                  <select name="application" value={application} onChange={e => setApplication(e.target.value)}>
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
              <div className="form-group mb-5">
                <label>Message / Requirements *</label>
                <textarea name="message" rows={5} placeholder="Describe your vehicle specs, range requirements, charging infrastructure..." value={message} onChange={e => setMessage(e.target.value)} required />
              </div>
              <button type="submit" className="btn btn-primary submit-btn" style={{ width: '100%', justifyContent: 'center', fontSize: '0.95rem', padding: '15px' }}>
                <i className="fas fa-paper-plane" /> Send Message
              </button>
              <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-4)', marginTop: 'var(--space-4)' }}>
                <i className="fas fa-lock" style={{ marginRight: '5px' }} /> Your information is secure and will never be shared.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Quick Contact Strip */}
      <div style={{ borderTop: '1px solid var(--border-0)', background: 'var(--bg-1)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '1px', background: 'var(--border-0)' }}>
            {[
              { icon: 'fas fa-phone-alt', label: 'Call Us Now', sub: '+91 95053 06561', href: 'tel:+919505306561' },
              { icon: 'fas fa-envelope',  label: 'Email Sales',  sub: 'stonelithiumbatteries@gmail.com', href: 'mailto:stonelithiumbatteries@gmail.com' },
            ].map(({ icon, label, sub, href }) => (
              <a key={label} href={href} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', padding: 'var(--space-6)', background: 'var(--bg-1)', transition: 'background var(--t-fast)' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-2)'}
                onMouseLeave={e => e.currentTarget.style.background = 'var(--bg-1)'}
              >
                <div style={{ width: '44px', height: '44px', borderRadius: 'var(--r-md)', background: 'var(--blue-dim)', border: '1px solid var(--border-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--blue-light)', fontSize: '1rem', flexShrink: 0 }}><i className={icon} /></div>
                <div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-2)', marginBottom: '2px' }}>{label}</div>
                  <div style={{ fontSize: '0.87rem', color: 'var(--text-3)' }}>{sub}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
