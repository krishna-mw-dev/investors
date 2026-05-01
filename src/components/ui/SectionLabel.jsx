import React from 'react';
import { motion } from 'framer-motion';

const SectionLabel = ({ children, className = "" }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className={`sec-label ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default SectionLabel;
