import React from 'react';
import { motion } from 'framer-motion';
import { HiArrowNarrowRight } from 'react-icons/hi';
import img1 from '../assets/images/gallery1.png';
import img2 from '../assets/images/gallery3.png';
import './Blog.css';

const Blog = () => {
  const posts = [
    {
      id: 1,
      title: 'The Art of Black and White',
      date: 'Oct 15, 2025',
      image: img1,
      excerpt: 'Mastering the balance of light and shadow in monochrome photography.'
    },
    {
      id: 2,
      title: 'Chasing the Golden Hour',
      date: 'Nov 02, 2025',
      image: img2,
      excerpt: 'How to capture stunning landscapes during the most magical time of day.'
    },
    {
      id: 3,
      title: 'Minimalism in Modern Architecture',
      date: 'Dec 12, 2025',
      image: img1,
      excerpt: 'Finding beauty in simple lines and negative space across urban landscapes.'
    }
  ];

  return (
    <section id="blog" className="blog">
      <div className="container">
        <div className="section-header">
          <span className="subtitle">Journal</span>
          <h2>Latest <span>Insights</span></h2>
        </div>

        <div className="blog-grid">
          {posts.map((post, index) => (
            <motion.article 
              key={post.id}
              className="blog-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="card-image">
                <img src={post.image} alt={post.title} />
              </div>
              <div className="card-content">
                <span className="post-date">{post.date}</span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <a href="#blog" className="read-more">
                  Read More <HiArrowNarrowRight />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
