import React, { useState } from 'react';
import { FiArrowRight } from 'react-icons/fi';
import Card from '../components/Card';

const Projects = () => {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: "Explore Earth",
      description: "A full-stack Tours application and tourist information platform. Built using the MERN stack to provide users with a seamless experience for exploring various tourist destinations across India.",
      image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=600&auto=format&fit=crop&q=60",
      technologies: ["React", "Node.js", "MongoDB", "Express", "Bootstrap"],
      github: "https://github.com/yourusername/ecommerce",
      live: "https://explore-earth-86ac3.web.app",
      category: "fullstack"
    },
    {
      id: 2,
      title: "Blood Link",
      description: "A hackathon project — A collaborative smart blood donation platform connecting donors with those in need, featuring real-time updates and location-based services.",
      image: "https://images.unsplash.com/photo-1683791895200-201c0c40310f?w=600&auto=format&fit=crop&q=60",
      technologies: ["Flutter", "Firebase", "FlutterFlow"],
      github: "",
      live: "",
      category: "fullstack"
    },
    {
      id: 3,
      title: "Smart Vote",
      description: "A hackathon project — A voting application with real-time results and analytics, featuring oAuth, secure verification, and biometrics for trusted elections.",
      image: "https://images.unsplash.com/photo-1730808822974-b21a29d64055?w=600&auto=format&fit=crop&q=60",
      technologies: ["Java", "XML", "Firebase"],
      github: "",
      live: "",
      category: "frontend"
    },
  ];

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'frontend', name: 'Frontend' },
    { id: 'backend', name: 'Backend' },
    { id: 'fullstack', name: 'Full Stack' }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <div className="section" style={{ paddingTop: 'calc(var(--nav-height) + 48px)' }}>
      {/* Section Header */}
      <div className="section-header fade-in">
        <h1 className="section-title">My Projects</h1>
        <p className="section-subtitle">
          Each project represents a unique challenge and learning experience.
        </p>
      </div>

      {/* Filter Buttons */}
      <div className="project-filters fade-in fade-in-delay-1">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setFilter(category.id)}
            className={`filter-btn ${filter === category.id ? 'active' : ''}`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="projects-grid fade-in fade-in-delay-2">
        {filteredProjects.map((project) => (
          <Card
            key={project.id}
            title={project.title}
            description={project.description}
            image={project.image}
            technologies={project.technologies}
            github={project.github}
            live={project.live}
          />
        ))}
      </div>

      {/* CTA */}
      <div className="cta-block fade-in fade-in-delay-3">
        <h3>Have a Project in Mind?</h3>
        <p>
          I'm always interested in new opportunities and exciting projects. 
          Let's work together to bring your ideas to life!
        </p>
        <a href="/contact" className="btn-primary" style={{ display: 'inline-flex' }}>
          <span>Get In Touch</span>
          <FiArrowRight />
        </a>
      </div>
    </div>
  );
};

export default Projects;