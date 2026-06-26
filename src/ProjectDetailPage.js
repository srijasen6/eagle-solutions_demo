import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Calendar, ChevronRight } from 'lucide-react';
import { getProjectBySlug, getAllProjects } from './data';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) return <Navigate to="/" replace />;

  const related = getAllProjects()
    .filter(p => p.categoryKey === project.categoryKey && p.slug !== project.slug)
    .slice(0, 3);

  return (
    <div className="app">
      <Navbar />

      <div className="project-detail">
        <div className="project-detail-hero">
          <img src={project.image} alt={project.name} className="project-detail-hero-img" />
          <div className="project-detail-hero-overlay" />
          <div className="container project-detail-hero-content">
            <Link to="/#projects" className="back-link">
              <ArrowLeft size={16} /> Back to Projects
            </Link>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <span className="project-detail-cat">{project.categoryLabel}</span>
              <h1 className="project-detail-title">{project.name}</h1>
              <div className="project-detail-meta">
                <span><MapPin size={15} /> {project.location}</span>
                <span><Calendar size={15} /> {project.year}</span>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="container project-detail-body">
          <div className="project-detail-grid">
            <div className="project-detail-main">
              <section className="detail-section">
                <h2>Project Overview</h2>
                <p>{project.description}</p>
              </section>

              <section className="detail-section">
                <h2>Scope of Work</h2>
                <ul className="scope-list">
                  {project.scope.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </section>

              {related.length > 0 && (
                <section className="detail-section">
                  <h2>Related Projects</h2>
                  <div className="related-list">
                    {related.map(p => (
                      <Link key={p.slug} to={`/projects/${p.slug}`} className="related-item">
                        <img src={p.image} alt={p.name} />
                        <div>
                          <strong>{p.name}</strong>
                          <span>{p.year}</span>
                        </div>
                        <ChevronRight size={16} />
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </div>

            <aside className="project-detail-sidebar">
              <div className="detail-info-card">
                <h3>Project Details</h3>
                <dl>
                  <dt>Category</dt>
                  <dd>{project.categoryLabel}</dd>
                  <dt>Location</dt>
                  <dd>{project.location}</dd>
                  <dt>Year</dt>
                  <dd>{project.year}</dd>
                  <dt>Delivered by</dt>
                  <dd>Mr. Suman Sen & Team</dd>
                </dl>
                <a href="mailto:eagle.solution.in@gmail.com" className="btn btn-primary detail-cta">
                  Enquire About Similar Work
                </a>
              </div>
            </aside>
          </div>

          <section className="detail-section gallery-section">
            <h2>Project Gallery</h2>
            <div className="detail-gallery">
              {project.images.map((img, i) => (
                <div key={i} className="detail-gallery-item">
                  <img src={img} alt={`${project.name} ${i + 1}`} loading="lazy" />
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}
