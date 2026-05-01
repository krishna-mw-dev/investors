import React from 'react';
import items from '../../data/ticker.json';

const Ticker = () => {
  return (
    <div className="ticker-section">
      <div className="ticker-scroll">
        {[...items, ...items].map((item, idx) => (
          <span key={idx} className="ticker-item">
            <span className="ticker-dot">✦</span>
            {item}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes tickScroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

export default Ticker;
