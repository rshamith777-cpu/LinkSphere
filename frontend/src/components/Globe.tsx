"use client";

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

export default function Globe() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight || 350;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 220;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    containerRef.current.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x00f2fe, 0.8);
    dirLight.position.set(5, 3, 5);
    scene.add(dirLight);

    // Globe Core
    const globeRadius = 55;
    const coreGeo = new THREE.SphereGeometry(globeRadius, 32, 32);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x05060b,
      transparent: true,
      opacity: 0.8,
      wireframe: true
    });
    const globe = new THREE.Mesh(coreGeo, coreMat);
    scene.add(globe);

    // Particle Sphere
    const particleCount = 1800;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = Math.random() * Math.PI * 2;
      positions[i * 3] = globeRadius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = globeRadius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = globeRadius * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x00f2fe,
      size: 1.2,
      transparent: true,
      opacity: 0.6
    });
    const pointSystem = new THREE.Points(particleGeo, particleMat);
    globe.add(pointSystem);

    // Simple Rotation Animation
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      globe.rotation.y += 0.003;
      renderer.render(scene, camera);
    };
    animate();

    // Resize Handler
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight || 350;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="w-full h-full relative flex items-center justify-center">
      <div ref={containerRef} className="absolute inset-0 w-full h-full" />
      <div className="absolute bottom-4 left-4 bg-black/60 p-2 rounded text-[10px] font-mono text-cyber-cyan border border-cyber-cyan/20 pointer-events-none">
        3D CORE: ROTATION SYSTEM ONLINE
      </div>
    </div>
  );
}
