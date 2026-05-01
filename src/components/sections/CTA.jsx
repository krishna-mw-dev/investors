import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionLabel from '../ui/SectionLabel';
import data from '../../data/cta.json';

const CTA = () => {
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleCall = () => {
    if (phoneNumber) {
      alert(data.successMessage);
      setPhoneNumber('');
    }
  };

  return (
    <section id="cta" className="cta-section">
      <div className="cta-gradient"></div>
      <div className="cta-bg-text">
        {data.bgText}
      </div>

      <div className="cta-container">
        <SectionLabel className="justify-center">{data.label}</SectionLabel>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="cta-title"
        >
          {data.title.line1}<br />{data.title.line2} <em>{data.title.italic}</em>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="cta-desc"
        >
          {data.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="cta-form"
        >
          <input
            className="cta-input"
            type="tel"
            placeholder={data.inputPlaceholder}
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
          />
          <button
            className="cta-submit"
            onClick={handleCall}
          >
            {data.buttonText}
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="cta-links"
        >
          {data.links.map((link, idx) => (
            <a key={idx} href={link.href} target={link.href.startsWith('http') ? "_blank" : undefined} rel={link.href.startsWith('http') ? "noopener noreferrer" : undefined} className={link.type === 'solid' ? 'btn-solid' : 'btn-line'}>
              {link.text}
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
