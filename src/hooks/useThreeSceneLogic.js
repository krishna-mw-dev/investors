import { useEffect } from 'react';
import * as THREE from 'three';

export const useThreeSceneLogic = (containerRef) => {
  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(65, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.z = 5;

    // Floating particles
    const pg = new THREE.BufferGeometry();
    const n = 1800;
    const pos = new Float32Array(n * 3);
    const col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 22;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8;
      const c = Math.random() > 0.65;
      col[i * 3] = c ? 0.722 : 0.08;
      col[i * 3 + 1] = c ? 0.451 : 0.09;
      col[i * 3 + 2] = c ? 0.2 : 0.15;
    }
    pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    pg.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const pm = new THREE.PointsMaterial({ size: 0.05, vertexColors: true, transparent: true, opacity: 0.85 });
    const points = new THREE.Points(pg, pm);
    scene.add(points);

    // Geometric torus
    const tg = new THREE.TorusGeometry(2.2, 0.015, 8, 80);
    const tm = new THREE.MeshBasicMaterial({ color: 0xb87333, transparent: true, opacity: 0.25 });
    const torus = new THREE.Mesh(tg, tm);
    torus.rotation.x = Math.PI / 4;
    scene.add(torus);

    const tg2 = new THREE.TorusGeometry(3, 0.008, 8, 80);
    const tm2 = new THREE.MeshBasicMaterial({ color: 0xd4956a, transparent: true, opacity: 0.12 });
    const torus2 = new THREE.Mesh(tg2, tm2);
    torus2.rotation.x = -Math.PI / 5;
    torus2.rotation.z = Math.PI / 6;
    scene.add(torus2);

    // Icosahedron wireframe
    const ig = new THREE.IcosahedronGeometry(1.2, 1);
    const im = new THREE.MeshBasicMaterial({ color: 0xb87333, wireframe: true, transparent: true, opacity: 0.06 });
    const ico = new THREE.Mesh(ig, im);
    ico.position.set(3.5, 0.5, -1);
    scene.add(ico);

    let mouseX = 0, mouseY = 0, t = 0;
    const handleMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    const anim = () => {
      t += 0.008;
      torus.rotation.z = t * 0.15;
      torus2.rotation.y = t * 0.2;
      ico.rotation.y = t * 0.3;
      ico.rotation.x = t * 0.15;
      camera.position.x += (mouseX * 0.25 - camera.position.x) * 0.04;
      camera.position.y += (-mouseY * 0.15 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
      requestAnimationFrame(anim);
    };
    const requestId = requestAnimationFrame(anim);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(requestId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      scene.clear();
      renderer.dispose();
    };
  }, [containerRef]);
};
