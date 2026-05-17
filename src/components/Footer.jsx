import React from 'react';
import { Link } from 'react-router-dom';
import { FiGithub, FiLinkedin, FiTwitter, FiInstagram, FiMail } from 'react-icons/fi';

const Footer = () => {
  const socialLinks = [
    { name: 'GitHub', icon: FiGithub, url: 'https://github.com/manthanxx' },
    { name: 'LinkedIn', icon: FiLinkedin, url: 'https://linkedin.com/in/manthannirmal' },
    { name: 'Twitter', icon: FiTwitter, url: 'https://twitter.com/manthan_13' },
    { name: 'Instagram', icon: FiInstagram, url: 'https://instagram.com/manthan_13_' },
    { name: 'Email', icon: FiMail, url: 'mailto:nirmalmanthan13@gmail.com' },
  ];

  const quickLinks = [
    { name: 'About', url: '/about' },
    { name: 'Skills', url: '/skills' },
    { name: 'Projects', url: '/projects' },
    { name: 'Contact', url: '/contact' },
  ];

  return (
    <footer className="lw-footer">
      <div className="footer-grid">
        {/* Brand */}
        <div className="footer-brand">
          <h3>Manthan Nirmal</h3>
          <p>
            Building mobile apps and websites with modern technologies.
            Crafting digital experiences one project at a time.
          </p>
          <div className="social-links" style={{ marginTop: 20 }}>
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                title={social.name}
              >
                <social.icon />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          {quickLinks.map((link, index) => (
            <Link key={index} to={link.url}>
              {link.name}
            </Link>
          ))}
        </div>

        {/* Connect */}
        <div className="footer-links">
          <h4>Connect</h4>
          <a href="mailto:nirmalmanthan13@gmail.com">Email Me</a>
          <a href="https://github.com/manthanxx" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/manthannirmal" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://drive.google.com/uc?export=download&id=1DB_cCNp-8wyq81PL25RU62H4pKKo0UQp" download>Download CV</a>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Manthan Nirmal. Crafted with ❤️ using React</p>
      </div>
    </footer>
  );
};

export default Footer;
