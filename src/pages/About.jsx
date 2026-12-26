import React from 'react';
import { FiDownload, FiArrowRight } from 'react-icons/fi';
import profilePhoto from '../assets/pic.jpg';

const About = () => {
  return (
    <div className="section" style={{ paddingTop: 'calc(var(--nav-height) + 48px)' }}>
      {/* Section Header */}
      <div className="section-header fade-in">
        <h1 className="section-title">About Me</h1>
        <p className="section-subtitle">
          Full-stack and mobile development focused on practical, thoughtfully crafted products.
        </p>
      </div>

      {/* About Grid */}
      <div className="about-grid fade-in fade-in-delay-1">
        {/* Image */}
        <div className="about-image-wrapper">
          <img src={profilePhoto} alt="Manthan Nirmal" />
        </div>

        {/* Content */}
        <div className="about-content">
          <h2>
            Hi, I'm <span className="accent-name">Manthan Nirmal</span>
          </h2>
          <p style={{ marginTop: 16 }}>
            I'm a <strong>full-stack and mobile app developer</strong> who turns ideas
            into thoughtful, reliable digital products. I build cross-platform apps
            with Flutter and web experiences with React, Node.js, and Firebase, bringing
            projects to life with cloud services and AI integrations.
          </p>
          <p>
            My recent work includes billing software for my family's business, Guidance
            Mate—my diploma final-year project—and Battle League, an online gaming
            tournament startup concept. I care about intuitive user experiences,
            maintainable code, and clear collaboration, and I'm eager to contribute to
            a team building products with real impact.
          </p>

          {/* Stats */}
          <div className="about-stats">
            <div className="about-stat">
              <div className="number">6</div>
              <div className="label">Projects Featured</div>
            </div>
            <div className="about-stat">
              <div className="number">10+</div>
              <div className="label">Technologies</div>
            </div>
            <div className="about-stat">
              <div className="number">3+</div>
              <div className="label">Years Learning</div>
            </div>
          </div>

          {/* Buttons */}
          <div style={{ display: 'flex', gap: 12, marginTop: 32 }}>
            <a
              href="/Manthan%20CV.pdf"
              download
              className="btn-primary"
              style={{ fontSize: '0.85rem', padding: '10px 24px', borderRadius: '8px', background: 'var(--color-text)', color: 'var(--color-bg)' }}
            >
              <FiDownload />
              <span>Download CV</span>
            </a>
            <a
              href="/projects"
              className="btn-secondary"
              style={{ fontSize: '0.85rem', padding: '10px 24px', borderRadius: '8px' }}
            >
              <span>View Projects</span>
              <FiArrowRight />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;