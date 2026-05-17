import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiGithub, FiInstagram, FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const audioContextRef = useRef(null);
  const hasInteractedRef = useRef(false);
  const isInitialScrollStateRef = useRef(true);
  const lastSoundAtRef = useRef(0);
  const location = useLocation();

  const playNavbarSound = useCallback((tone = 'scrollDown') => {
    if (typeof window === 'undefined') return;

    const now = window.performance?.now?.() ?? Date.now();
    if (now - lastSoundAtRef.current < 120) return;
    lastSoundAtRef.current = now;

    if (!hasInteractedRef.current) return;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioContextRef.current) {
      audioContextRef.current = new AudioCtx();
    }

    const ctx = audioContextRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const startAt = ctx.currentTime;

    const frequencyMap = {
      scrollDown: 860,
      scrollUp: 700,
      menuOpen: 920,
      menuClose: 680,
    };

    const startFrequency = frequencyMap[tone] || 800;

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(startFrequency, startAt);
    oscillator.frequency.exponentialRampToValueAtTime(startFrequency * 0.9, startAt + 0.075);

    gainNode.gain.setValueAtTime(0.0001, startAt);
    gainNode.gain.exponentialRampToValueAtTime(0.03, startAt + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.09);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start(startAt);
    oscillator.stop(startAt + 0.1);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Skills', path: '/skills' },
    { name: 'Education', path: '/education' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const markInteracted = () => {
      hasInteractedRef.current = true;
    };

    window.addEventListener('pointerdown', markInteracted, { passive: true });
    window.addEventListener('touchstart', markInteracted, { passive: true });
    window.addEventListener('wheel', markInteracted, { passive: true });
    window.addEventListener('keydown', markInteracted);

    return () => {
      window.removeEventListener('pointerdown', markInteracted);
      window.removeEventListener('touchstart', markInteracted);
      window.removeEventListener('wheel', markInteracted);
      window.removeEventListener('keydown', markInteracted);
    };
  }, []);

  useEffect(() => {
    if (isInitialScrollStateRef.current) {
      isInitialScrollStateRef.current = false;
      return;
    }

    playNavbarSound(scrolled ? 'scrollDown' : 'scrollUp');
  }, [scrolled, playNavbarSound]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    return () => {
      if (!audioContextRef.current || audioContextRef.current.state === 'closed') return;
      audioContextRef.current.close().catch(() => {});
    };
  }, []);

  const handleMobileMenuToggle = () => {
    setIsOpen((open) => {
      const nextOpen = !open;
      playNavbarSound(nextOpen ? 'menuOpen' : 'menuClose');
      return nextOpen;
    });
  };

  return (
    <>
      <nav className={`lw-navbar ${scrolled ? 'scrolled' : ''}`}>
        {/* Logo */}
        <Link to="/" className="lw-navbar-logo">
          <span>Manthan Nirmal</span>
        </Link>

        {/* Desktop Links */}
        <div className="lw-navbar-links">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={location.pathname === item.path ? 'active' : ''}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Right Section */}
        <div className="lw-navbar-right">
          <a
            href="https://github.com/manthanxx"
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn"
            title="GitHub"
          >
            <FiGithub />
          </a>
          <a
            href="https://instagram.com/manthan_13_"
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn"
            title="Instagram"
          >
            <FiInstagram />
          </a>

          {/* Mobile Menu Button */}
          <button
            className={`mobile-menu-btn ${isOpen ? 'open' : ''}`}
            onClick={handleMobileMenuToggle}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            aria-controls="mobile-nav-overlay"
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Overlay */}
      <div id="mobile-nav-overlay" className={`mobile-nav-overlay ${isOpen ? 'show' : ''}`}>
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={location.pathname === item.path ? 'active' : ''}
            onClick={() => {
              setIsOpen(false);
              playNavbarSound('menuClose');
            }}
          >
            {item.name}
          </Link>
        ))}
        <div style={{ display: 'flex', gap: 12, padding: '20px', marginTop: 16 }}>
          <a
            href="https://github.com/manthanxx"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            <FiGithub />
          </a>
          <a
            href="https://instagram.com/manthan_13_"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            <FiInstagram />
          </a>
        </div>
      </div>
    </>
  );
};

export default Navbar;
