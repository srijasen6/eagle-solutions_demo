import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Building2, Factory, GraduationCap, TrainFront, Sofa, Home,
  Zap, HardHat, Ruler, ClipboardList, Paintbrush,
  Phone, Mail, MapPin, ArrowRight, ChevronRight,
} from 'lucide-react';
import {
  projects, services, featuredProjects, milestones, stats,
  HERO_IMAGE, projectCategoryOrder,
} from './data';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const iconMap = {
  Building2, Factory, GraduationCap, TrainFront, Sofa, Home,
  Zap, HardHat, Ruler, ClipboardList, Paintbrush,
};

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5 },
};

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

function ServiceIcon({ name }) {
  const Icon = iconMap[name] || Building2;
  return <Icon size={22} strokeWidth={1.75} />;
}

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="container hero-grid">
        <motion.div className="hero-content" {...fadeUp}>
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Est. 2018 · Delhi NCR · GST Registered
          </div>

          <h1 className="hero-title">
            Turnkey Construction &<br /><em>Interior Solutions</em>
          </h1>

          <p className="hero-text">
            Integrated civil, electrical, and interior engineering for government utilities,
            institutional campuses, industrial facilities, and premium residences across North India.
          </p>

          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => scrollTo('projects')}>
              View Our Work <ArrowRight size={16} />
            </button>
            <button className="btn btn-outline" onClick={() => scrollTo('contact')}>
              Contact Us
            </button>
          </div>

          <div className="hero-stats">
            {[['28+', 'Years Experience'], ['50+', 'Projects'], ['6', 'Sectors']].map(([n, l]) => (
              <div key={l}>
                <span className="hero-stat-num">{n}</span>
                <span className="hero-stat-label">{l}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div className="hero-visual" {...fadeUp} transition={{ delay: 0.15 }}>
          <div className="hero-image-wrap">
            <img src={HERO_IMAGE} alt="Eagle Solutions — Construction & Interior Projects" className="hero-image" />
            <div className="hero-image-accent">
              <strong>Turnkey Solutions</strong>
              <span>Civil · Electrical · Interior</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="about-grid">
          <motion.div className="about-text" {...fadeUp}>
            <span className="section-label">About Us</span>
            <h2 className="section-title">Professionally Managed. Fully Equipped.</h2>
            <p>
              Eagle Solutions provides turnkey solutions in civil, electrical, and associated
              construction for core sectors, government utilities, telecom, institutional, and
              residential clients across North India.
            </p>
            <p>
              Founded in 2018 under the leadership of <strong>Mr. Suman Sen</strong> — a construction
              professional with over 28 years of experience through SLS Buildwell Pvt. Ltd. and
              Sigma Generator Pvt. Ltd. — we deliver seamless project execution from design to handover.
            </p>
            <div className="about-badges">
              {['GST Registered – Delhi, Haryana & Bihar', 'PF Registered – Delhi', 'Proprietor: Suman Sen'].map(b => (
                <span key={b} className="badge">{b}</span>
              ))}
            </div>
          </motion.div>

          <motion.div {...fadeUp} transition={{ delay: 0.1 }}>
            <div className="about-image-wrap">
              <img src="/images/page6_Image68_25.jpg" alt="TUV-SUD Testing Lab, Mundka" className="about-image" />
            </div>
            <div className="timeline">
              {milestones.map((item, i) => (
                <div key={i} className="timeline-item">
                  <span className="tl-year">{item.year}</span>
                  <span className="tl-dot" />
                  <span className="tl-event">{item.event}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="section services-section">
      <div className="container">
        <motion.div className="section-header centered" {...fadeUp}>
          <span className="section-label">Our Services</span>
          <h2 className="section-title">Full-Spectrum Construction</h2>
          <p className="section-desc">
            From structural steel to premium interiors — integrated engineering
            and project management under one roof.
          </p>
        </motion.div>

        <div className="services-grid">
          {services.map((svc, i) => (
            <motion.div key={i} className="service-card" {...fadeUp} transition={{ delay: i * 0.06 }}>
              <div className="svc-icon-wrap"><ServiceIcon name={svc.icon} /></div>
              <h3 className="svc-title">{svc.title}</h3>
              <p className="svc-desc">{svc.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Featured() {
  return (
    <section className="section featured-section">
      <div className="container">
        <motion.div className="section-header" {...fadeUp}>
          <span className="section-label">Portfolio Highlights</span>
          <h2 className="section-title">Selected Projects</h2>
          <p className="section-desc">
            A snapshot of work delivered across infrastructure, industrial, institutional, and interior sectors.
          </p>
        </motion.div>

        <div className="featured-grid">
          {featuredProjects.map((p, i) => (
            <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.06 }}>
              <Link to={`/projects/${p.slug}`} className="featured-card">
                <div className="featured-img-wrap">
                  <img src={p.image} alt={p.title} className="featured-img" loading="lazy" />
                  <span className="featured-cat">{p.category}</span>
                </div>
                <div className="featured-body">
                  <div className="featured-title">{p.title}</div>
                  <div className="featured-meta">
                    <span>{p.location}</span>
                    <span>{p.year}</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const categories = projectCategoryOrder.map((key) => [key, projects[key]]);
  const [active, setActive] = useState('residential_int');
  const current = projects[active];

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <motion.div className="section-header centered" {...fadeUp}>
          <span className="section-label">Our Work</span>
          <h2 className="section-title">Projects Delivered</h2>
          <p className="section-desc">
            Over 50 projects executed and handed over across residential, industrial,
            institutional, infrastructure, and interior disciplines.
          </p>
        </motion.div>

        <div className="cat-tabs">
          {categories.map(([key, cat]) => {
            const Icon = iconMap[cat.icon] || Building2;
            return (
              <button key={key} className={`cat-tab ${active === key ? 'active' : ''}`} onClick={() => setActive(key)}>
                <Icon size={15} />
                {cat.label}
              </button>
            );
          })}
        </div>

        <motion.div className="project-gallery" key={active}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
          {current.items.map((p) => (
            <Link key={p.slug} to={`/projects/${p.slug}`} className="project-card">
              {p.image && <img src={p.image} alt={p.name} className="project-card-img" loading="lazy" />}
              <div className="project-card-body">
                <div className="project-card-name">{p.name}</div>
                <div className="project-card-loc">{p.location}</div>
                <div className="project-card-footer">
                  <span className="project-card-year">{p.year}</span>
                  <span className="project-card-link">View details <ChevronRight size={14} /></span>
                </div>
              </div>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function CountUp({ target, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting && !started) setStarted(true); }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = Math.ceil(target / 40);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(start);
    }, 30);
    return () => clearInterval(timer);
  }, [started, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

function Stats() {
  return (
    <section id="stats" className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {stats.map((m, i) => (
            <motion.div key={i} className="stat-item" {...fadeUp} transition={{ delay: i * 0.1 }}>
              <div className="stat-number">
                <CountUp target={m.num} suffix={m.suffix} />
              </div>
              <div className="stat-label">{m.label}</div>
              <div className="stat-sub">{m.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const contacts = [
    { icon: Phone, label: 'Phone', value: '8178167467 / 9810878141', href: 'tel:8178167467' },
    { icon: Mail, label: 'Email', value: 'eagle.solution.in@gmail.com', href: 'mailto:eagle.solution.in@gmail.com' },
    { icon: MapPin, label: 'Office', value: '', href: '#' },
    { icon: Home, label: 'Registered Office', value: '266, Galib Apartment, Parwana Road, Pitampura, Delhi – 110034', href: '#' },
  ];

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <motion.div className="section-header centered" {...fadeUp}>
          <span className="section-label">Contact</span>
          <h2 className="section-title">Let's Discuss Your Project</h2>
          <p className="section-desc">
            Ready to start? Reach out for turnkey construction and interior solutions across North India.
          </p>
        </motion.div>

        <div className="contact-grid">
          {contacts.map((c, i) => (
            <motion.a key={i} href={c.href} className="contact-card" {...fadeUp} transition={{ delay: i * 0.08 }}>
              <div className="contact-icon-wrap"><c.icon size={20} /></div>
              <div>
                <div className="contact-label">{c.label}</div>
                {c.value ? <div className="contact-value">{c.value}</div> : null}
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div className="contact-cta" {...fadeUp}>
          <p>We deliver integrated engineering projects — civil, electrical, PHS, and structural steel — under one team.</p>
          <a href="mailto:eagle.solution.in@gmail.com" className="btn btn-white">
            Send Us a Message <ChevronRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id); });
    }, { threshold: 0.35 });
    ['hero', 'about', 'services', 'projects', 'stats', 'contact'].forEach(id => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <div className="app">
      <Navbar active={activeSection} />
      <Hero />
      <About />
      <Services />
      <Featured />
      <Projects />
      <Stats />
      <Contact />
      <Footer onNavigate={scrollTo} />
    </div>
  );
}
