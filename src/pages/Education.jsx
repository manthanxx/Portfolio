import React from 'react';
import { FiCalendar, FiMapPin, FiAward, FiArrowRight } from 'react-icons/fi';

const Education = () => {
  const education = [
    {
      degree: "Bachelor of Technology in Information Technology &  Engineering (Pursuing)",
      institution: "PP Savani University",
      location: "Surat, Gujarat, India",
      duration: "2026 - 2029",
      description: "Currently pursuing my Bachelor's degree in Information Technology & Engineering. Focused on Full Stack Software development, AI and Cloud Computing.",
      gpa: "7.17/10",
    },
    {
      degree: "Diploma in Information Technology",
      institution: "UPL University of Sustainable Technology",
      location: "Ankleshwar, Bharuch, Gujarat, India",
      duration: "2023 - 2026",
      description: "Completed my diploma in Information Technology. Specialized in Software Engineering with focus on web development and database management.",
      gpa: "",
    },
  ];

  const experience = [
    {
      role: "Full Stack Web Development Intern",
      organization: "Grras Solution Pvt. Ltd.",
      location: "Ahmedabad, Gujarat, India",
      description: "Completed a full-stack web development internship, gaining practical experience building web applications.",
    },
  ];

  return (
    <div className="section" style={{ paddingTop: 'calc(var(--nav-height) + 48px)' }}>
      {/* Section Header */}
      <div className="section-header fade-in">
        <h1 className="section-title">Education</h1>
        <p className="section-subtitle">
          My academic journey and qualifications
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
                {edu.duration && (
                  <span>
                    <FiCalendar style={{ width: 14, height: 14 }} />
                    {edu.duration}
                  </span>
                )}
                {edu.location && (
                  <span>
                    <FiMapPin style={{ width: 14, height: 14 }} />
                    {edu.location}
                  </span>
                )}
                {edu.gpa && (
                  <span style={{ color: '#1ca24d' }}>
                    <FiAward style={{ width: 14, height: 14 }} />
                    GPA: {edu.gpa}
                  </span>
                )}
              </div>
              <p className="description">{edu.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="section-header fade-in" style={{ marginTop: 64 }}>
        <h2 className="section-title">Internship Experience</h2>
        <p className="section-subtitle">
          Hands-on experience in full-stack web development
        </p>
      </div>

      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <div className="timeline fade-in fade-in-delay-1">
          {experience.map((item) => (
            <div key={item.organization} className="timeline-item">
              <h3>{item.role}</h3>
              <div className="institution">{item.organization}</div>
              <div className="meta">
                <span>
                  <FiMapPin style={{ width: 14, height: 14 }} />
                  {item.location}
                </span>
              </div>
              <p className="description">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Education;