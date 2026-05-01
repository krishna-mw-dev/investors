import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import data from '../../data/preloader.json';
import { usePreloaderLogic } from '../../hooks/usePreloaderLogic';

const Preloader = () => {
  const isVisible = usePreloaderLogic(data.loadingDuration);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="pre"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.9, ease: "easeOut" } }}
          className="pre-container"
        >
          <div className="pre-logo">
            {data.logo}
          </div>
          <div className="pre-subtitle">
            {data.subtitle}
          </div>
          <div className="pre-line-wrapper">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              transition={{ duration: data.animationDuration, ease: "easeOut" }}
              className="pre-line-anim"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
