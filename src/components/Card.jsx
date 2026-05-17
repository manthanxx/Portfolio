import React from 'react';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const Card = ({ 
  title, 
  description, 
  image, 
  technologies = [], 
  github, 
  live, 
  className = "",
  onClick 
}) => {
  return (
    <div className={`new-project-card ${className}`} onClick={onClick}>
      <div className="card-glow"></div>
      
      {/* Image Container */}
      <div className="card-image-wrap">
        <img src={image} alt={title} loading="lazy" />
        
        {/* Floating Quick Links over image */}
        {(github || live) && (
          <div className="card-quick-links">
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="quick-link"
                onClick={(e) => e.stopPropagation()}
                title="View Source"
              >
                <FiGithub />
              </a>
            )}
            {live && (
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                className="quick-link"
                onClick={(e) => e.stopPropagation()}
                title="Live Demo"
              >
                <FiExternalLink />
              </a>
            )}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="card-content">
        <h3>{title}</h3>
        <p>{description}</p>

        {/* Technologies */}
        {technologies.length > 0 && (
          <div className="card-tech-group">
            {technologies.slice(0, 4).map((tech, index) => (
              <span key={index} className="new-tech-tag">
                {tech}
              </span>
            ))}
            {technologies.length > 4 && (
              <span className="new-tech-tag more">+{technologies.length - 4}</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;
