import React, { useState, useEffect, useRef, useContext, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ThemeContext } from '../App';
import './Navbar.css';

const navLinks = [
  { label: 'Home',           to: '/'              },
  { label: 'About',          to: '/about'         },
  { label: 'Products',       to: '/products'      },
  { label: 'Technology',     to: '/technology'    },
  { label: 'Services',       to: '/services'      },
  { label: 'Sustainability', to: '/sustainability' },
  { label: 'Careers',        to: '/careers'       },
  { label: '⬡ 3D Viewer',   to: '/battery-viewer' },
];

/* ─── Command Palette entries ─────────────────────────────── */
const cmdItems = [
  { icon: 'fas fa-home',         label: 'Home',                to: '/' },
  { icon: 'fas fa-building',     label: 'About Stone India',   to: '/about' },
  { icon: 'fas fa-battery-full', label: 'Battery Products',    to: '/products' },
  { icon: 'fas fa-microchip',    label: 'Our Technology',      to: '/technology' },
  { icon: 'fas fa-cogs',         label: 'Services',            to: '/services' },
  { icon: 'fas fa-leaf',         label: 'Sustainability',      to: '/sustainability' },
  { icon: 'fas fa-briefcase',    label: 'Careers',             to: '/careers' },
  { icon: 'fas fa-envelope',     label: 'Contact / Quote',     to: '/contact' },
  { icon: 'fas fa-bolt',         label: 'SI-NMC 72V Flagship', to: '/products' },
  { icon: 'fas fa-bolt',         label: 'SI-LFP 48V Scooter',  to: '/products' },
  { icon: 'fas fa-industry',     label: 'SI-BESS Grid System', to: '/products' },
  { icon: 'fas fa-flask',        label: 'Solid-State R&D',     to: '/products' },
  { icon: 'fas fa-map-marker-alt', label: 'Visit GigaFactory — Hyderabad',   to: '/about' },
  { icon: 'fas fa-cube',           label: '3D Battery Viewer — Interactive', to: '/battery-viewer' },
];

export default function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const location  = useLocation();
  const navigate  = useNavigate();
  const [scrolled,    setScrolled]    = useState(false);
  const [menuOpen,    setMenuOpen]    = useState(false);
  const [scrollPct,   setScrollPct]   = useState(0);
  const [bannerOpen,  setBannerOpen]  = useState(true);
  const [cmdOpen,     setCmdOpen]     = useState(false);
  const [cmdQuery,    setCmdQuery]    = useState('');
  const [cmdIdx,      setCmdIdx]      = useState(0);
  const cmdInputRef   = useRef(null);
  const cmdListRef    = useRef(null);

  /* ── Scroll + progress ─────────────────────────────────── */
  useEffect(() => {
    const onScroll = () => {
      const el  = document.documentElement;
      const pct = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100;
      setScrolled(window.scrollY > 60);
      setScrollPct(Math.min(100, Math.max(0, pct)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── Close menu on route change ────────────────────────── */
  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  /* ── Command palette keyboard shortcut ─────────────────── */
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCmdOpen(o => !o);
        setCmdQuery('');
        setCmdIdx(0);
      }
      if (e.key === 'Escape') setCmdOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  /* ── Focus input when palette opens ───────────────────── */
  useEffect(() => {
    if (cmdOpen) {
      setTimeout(() => cmdInputRef.current?.focus(), 30);
    }
  }, [cmdOpen]);

  /* ── Filtered cmd items ────────────────────────────────── */
  const filteredCmd = cmdQuery.trim()
    ? cmdItems.filter(i => i.label.toLowerCase().includes(cmdQuery.toLowerCase()))
    : cmdItems;

  /* ── Cmd palette keyboard navigation ──────────────────── */
  const onCmdKey = useCallback((e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setCmdIdx(i => Math.min(i + 1, filteredCmd.length - 1)); }
    if (e.key === 'ArrowUp')   { e.preventDefault(); setCmdIdx(i => Math.max(i - 1, 0)); }
    if (e.key === 'Enter') {
      e.preventDefault();
      const item = filteredCmd[cmdIdx];
      if (item) { navigate(item.to); setCmdOpen(false); }
    }
  }, [filteredCmd, cmdIdx, navigate]);

  /* ── Scroll active cmd item into view ─────────────────── */
  useEffect(() => {
    const el = cmdListRef.current?.children[cmdIdx];
    el?.scrollIntoView({ block: 'nearest' });
  }, [cmdIdx]);

  /* ── Reset idx when query changes ─────────────────────── */
  useEffect(() => { setCmdIdx(0); }, [cmdQuery]);

  return (
    <>
      {/* ── Announcement Banner ───────────────────────────── */}
      {bannerOpen && (
        <div className="nav-banner">
          <div className="nav-banner-inner">
            <i className="fas fa-flask" />
            <span>
              <strong>SI-SSB Solid-State Pilot 2026</strong> — 450+ Wh/kg next-gen battery program.
              <Link to="/products" className="nav-banner-link"> Join the OEM Waitlist →</Link>
            </span>
            <button className="nav-banner-close" onClick={() => setBannerOpen(false)} aria-label="Dismiss">
              <i className="fas fa-times" />
            </button>
          </div>
        </div>
      )}

      {/* ── Main Navbar ──────────────────────────────────── */}
      <nav className={`si-navbar${scrolled ? ' scrolled' : ''}${bannerOpen ? ' with-banner' : ''}`}>
        {/* Scroll progress bar */}
        <div className="nav-progress" style={{ width: `${scrollPct}%` }} />

        <div className="nav-inner">
          {/* Logo */}
          <Link to="/" className="nav-logo">
            <div className="nav-logo-badge">SI</div>
            <div className="nav-logo-text">
              <span className="nav-logo-name">Stone India</span>
              <span className="nav-logo-sub">EV Battery Mfg.</span>
            </div>
          </Link>

          {/* Desktop Links */}
          <ul className="nav-links">
            {navLinks.map(({ label, to }) => (
              <li key={to}>
                <Link
                  to={to}
                  className={`nav-link${location.pathname === to ? ' active' : ''}`}
                >
                  {label}
                  {location.pathname === to && <span className="nav-link-dot" />}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop Actions */}
          <div className="nav-actions">
            {/* Search shortcut */}
            <button
              className="nav-search-btn"
              onClick={() => { setCmdOpen(true); setCmdQuery(''); }}
              aria-label="Open search (Ctrl+K)"
              title="Quick search (Ctrl+K)"
            >
              <i className="fas fa-search" />
              <span className="nav-search-kbd">⌘K</span>
            </button>

            <button
              className="nav-theme-btn"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              <i className={theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon'} />
            </button>

            <Link to="/contact" className="nav-cta">Get a Quote</Link>
          </div>

          {/* Hamburger */}
          <button
            className={`nav-hamburger${menuOpen ? ' open' : ''}`}
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* ── Mobile Menu ──────────────────────────────────── */}
      <div className={`nav-mobile-menu${menuOpen ? ' open' : ''}${bannerOpen ? ' with-banner' : ''}`}>
        {navLinks.map(({ label, to }) => (
          <Link
            key={to}
            to={to}
            className={`nav-mobile-link${location.pathname === to ? ' active' : ''}`}
          >
            {label}
          </Link>
        ))}
        <Link to="/contact" className="nav-mobile-cta">Get a Quote →</Link>
      </div>

      {/* ── Command Palette ───────────────────────────────── */}
      {cmdOpen && (
        <div className="cmd-backdrop" onClick={() => setCmdOpen(false)}>
          <div className="cmd-palette" onClick={e => e.stopPropagation()}>
            <div className="cmd-header">
              <i className="fas fa-search cmd-search-icon" />
              <input
                ref={cmdInputRef}
                className="cmd-input"
                placeholder="Search pages, products, sections…"
                value={cmdQuery}
                onChange={e => setCmdQuery(e.target.value)}
                onKeyDown={onCmdKey}
              />
              <kbd className="cmd-esc" onClick={() => setCmdOpen(false)}>ESC</kbd>
            </div>
            <ul className="cmd-list" ref={cmdListRef}>
              {filteredCmd.length > 0 ? filteredCmd.map((item, i) => (
                <li
                  key={i}
                  className={`cmd-item${i === cmdIdx ? ' active' : ''}`}
                  onClick={() => { navigate(item.to); setCmdOpen(false); }}
                  onMouseEnter={() => setCmdIdx(i)}
                >
                  <i className={`${item.icon} cmd-item-icon`} />
                  <span>{item.label}</span>
                  <i className="fas fa-arrow-right cmd-item-arrow" />
                </li>
              )) : (
                <li className="cmd-empty">
                  <i className="fas fa-search" /> No results for "<strong>{cmdQuery}</strong>"
                </li>
              )}
            </ul>
            <div className="cmd-footer">
              <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
              <span><kbd>↵</kbd> open</span>
              <span><kbd>ESC</kbd> close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
