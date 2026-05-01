import React, { useRef } from 'react';
import { useMiniGlobeLogic } from '../../hooks/useMiniGlobeLogic';

const MiniGlobe = () => {
  const canvasRef = useRef(null);
  useMiniGlobeLogic(canvasRef);

  return <canvas ref={canvasRef} className="w-full h-full" id="globe-mini" />;
};

export default MiniGlobe;
