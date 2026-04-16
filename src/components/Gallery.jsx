import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiPlus, HiX } from 'react-icons/hi';
import img1 from '../assets/images/gallery1.png';
import img2 from '../assets/images/gallery2.png';
import img3 from '../assets/images/gallery3.png';
import './Gallery.css';

const Gallery = () => {
  const [selectedImg, setSelectedImg] = useState(null);

  const images = [
    { id: 1, src: img1, title: 'Architectural Lines', category: 'Architecture', span: 'wide' },
    { id: 2, src: img2, title: 'Moody Portrait', category: 'Portrait', span: 'tall' },
    { id: 3, src: img3, title: 'Nature macro', category: 'Nature', span: 'normal' },
    // Reusing for demo
    { id: 4, src: img1, title: 'Urban Geometry', category: 'Architecture', span: 'normal' },
    { id: 5, src: img2, title: 'Classic Character', category: 'Portrait', span: 'wide' },
    { id: 6, src: img3, title: 'Morning Dew', category: 'Nature', span: 'tall' },
  ];

  return (
    <section id="gallery" className="gallery-section">
      <div className="container">
        <div className="section-header">
          <span className="subtitle">Visual Collection</span>
          <h2>Selected <span>Works</span></h2>
        </div>

        <div className="gallery-grid">
          {images.map((img) => (
            <motion.div 
              key={img.id}
              className={`gallery-item ${img.span}`}
              layoutId={`img-${img.id}`}
              onClick={() => setSelectedImg(img)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <img src={img.src} alt={img.title} loading="lazy" />
              <div className="item-overlay">
                <div className="item-info">
                  <span className="category">{img.category}</span>
                  <h3>{img.title}</h3>
                </div>
                <div className="plus-icon"><HiPlus /></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImg && (
          <motion.div 
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImg(null)}
          >
            <motion.div 
              className="lightbox-content"
              layoutId={`img-${selectedImg.id}`}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={selectedImg.src} alt={selectedImg.title} />
              <button className="close-btn" onClick={() => setSelectedImg(null)}><HiX /></button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
