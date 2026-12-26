import React from 'react';
import profilePhoto from '../assets/pic.jpg';
import { SiAndroid, SiApple } from 'react-icons/si';
import { FiGlobe } from 'react-icons/fi';

const Hero = () => {
  return (
    <section className="hero-v2">
      <div className="hero-v2-layout">
        <div className="hero-v2-intro fade-in">
          <h1 className="hero-v2-headline">
            I build apps & websites
            <span className="hero-v2-accent">
              for <SiAndroid className="hero-inline-icon" />Android, <SiApple className="hero-inline-icon" />iOS & the <FiGlobe className="hero-inline-icon" />web.
            </span>
          </h1>
        </div>

        <aside className="hero-v2-side fade-in fade-in-delay-1">
          <figure className="hero-v2-photo">
            <img src={profilePhoto} alt="Manthan Nirmal" className="hero-v2-photo-image" />
          </figure>
        </aside>
      </div>
    </section>
  );
};

export default Hero;
