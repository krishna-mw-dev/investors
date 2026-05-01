import React, { useRef } from 'react';
import { useThreeSceneLogic } from '../../hooks/useThreeSceneLogic';

const ThreeScene = () => {
  const containerRef = useRef(null);
  useThreeSceneLogic(containerRef);

  return <div ref={containerRef} className="absolute inset-0 z-0" />;
};

export default ThreeScene;
