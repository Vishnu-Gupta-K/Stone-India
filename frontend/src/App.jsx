import React, { createContext, useState, useEffect, useRef, useCallback } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { BackToTop, CookieConsent, SalesContactWidget } from './components/GlobalWidgets';
import './components/GlobalWidgets.css';
import Landing        from './pages/Landing';
import About          from './pages/About';
import Products       from './pages/Products';
import Technology     from './pages/Technology';
import Services       from './pages/Services';
import Contact        from './pages/Contact';
import Careers        from './pages/Careers';
import Sustainability from './pages/Sustainability';
import BatteryViewer  from './pages/BatteryViewer';
import './App.css';

export const ThemeContext = createContext();

export default function App() {
  const location = useLocation();

  /* ── Loading screen ────────────────────────────────────── */
  const [loaded, setLoaded] = useState(true);
  const onLoadDone = () => {};

  /* ── Theme — auto-detect system preference on first load ── */
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('si-theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });

  /* ── Theme transition overlay ─────────────────────────── */
  const overlayRef = useRef(null);

  const applyTheme = (next) => {
    localStorage.setItem('si-theme', next);
    if (next === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  };

  useEffect(() => { applyTheme(theme); }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    const overlay = overlayRef.current;
    if (overlay) {
      overlay.style.background = next === 'light' ? '#faf9f6' : '#08090b';
      overlay.style.clipPath = 'circle(0% at 95% 32px)';
      overlay.style.display = 'block';
      overlay.getBoundingClientRect();
      overlay.style.transition = 'clip-path 0.55s cubic-bezier(.22,1,.36,1)';
      overlay.style.clipPath = 'circle(160% at 95% 32px)';
      overlay.addEventListener('transitionend', () => {
        overlay.style.display = 'none';
        overlay.style.transition = 'none';
      }, { once: true });
    }
    setTheme(next);
    applyTheme(next);
  };

  /* ── Page transition ──────────────────────────────────── */
  const [pageVisible, setPageVisible] = useState(true);

  useEffect(() => {
    setPageVisible(false);
    const t1 = setTimeout(() => {
      window.scrollTo(0, 0);
      setPageVisible(true);
    }, 120);
    return () => clearTimeout(t1);
  }, [location.pathname]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {/* Loading screen — only on first visit per session */}
      {!loaded && <LoadingScreen onDone={onLoadDone} />}

      {/* Theme transition overlay */}
      <div
        ref={overlayRef}
        style={{
          position: 'fixed', inset: 0, zIndex: 9998,
          display: 'none', pointerEvents: 'none',
        }}
      />

      <div style={{ minHeight: '100vh', background: 'var(--bg-0)', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <main
          style={{
            flex: 1,
            opacity: pageVisible ? 1 : 0,
            transform: pageVisible ? 'translateY(0)' : 'translateY(8px)',
            transition: 'opacity 0.2s ease, transform 0.2s ease',
          }}
        >
          <Routes>
            <Route path="/"               element={<Landing />} />
            <Route path="/about"          element={<About />} />
            <Route path="/products"       element={<Products />} />
            <Route path="/technology"     element={<Technology />} />
            <Route path="/services"       element={<Services />} />
            <Route path="/sustainability" element={<Sustainability />} />
            <Route path="/careers"        element={<Careers />} />
            <Route path="/contact"         element={<Contact />} />
            <Route path="/battery-viewer"  element={<BatteryViewer />} />
          </Routes>
        </main>
        <Footer />
      </div>

      {/* ── Global persistent widgets ─── */}
      <BackToTop />

      <SalesContactWidget />
      <CookieConsent />
    </ThemeContext.Provider>
  );
}
