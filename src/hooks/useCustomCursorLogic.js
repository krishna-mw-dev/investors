import { useEffect, useRef, useCallback } from 'react';

export const useCustomCursorLogic = () => {
  const mainRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const trail = useRef({ x: 0, y: 0 });
  const hovering = useRef(false);
  const rafId = useRef(null);

  const setRefs = useCallback((main, ring) => {
    mainRef.current = main;
    ringRef.current = ring;
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;

      if (mainRef.current) {
        mainRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
    };

    const handleMouseOver = (e) => {
      const isInteractive = e.target.closest('a, button, .prop-card, .svc-item');
      if (hovering.current !== !!isInteractive) {
        hovering.current = !!isInteractive;
        const size = isInteractive ? '16px' : '8px';
        const ringSize = isInteractive ? '54px' : '36px';
        if (mainRef.current) {
          mainRef.current.style.width = size;
          mainRef.current.style.height = size;
        }
        if (ringRef.current) {
          ringRef.current.style.width = ringSize;
          ringRef.current.style.height = ringSize;
        }
      }
    };

    const animate = () => {
      trail.current.x += (pos.current.x - trail.current.x) * 0.15;
      trail.current.y += (pos.current.y - trail.current.y) * 0.15;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${trail.current.x}px, ${trail.current.y}px, 0) translate(-50%, -50%)`;
      }

      rafId.current = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(rafId.current);
    };
  }, []);

  return { setRefs };
};
