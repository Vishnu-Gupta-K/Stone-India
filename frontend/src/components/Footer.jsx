import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const quickLinks = [
  { label: 'Home',         to: '/'              },
  { label: 'About Us',     to: '/about'         },
  { label: 'Products',     to: '/products'      },
  { label: 'Technology',   to: '/technology'    },
  { label: 'Services',     to: '/services'      },
  { label: 'Sustainability', to: '/sustainability' },
  { label: 'Careers',      to: '/careers'       },
  { label: 'Contact',      to: '/contact'       },
];

const products = [
  { label: 'SI-NMC 72V — Flagship Pack',    to: '/products' },
  { label: 'SI-LFP 48V — E-Scooter Pack',   to: '/products' },
  { label: 'SI-NMC 96V — Fleet & Bus Pack', to: '/products' },
  { label: 'SI-BESS 500V — Grid Storage',   to: '/products' },
  { label: 'SI-SSB — Solid State (R&D)',     to: '/products' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="si-footer">
      <div className="footer-inner">
        <div className="footer-grid">

          {/* Brand */}
          <div>
            <Link to="/" className="nav-logo" style={{ marginBottom: 0 }}>
              <div className="nav-logo-badge">SI</div>
              <div className="nav-logo-text">
                <span className="nav-logo-name">Stone India</span>
                <span className="nav-logo-sub">EV Battery Mfg.</span>
              </div>
            </Link>
            <p className="footer-brand-desc">
              India's most advanced EV battery manufacturer. Powering clean mobility with lithium-ion and solid-state cells from our 45-acre GigaFactory in Shamshabad, Hyderabad.
            </p>
            <div className="footer-social">
              {[
                { icon: 'fab fa-linkedin-in', href: '#' },
                { icon: 'fab fa-youtube',     href: '#' },
                { icon: 'fab fa-twitter',     href: '#' },
                { icon: 'fab fa-instagram',   href: '#' },
              ].map(({ icon, href }) => (
                <a key={icon} href={href} className="footer-social-link" target="_blank" rel="noopener noreferrer">
                  <i className={icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <div className="footer-col-title">Quick Links</div>
            <nav className="footer-links">
              {quickLinks.map(({ label, to }) => (
                <Link key={to} to={to} className="footer-link">{label}</Link>
              ))}
            </nav>
          </div>

          {/* Products */}
          <div>
            <div className="footer-col-title">Products</div>
            <nav className="footer-links">
              {products.map(({ label, to }) => (
                <Link key={label} to={to} className="footer-link">{label}</Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <div className="footer-col-title">Contact Us</div>
            {[
              { icon: 'fas fa-map-marker-alt', label: 'Head Office', value: 'Near raviryal Road Shamshabad Hyderabad 501818' },
              { icon: 'fas fa-industry',        label: 'GigaFactory',  value: 'Near raviryal Road Shamshabad Hyderabad 501818' },
              { icon: 'fas fa-phone-alt',       label: 'Phone', value: <><a href="tel:+919505306561">+91 95053 06561</a></> },
              { icon: 'fas fa-envelope',        label: 'Email', value: <><a href="mailto:stonelithiumbatteries@gmail.com">stonelithiumbatteries@gmail.com</a></> },
            ].map(({ icon, label, value }) => (
              <div key={label} className="footer-contact-item">
                <div className="footer-contact-icon"><i className={icon} /></div>
                <div>
                  <div className="footer-contact-label">{label}</div>
                  <div className="footer-contact-value">{value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <span className="footer-copy">© {year} Stone India Pvt. Ltd. All rights reserved.</span>
          <div className="footer-bottom-links">
            <a href="#" className="footer-bottom-link">Privacy Policy</a>
            <a href="#" className="footer-bottom-link">Terms of Use</a>
            <a href="#" className="footer-bottom-link">Sitemap</a>
          </div>
          <div className="footer-badge">
            <i className="fas fa-leaf" style={{ color: '#10B981' }} />
            ISO 9001:2015 · AIS 038 Certified
          </div>
        </div>
      </div>
    </footer>
  );
}
