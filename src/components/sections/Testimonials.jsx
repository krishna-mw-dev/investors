import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import data from '../../data/testimonials.json';

const TestimonialCard = ({ testimonial }) => (
  <div className="test-card">
    <div className="test-user-info">
      <div className="test-avatar">
        <img src={testimonial.image} alt={testimonial.name} className="test-avatar-img" />
      </div>
      <div>
        <div className="test-name">{testimonial.name}</div>
        <div className="test-role">{testimonial.role}</div>
      </div>
    </div>
    <div className="test-stars">★★★★★</div>
    <div className="test-quote">
      <span className="test-quote-mark">"</span>
      {testimonial.quote}
    </div>
  </div>
);

const Testimonials = () => {
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 400, behavior: 'smooth' });
    }
  };

  return (
    <section id="testimonials" className="test-section">
      <div className="test-header">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="sec-label">{data.label}</div>
          <h2 className="sec-h2">{data.title.line1}<br /><em>{data.title.italic}</em> {data.title.line2}</h2>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <p className="test-header-para">
            {data.description}
          </p>
        </motion.div>
      </div>

      <div
        ref={scrollRef}
        className="test-scroll-container"
      >
        {data.items.map((test, idx) => (
          <TestimonialCard key={idx} testimonial={test} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="test-nav-btns"
      >
        <button
          onClick={() => scroll(-1)}
          className="test-nav-btn"
        >
          ←
        </button>
        <button
          onClick={() => scroll(1)}
          className="test-nav-btn"
        >
          →
        </button>
      </motion.div>
    </section>
  );
};

export default Testimonials;
