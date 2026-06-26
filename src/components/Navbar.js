import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { LOGO } from '../data';

const navItems = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ active }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id) => {
    setOpen(false);
    if (isHome) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(`/#${id}`);
    }
  };

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand" onClick={() => setOpen(false)}>
          <img src={LOGO} alt="Eagle Solutions" className="navbar-logo" />
          <div className="navbar-name">
            <strong>Eagle Solutions</strong>
            <span>Turnkey Civil & Interior</span>
          </div>
        </Link>

        <div className="navbar-links">
          {navItems.map(item => (
            <button key={item.id} className={`nav-link ${isHome && active === item.id ? 'active' : ''}`} onClick={() => go(item.id)}>
              {item.label}
            </button>
          ))}
          <button className="btn btn-primary nav-cta" onClick={() => go('contact')}>
            Get a Quote
          </button>
        </div>

        <button className="hamburger" onClick={() => setOpen(o => !o)} aria-label="Menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div className={`mobile-menu ${open ? 'open' : ''}`}>
        {navItems.map(item => (
          <button key={item.id} className="nav-link" onClick={() => go(item.id)}>{item.label}</button>
        ))}
        <button className="btn btn-primary" onClick={() => go('contact')}>Get a Quote</button>
      </div>
    </header>
  );
}
