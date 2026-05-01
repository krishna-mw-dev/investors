import React from 'react';
import { motion } from 'framer-motion';
import SectionLabel from '../ui/SectionLabel';
import data from '../../data/about.json';

const About = () => {
  return (
    <section id="about" className="about-section">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="about-visuals"
      >
        <img
          className="about-img-primary"
          style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%)' }}
          src={data.images.primary}
          alt="Real Estate Keys"
        />
        <img
          className="about-img-secondary"
          style={{ clipPath: 'polygon(20px 0, 100% 0, 100% 100%, 0 100%, 0 20px)' }}
          src={data.images.secondary}
          alt="Landlords & Investors"
        />
        <div className="about-badge">
          <div className="about-badge-val">{data.founded}</div>
          <div className="about-badge-label">Founded</div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="about-content"
      >
        <div>
          <SectionLabel>Our Story</SectionLabel>
          <h2 className="sec-h2">{data.title.line1}<br />{data.title.line2} <em>{data.title.italic}</em></h2>
        </div>
        {data.paragraphs.map((p, idx) => (
          <p key={idx} className="about-para">
            {p}
          </p>
        ))}
        <div className="about-stats-grid">
          {data.stats.map((stat, idx) => (
            <div key={idx} className="about-stat-item">
              <div className="about-stat-val">{stat.value}</div>
              <div className="about-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
        <a href={data.cta.href} className="btn-solid self-start">{data.cta.text}</a>
      </motion.div>
    </section>
  );
};

export default About;
