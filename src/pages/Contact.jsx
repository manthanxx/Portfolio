import React, { useState } from 'react';
import { 
  FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, 
  FiTwitter, FiInstagram, FiSend 
} from 'react-icons/fi';

const Contact = () => {
  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xdklolbb';
  const [formData, setFormData] = useState({
    name: '', email: '', subject: '', message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const socialLinks = [
    { name: 'GitHub', icon: FiGithub, url: 'https://github.com/manthanxx' },
    { name: 'LinkedIn', icon: FiLinkedin, url: 'https://linkedin.com/in/manthannirmal' },
    { name: 'Twitter', icon: FiTwitter, url: 'https://twitter.com/manthan_13' },
    { name: 'Instagram', icon: FiInstagram, url: 'https://instagram.com/manthan_13_' },
  ];

  const contactInfo = [
    { icon: FiMail, title: 'Email', value: 'nirmalmanthan13@gmail.com', link: 'mailto:nirmalmanthan13@gmail.com' },
    { icon: FiPhone, title: 'Phone', value: '+91 7777966051', link: 'tel:+917777966051' },
    { icon: FiMapPin, title: 'Location', value: 'Ankleshwar, Gujarat, India', link: '#' },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        setFormData({ name: '', email: '', subject: '', message: '' });
        alert('Thank you! Your message has been sent.');
      } else {
        alert('Something went wrong. Please try again later.');
      }
    } catch (error) {
      alert('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="section" style={{ paddingTop: 'calc(var(--nav-height) + 48px)' }}>
      {/* Section Header */}
      <div className="section-header fade-in">
        <h1 className="section-title">Get In Touch</h1>
        <p className="section-subtitle">
          I'm always interested in new opportunities and exciting projects. 
          Let's work together to bring your ideas to life!
        </p>
      </div>

      {/* Contact Grid */}
      <div className="contact-grid fade-in fade-in-delay-1">
        {/* Form */}
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 24 }}>
            Send me a <span style={{ 
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>Message</span>
          </h2>
          
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text" id="name" name="name"
                  value={formData.name} onChange={handleInputChange}
                  required placeholder="Your name"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email" id="email" name="email"
                  value={formData.email} onChange={handleInputChange}
                  required placeholder="your.email@example.com"
                />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text" id="subject" name="subject"
                value={formData.subject} onChange={handleInputChange}
                required placeholder="What's this about?"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message" name="message"
                value={formData.message} onChange={handleInputChange}
                required rows={6} placeholder="Tell me about your project..."
              />
            </div>
            
            <button type="submit" disabled={isSubmitting} className="form-submit-btn">
              {isSubmitting ? (
                <>
                  <div style={{
                    width: 18, height: 18,
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderTopColor: 'white',
                    borderRadius: '50%',
                    animation: 'spin 0.6s linear infinite',
                  }} />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <FiSend style={{ width: 18, height: 18 }} />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Contact Information */}
        <div className="contact-info">
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 24 }}>
            Contact <span style={{ 
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>Information</span>
          </h2>
          
          {contactInfo.map((info, index) => (
            <a key={index} href={info.link} className="contact-info-card">
              <div className="info-icon">
                <info.icon />
              </div>
              <div className="info-text">
                <h4>{info.title}</h4>
                <p>{info.value}</p>
              </div>
            </a>
          ))}

          {/* Social Media */}
          <div style={{ marginTop: 16 }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 12 }}>Follow Me</h3>
            <div className="social-links">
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

          {/* Additional Info */}
          <div style={{
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: 16,
            padding: 24,
            marginTop: 8,
          }}>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 8 }}>
              Let's Work Together
            </h4>
            <p style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
              I'm currently available for freelance work and full-time opportunities. 
              Whether you have a project in mind or just want to chat, feel free to reach out!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;