import React, { useRef, useEffect } from 'react';
import { useCustomCursorLogic } from '../../hooks/useCustomCursorLogic';

const CustomCursor = () => {
  const mainRef = useRef(null);
  const ringRef = useRef(null);
  const { setRefs } = useCustomCursorLogic();

  useEffect(() => {
    setRefs(mainRef.current, ringRef.current);
  }, [setRefs]);

  return (
    <>
      <div ref={mainRef} className="cursor-main" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
};

export default CustomCursor;
