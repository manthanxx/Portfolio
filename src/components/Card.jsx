import React from 'react';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const Card = ({ 
  title, 
  description, 
  image, 
  category,
  technologies = [], 
  github, 
  live, 
  className = "",
  onClick 
}) => {
  const rawCategory = category === 'fullstack' ? 'Full Stack' : category || '';
  const categoryLabel = rawCategory
    ? `${rawCategory.charAt(0).toUpperCase()}${rawCategory.slice(1)}`
    : '';

  return (
    <div className={`new-project-card ${className}`} onClick={onClick}>
      <div className="card-image-wrap">
        <img src={image} alt={title} loading="lazy" />
        {categoryLabel && <span className="card-category">{categoryLabel}</span>}
        {(github || live) && (
          <div className="card-quick-links">
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="quick-link"
                onClick={(e) => e.stopPropagation()}
                aria-label={`View ${title} source code`}
                title="View source code"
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
                aria-label={`Open ${title} live demo`}
                title="Live demo"
              >
                <FiExternalLink />
              </a>
            )}
          </div>
        )}
      </div>

      <div className="card-content">
        <h3>{title}</h3>
        <p>{description}</p>

        {technologies.length > 0 && (
          <div className="card-tech-group">
            {technologies.map((tech, index) => (
              <span key={index} className="new-tech-tag">
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;
