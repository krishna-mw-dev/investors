import React from 'react';
import { motion } from 'framer-motion';
import data from '../../data/hero.json';

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4"
          type="video/mp4"
        />
      </video>

      <div className="hero-overlay" />

      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 2.3 }}
          className="hero-label"
        >
          <span className="hero-label-line"></span>
          {data.label}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.5 }}
          className="hero-title"
        >
          {data.title.line1}<br />
          <span className="hero-title-italic">{data.title.line2}</span><br />
          <small className="hero-title-small">{data.title.line3}</small>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 2.7 }}
          className="hero-description"
        >
          {data.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 2.9 }}
          className="hero-btns"
        >
          {data.buttons.map((btn, idx) => (
            <a key={idx} href={btn.href} className={btn.type === 'solid' ? 'btn-solid text-center' : 'btn-line justify-center'}>
              {btn.text}
            </a>
          ))}
        </motion.div>
      </div>

      <div className="hero-visuals">
        <div className="hero-img-container">
          <motion.img
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 2.5 }}
            className="hero-img-main"
            style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 15px 100%, 0 calc(100% - 15px))' }}
            src={data.images.main}
            alt="Imperial Heights"
          />
          <motion.img
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 2.8 }}
            className="hero-img-sub"
            style={{ clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%)' }}
            src={data.images.sub}
            alt="The Investors Planet"
          />
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 3.1 }}
            className="hero-stats-badge"
          >
            <div className="hero-stats-val">{data.stats.value}</div>
            <div className="hero-stats-label">{data.stats.label}</div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 3.2 }}
        className="hero-scroll"
      >
        <div className="hero-scroll-dot"></div>
        <span className="hero-scroll-text">{data.scrollText}</span>
      </motion.div>
    </section>
  );
};

export default Hero;
