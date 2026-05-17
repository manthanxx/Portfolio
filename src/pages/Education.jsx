import React from 'react';
import { FiCalendar, FiMapPin, FiAward, FiArrowRight } from 'react-icons/fi';

const Education = () => {
  const education = [
    {
      degree: "Diploma in Information Technology",
      institution: "UPL University of Sustainable Technology",
      location: "Ankleshwar, Bharuch, Gujarat, India",
      duration: "2023 - 2026",
      description: "Currently in 5th Semester. Specialized in Software Engineering with focus on web development and database management.",
      gpa: "6/10",
    }
  ];

  return (
    <div className="section" style={{ paddingTop: 'calc(var(--nav-height) + 48px)' }}>
      {/* Section Header */}
      <div className="section-header fade-in">
        <h1 className="section-title">Education</h1>
        <p className="section-subtitle">
          My academic journey that shapes my expertise
        </p>
      </div>

      {/* Timeline */}
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <div className="timeline fade-in fade-in-delay-1">
          {education.map((edu, index) => (
            <div key={index} className="timeline-item">
              <h3>{edu.degree}</h3>
              <div className="institution">{edu.institution}</div>
              
              <div className="meta">
                <span>
                  <FiCalendar style={{ width: 14, height: 14 }} />
                  {edu.duration}
                </span>
                <span>
                  <FiMapPin style={{ width: 14, height: 14 }} />
                  {edu.location}
                </span>
                <span style={{ color: '#22c55e' }}>
                  <FiAward style={{ width: 14, height: 14 }} />
                  GPA: {edu.gpa}
                </span>
              </div>
              
              <p className="description">{edu.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="cta-block fade-in fade-in-delay-2">
        <h3>Continuous Learning</h3>
        <p>
          I believe in the power of continuous learning and staying updated 
          with the latest technologies and industry best practices.
        </p>
        <a href="/projects" className="btn-primary" style={{ display: 'inline-flex' }}>
          <span>View My Projects</span>
          <FiArrowRight />
        </a>
      </div>
    </div>
  );
};

export default Education;