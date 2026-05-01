import React from 'react';
import { motion } from 'framer-motion';
import SectionLabel from '../ui/SectionLabel';
import data from '../../data/location.json';

const ContactItem = ({ icon, text, href, index }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    className="loc-contact-item"
  >
    <div className="loc-contact-icon">
      {icon}
    </div>
    {text}
  </motion.a>
);

const Location = () => {
  return (
    <section id="location" className="loc-section">
      <div className="loc-content">
        <div>
          <SectionLabel>{data.label}</SectionLabel>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="sec-h2"
          >
            {data.title.line1} <em>{data.title.italic}</em>
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="loc-address-card"
        >
          <div className="loc-address-label">{data.address.label}</div>
          <p className="loc-address-text">
            {data.address.name}<br />{data.address.street}<br />{data.address.region}
          </p>
        </motion.div>

        <div className="loc-contacts-list">
          {data.contacts.map((contact, idx) => (
            <ContactItem key={idx} {...contact} index={idx} />
          ))}
        </div>

        <motion.a
          href={data.cta.href}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="btn-solid self-start"
        >
          {data.cta.text}
        </motion.a>
      </div>

      <div className="loc-map-container group">
        <div className="loc-map-badge">
          <p className="loc-map-badge-text">{data.mapLabel}</p>
        </div>
        <iframe
          src={data.mapUrl}
          className="loc-iframe"
          allowFullScreen
          loading="lazy"
          title="Office Location"
        />
      </div>
    </section>
  );
};

export default Location;
