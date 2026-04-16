import React from 'react';
import { motion } from 'framer-motion';
import profileImg from '../assets/images/profile.png';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-content">
          <motion.div 
            className="about-image"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="profile-wrapper">
              <img src={profileImg} alt="Photographer Profile" />
              <div className="profile-badge">
                <span>10+</span>
                <p>Years of Experience</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="about-text"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="subtitle">The Photographer</span>
            <h2>Hi, I'm <span>Alex Rivera</span></h2>
            <p className="lead">I believe that every moment has a story, and every story deserves to be told through a lens that sees beyond the surface.</p>
            <p>Based in New York City, I specialize in landscape, portrait, and architectural photography. My work is driven by a passion for light, geometry, and the raw emotions of the human experience.</p>
            
            <div className="stats">
              <div className="stat-item">
                <h4>500+</h4>
                <p>Projects</p>
              </div>
              <div className="stat-item">
                <h4>20+</h4>
                <p>Awards</p>
              </div>
              <div className="stat-item">
                <h4>99%</h4>
                <p>Happy Clients</p>
              </div>
            </div>

            <a href="#contact" className="btn btn-primary">Let's Collaborate</a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
