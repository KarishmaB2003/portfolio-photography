import React from 'react';
import { motion } from 'framer-motion';
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header">
          <span className="subtitle">Get in Touch</span>
          <h2>Start a <span>Project</span></h2>
        </div>

        <div className="contact-container">
          <motion.div 
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3>Contact Information</h3>
            <p>Ready to capture your special moments? Reach out to me for bookings and inquiries.</p>
            
            <div className="info-items">
              <div className="info-item">
                <HiMail />
                <div>
                  <h4>Email</h4>
                  <p>hello@alexrivera.com</p>
                </div>
              </div>
              <div className="info-item">
                <HiPhone />
                <div>
                  <h4>Phone</h4>
                  <p>+1 (555) 000-0000</p>
                </div>
              </div>
              <div className="info-item">
                <HiLocationMarker />
                <div>
                  <h4>Location</h4>
                  <p>Brooklyn, New York</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="contact-form-container"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <input type="text" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Your Email" required />
              </div>
              <div className="form-group">
                <select defaultValue="" required>
                  <option value="" disabled>Service Type</option>
                  <option value="portrait">Portrait</option>
                  <option value="landscape">Landscape</option>
                  <option value="architecture">Architecture</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <textarea placeholder="Your Message" rows="5" required></textarea>
              </div>
              <button type="submit" className="btn btn-primary submit-btn">Send Message</button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
