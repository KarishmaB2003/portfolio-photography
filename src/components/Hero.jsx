import React from 'react';
import { motion } from 'framer-motion';
import heroImage from '../assets/images/hero.png';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content container">
        <motion.div 
          className="hero-text"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="subtitle">Visual Storyteller</span>
          <h1>Capturing the <span>Essence</span> of Life</h1>
          <p>Explore the world through my lens. Professional photography that speaks volumes without a word.</p>
          <div className="hero-cta">
            <a href="#gallery" className="btn btn-primary">View Gallery</a>
            <a href="#contact" className="btn btn-secondary">Get in Touch</a>
          </div>
        </motion.div>
        
        <motion.div 
          className="hero-image"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="image-wrapper">
            <img src={heroImage} alt="Majestic landscape at sunrise" />
            <div className="image-overlay"></div>
          </div>
        </motion.div>
      </div>
      
      <motion.div 
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <div className="mouse"></div>
        <span>Scroll Down</span>
      </motion.div>
    </section>
  );
};

export default Hero;
