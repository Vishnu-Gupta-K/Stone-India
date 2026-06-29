import React, { useState, useEffect } from 'react';

/* ════════════════ LOADING SCREEN ════════════════ */
export function LoadingScreen({ onDone }) {
  const [pct, setPct] = useState(0);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const steps = [20, 45, 70, 90, 100];
    let i = 0;
    const iv = setInterval(() => {
      if (i < steps.length) { setPct(steps[i]); i++; }
      else {
        clearInterval(iv);
        setTimeout(() => { setFade(true); setTimeout(onDone, 500); }, 300);
      }
    }, 220);
    return () => clearInterval(iv);
  }, [onDone]);

  return (
    <div className={`ls-wrap${fade ? ' fade-out' : ''}`}>
      <div className="ls-inner">
        <div className="ls-logo">
          <div className="ls-logo-badge">SI</div>
          <div className="ls-logo-text">
            <span className="ls-logo-name">Stone India</span>
            <span className="ls-logo-sub">EV Battery Manufacturing</span>
          </div>
        </div>
        <div className="ls-bar-wrap">
          <div className="ls-bar" style={{ width: `${pct}%` }} />
        </div>
        <div className="ls-pct">{pct}%</div>
        <div className="ls-msg">
          {pct < 40  ? 'Initialising systems…'
           : pct < 80 ? 'Loading battery data…'
           : pct < 100 ? 'Almost ready…'
           : 'Welcome to Stone India ✓'}
        </div>
      </div>
      <div className="ls-bg-glow" />
    </div>
  );
}

/* ════════════════ BACK TO TOP ════════════════════ */
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [pct,     setPct]     = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const p  = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100;
      setVisible(el.scrollTop > 300);
      setPct(Math.min(100, p));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const r  = 18;
  const c  = 2 * Math.PI * r;
  const da = c - (pct / 100) * c;

  return (
    <button
      className={`btt-btn${visible ? ' visible' : ''}`}
      onClick={goTop}
      aria-label="Back to top"
    >
      <svg className="btt-ring" viewBox="0 0 44 44">
        <circle cx="22" cy="22" r={r} fill="none" stroke="rgba(184,142,76,0.15)" strokeWidth="3" />
        <circle
          cx="22" cy="22" r={r} fill="none"
          stroke="url(#bttGrad)"
          strokeWidth="3"
          strokeDasharray={c}
          strokeDashoffset={da}
          strokeLinecap="round"
          transform="rotate(-90 22 22)"
          style={{ transition: 'stroke-dashoffset 0.2s linear' }}
        />
        <defs>
          <linearGradient id="bttGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#b88e4c" />
            <stop offset="100%" stopColor="#c57b57" />
          </linearGradient>
        </defs>
      </svg>
      <i className="fas fa-chevron-up btt-icon" />
    </button>
  );
}

/* ════════════════ COOKIE CONSENT ════════════════ */
export function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('si-cookies')) {
      setTimeout(() => setShow(true), 1500);
    }
  }, []);

  const accept = () => { localStorage.setItem('si-cookies', 'accepted'); setShow(false); };
  const decline= () => { localStorage.setItem('si-cookies', 'declined'); setShow(false); };

  if (!show) return null;

  return (
    <div className="cookie-bar">
      <div className="cookie-inner">
        <i className="fas fa-cookie-bite cookie-icon" />
        <p className="cookie-text">
          We use cookies to improve your experience and analyse site traffic.
          <a href="/privacy" className="cookie-link"> View our Privacy Policy</a>
        </p>
        <div className="cookie-btns">
          <button className="btn btn-ghost btn-sm" onClick={decline}>Decline</button>
          <button className="btn btn-primary btn-sm" onClick={accept}>Accept All</button>
        </div>
      </div>
    </div>
  );
}

/* ════════════════ B2B SALES & SUPPORT WIDGET ═════════════ */
export function SalesContactWidget() {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', company: '', phone: '', message: '' });
  const [status, setStatus] = useState(null); // 'submitting', 'success', 'error'
  const [errorMsg, setErrorMsg] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setErrorMsg('Please fill in Name, Email, and Message.');
      return;
    }
    setStatus('submitting');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          application: 'B2B Floating Widget Inquiry',
          volume: 'Commercial OEM Supply'
        })
      });
      const result = await response.json();
      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', company: '', phone: '', message: '' });
      } else {
        setStatus('error');
        setErrorMsg(result.error || 'Failed to submit inquiry.');
      }
    } catch (err) {
      console.error('Inquiry submit error:', err);
      setStatus('error');
      setErrorMsg('Network error. Please try calling or emailing us.');
    }
  };

  return (
    <>
      {/* Trigger: Technical B2B Support Badge */}
      <button
        className={`sales-widget-trigger${open ? ' open' : ''}`}
        onClick={() => setOpen(o => !o)}
        aria-label="Open sales support"
      >
        <i className={`fas fa-${open ? 'times' : 'headset'}`} style={{ marginRight: '6px' }} />
        <span>{!open ? 'CONTACT SALES' : 'CLOSE'}</span>
      </button>

      {/* Floating B2B Action Window */}
      {open && (
        <div className="sales-widget-window">
          {/* Header */}
          <div className="sales-widget-header">
            <div className="sales-widget-status-dot" />
            <div>
              <div className="sales-widget-title">Stone India B2B Support</div>
              <div className="sales-widget-sub">EV Battery Manufacturing · Shamshabad</div>
            </div>
            <button className="sales-widget-close" onClick={() => setOpen(false)}>
              <i className="fas fa-times" />
            </button>
          </div>

          {/* Quick Contact Info */}
          <div className="sales-widget-info-bar">
            <a href="tel:+919505306561" className="sales-info-item">
              <i className="fas fa-phone-alt" /> Call Support
            </a>
            <a href="mailto:stonelithiumbatteries@gmail.com" className="sales-info-item">
              <i className="fas fa-envelope" /> Email Engineering
            </a>
          </div>

          {/* Inline Form */}
          <div className="sales-widget-body">
            {status === 'success' ? (
              <div className="sales-success-state">
                <i className="fas fa-check-circle" style={{ fontSize: '1.8rem', color: 'var(--cyan)', marginBottom: '12px' }} />
                <h4>Inquiry Received</h4>
                <p>Our battery engineers will review your specs and respond within 24 business hours.</p>
                <button className="btn btn-outline btn-sm" style={{ marginTop: '14px', width: '100%' }} onClick={() => setStatus(null)}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="sales-widget-form">
                <div style={{ fontSize: '0.75rem', color: 'var(--text-3)', marginBottom: '12px', fontFamily: 'var(--font-mono)' }}>
                  ◈ QUICK TECHNICAL INQUIRY
                </div>
                <div className="sales-form-row">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Full Name *"
                    required
                    disabled={status === 'submitting'}
                  />
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="Company"
                    disabled={status === 'submitting'}
                  />
                </div>
                <div className="sales-form-row">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Email *"
                    required
                    disabled={status === 'submitting'}
                  />
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Phone"
                    disabled={status === 'submitting'}
                  />
                </div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Battery specs / message * (e.g. 72V, 100Ah, e-rickshaw application)"
                  rows="3"
                  required
                  disabled={status === 'submitting'}
                />

                {status === 'error' && (
                  <div className="sales-widget-error">
                    <i className="fas fa-exclamation-triangle" style={{ marginRight: '6px' }} />
                    {errorMsg}
                  </div>
                )}

                <button type="submit" className="btn btn-primary btn-sm" style={{ width: '100%', marginTop: '8px' }} disabled={status === 'submitting'}>
                  {status === 'submitting' ? (
                    <>
                      <i className="fas fa-spinner fa-spin" style={{ marginRight: '6px' }} />
                      Sending Specs...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-paper-plane" style={{ marginRight: '6px' }} />
                      Send Specifications
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Footer */}
          <div className="sales-widget-footer">
            <span>Direct Response Guarantee · Mon - Sat: 9 AM - 6 PM</span>
          </div>
        </div>
      )}
    </>
  );
}
