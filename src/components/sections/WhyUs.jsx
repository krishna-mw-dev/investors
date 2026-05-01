import React from 'react';
import { motion } from 'framer-motion';
import MiniGlobe from '../ui/MiniGlobe';
import SectionLabel from '../ui/SectionLabel';
import data from '../../data/whyUs.json';

const WhyRow = ({ icon, title, desc, index }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    className="why-row"
  >
    <div className="why-icon-box">
      {icon}
    </div>
    <div>
      <h3 className="why-item-title">{title}</h3>
      <p className="why-item-desc">{desc}</p>
    </div>
  </motion.div>
);

const WhyUs = () => {
  return (
    <section id="why" className="why-section">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="why-visuals"
      >
        <img
          className="why-img"
          style={{ clipPath: 'polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)' }}
          src={data.image}
          alt="The Investors Planet Team"
        />
        <div className="why-badge">
          <div className="why-badge-val">{data.badge.value}</div>
          <div className="why-badge-label">{data.badge.label}</div>
        </div>
        <div className="why-globe-wrapper">
          <MiniGlobe />
        </div>
      </motion.div>

      <div>
        <SectionLabel>Why Choose Us</SectionLabel>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="sec-h2"
        >
          {data.title.line1}<br /><em>{data.title.italic}</em> {data.title.line2}
        </motion.h2>
        <div className="mt-8 flex flex-col">
          {data.reasons.map((reason, idx) => (
            <WhyRow key={idx} {...reason} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
