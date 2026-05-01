import React from 'react';
import { motion } from 'framer-motion';
import data from '../../data/services.json';

const ServiceItem = ({ num, icon, title, desc, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    className="svc-item group"
  >
    <div className="svc-num">{num}</div>
    <div className="svc-icon">{icon}</div>
    <h3 className="svc-title">{title}</h3>
    <p className="svc-desc">{desc}</p>
    <div className="svc-border-anim"></div>
  </motion.div>
);

const Services = () => {
  return (
    <section id="services" className="svc-section">
      <div className="svc-gradient-bg"></div>

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="sec-label"
      >
        What We Offer
      </motion.div>

      <div className="svc-grid">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="svc-sticky-content"
        >
          <h2 className="sec-h2">{data.title.line1}<br /><em>{data.title.italic}</em><br />{data.title.line2}<br />{data.title.line3}</h2>
          <p className="svc-para">{data.description}</p>
          <img className="svc-img" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 calc(100% - 30px))' }} src={data.image} alt="Property Services" />
          <a href="https://www.theinvestorsplanet.com/landlords-investors.php" target="_blank" rel="noopener noreferrer" className="btn-solid mt-6">Become a Client</a>
        </motion.div>

        <div className="svc-items-grid">
          {data.items.map((svc, idx) => (
            <ServiceItem key={svc.num} {...svc} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
