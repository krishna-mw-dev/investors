import { useState, useEffect, useRef } from 'react';

export const useScrollStuck = (threshold = 60) => {
  const [isStuck, setIsStuck] = useState(false);
  const ticking = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!ticking.current) {
        requestAnimationFrame(() => {
          setIsStuck(window.scrollY > threshold);
          ticking.current = false;
        });
        ticking.current = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return isStuck;
};
