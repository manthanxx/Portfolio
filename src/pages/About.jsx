import React from 'react';
import { FiDownload, FiArrowRight } from 'react-icons/fi';
import Img from '../assets/mypic.jpg';

const About = () => {
  return (
    <div className="section" style={{ paddingTop: 'calc(var(--nav-height) + 48px)' }}>
      {/* Section Header */}
      <div className="section-header fade-in">
        <h1 className="section-title">About Me</h1>
        <p className="section-subtitle">
          Building mobile apps and websites with modern technologies
        </p>
      </div>

      {/* About Grid */}
      <div className="about-grid fade-in fade-in-delay-1">
        {/* Image */}
        <div className="about-image-wrapper">
          <img src={Img} alt="Manthan Nirmal" />
        </div>

        {/* Content */}
        <div className="about-content">
          <h2>
            Hi, I'm <span className="accent-name">Manthan Nirmal</span>
          </h2>
          <p style={{ marginTop: 16 }}>
            I'm a <strong>Full Stack & Mobile App Developer</strong> who builds 
            Android apps, iOS apps, and modern websites. I work with technologies 
            like React, React Native, Flutter, Node.js, and Firebase to deliver 
            polished, production-ready products.
          </p>
          <p>
            Whether it's a cross-platform mobile app or a responsive web application, 
            I focus on clean UI, smooth performance, and solving real problems. 
            I'm always exploring new tools and frameworks to stay sharp and build better.
          </p>

          {/* Stats */}
          <div className="about-stats">
            <div className="about-stat">
              <div className="number">3+</div>
              <div className="label">Projects Built</div>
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
              href="https://drive.google.com/uc?export=download&id=1DB_cCNp-8wyq81PL25RU62H4pKKo0UQp"
              download
              className="btn-primary"
              style={{ fontSize: '0.88rem', padding: '12px 28px' }}
            >
              <FiDownload />
              <span>Download CV</span>
            </a>
            <a
              href="/projects"
              className="btn-secondary"
              style={{ fontSize: '0.88rem', padding: '12px 28px' }}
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