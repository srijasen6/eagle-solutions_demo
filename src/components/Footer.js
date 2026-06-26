import React from 'react';
import { LOGO } from '../data';

const navItems = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer({ onNavigate }) {
  const handleNav = (id) => {
    if (onNavigate) onNavigate(id);
    else window.location.href = `/#${id}`;
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <img src={LOGO} alt="Eagle Solutions" className="footer-logo" />
              <span className="footer-brand-name">Eagle Solutions</span>
            </div>
            <p className="footer-desc">
              Turnkey civil, electrical, and interior construction solutions.
              Building excellence across North India since 2018.
            </p>
          </div>

          <div>
            <div className="footer-heading">Quick Links</div>
            <ul className="footer-links">
              {navItems.map(item => (
                <li key={item.id}>
                  <button onClick={() => handleNav(item.id)}>{item.label}</button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer-heading">Contact</div>
            <ul className="footer-links">
              <li><a href="tel:8178167467" className="footer-link-a">8178167467</a></li>
              <li><a href="mailto:eagle.solution.in@gmail.com" className="footer-link-a">eagle.solution.in@gmail.com</a></li>
              <li><span className="footer-link-text">Ghaziabad, UP</span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Eagle Solutions. All rights reserved.</span>
          <span>GST: Delhi · Haryana · Bihar</span>
        </div>
      </div>
    </footer>
  );
}
