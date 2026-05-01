import { useEffect } from 'react';
import * as THREE from 'three';

export const useMiniGlobeLogic = (canvasRef) => {
  useEffect(() => {
    if (!canvasRef.current) return;

    const renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(160, 160);

    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    cam.position.z = 3;

    const sg = new THREE.SphereGeometry(1.2, 28, 28);
    const sm = new THREE.MeshBasicMaterial({ color: 0xb87333, wireframe: true, transparent: true, opacity: 0.35 });
    const sphere = new THREE.Mesh(sg, sm);
    scene.add(sphere);

    // dots
    const dg = new THREE.BufferGeometry();
    const dp = new Float32Array(200 * 3);
    for (let i = 0; i < 200; i++) {
      const phi = Math.acos(-1 + (2 * i) / 200), theta = Math.sqrt(200 * Math.PI) * phi;
      dp[i * 3] = 1.25 * Math.sin(phi) * Math.cos(theta);
      dp[i * 3 + 1] = 1.25 * Math.sin(phi) * Math.sin(theta);
      dp[i * 3 + 2] = 1.25 * Math.cos(phi);
    }
    dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
    const points = new THREE.Points(dg, new THREE.PointsMaterial({ color: 0xd4956a, size: 0.06, transparent: true, opacity: 0.7 }));
    scene.add(points);

    let t2 = 0;
    const anim = () => {
      t2 += 0.015;
      sphere.rotation.y = t2;
      renderer.render(scene, cam);
      requestAnimationFrame(anim);
    };
    const requestId = requestAnimationFrame(anim);

    return () => {
      cancelAnimationFrame(requestId);
      scene.clear();
      renderer.dispose();
    };
  }, [canvasRef]);
};
