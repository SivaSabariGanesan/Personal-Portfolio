// src/components/Lens3DScene.jsx
// Signature 3D Interactive Optical Lens & Geodesic Core
// Built with Three.js — mouse tracking with spring physics, Lenis scroll reactivity, and dynamic refraction

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Lens3DScene({ className = '' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // --- Scene Setup ---
    const scene = new THREE.Scene();

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    // --- Core 3D Group ---
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // 1. Geodesic Outer Sphere (Architectural lattice)
    const outerGeo = new THREE.IcosahedronGeometry(2.1, 2);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x315A72, // Steel Blue
      wireframe: true,
      transparent: true,
      opacity: 0.38,
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    mainGroup.add(outerMesh);

    // 2. Vertex Nodes on Geodesic Mesh
    const vertGeo = new THREE.IcosahedronGeometry(2.1, 2);
    const posAttr = vertGeo.getAttribute('position');
    const nodeCount = posAttr.count;
    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute('position', posAttr);

    const nodeMat = new THREE.PointsMaterial({
      color: 0x17212B, // Graphite
      size: 0.07,
      transparent: true,
      opacity: 0.8,
    });
    const nodePoints = new THREE.Points(nodeGeo, nodeMat);
    mainGroup.add(nodePoints);

    // 3. Inner Optical Torus Ring (Rotating gimbal)
    const ringGeo = new THREE.TorusGeometry(1.4, 0.05, 16, 100);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x315A72,
      roughness: 0.2,
      metalness: 0.85,
      transparent: true,
      opacity: 0.85,
    });
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.x = Math.PI / 3;
    mainGroup.add(ring1);

    const ring2 = new THREE.Mesh(ringGeo, ringMat.clone());
    ring2.rotation.y = Math.PI / 2.5;
    ring2.scale.set(0.85, 0.85, 0.85);
    mainGroup.add(ring2);

    // 4. Center Refractive Core (Faceted Crystal Orb)
    const coreGeo = new THREE.OctahedronGeometry(0.85, 2);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x8DA4B4,
      roughness: 0.1,
      metalness: 0.1,
      transmission: 0.7,
      ior: 1.5,
      transparent: true,
      opacity: 0.75,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    mainGroup.add(coreMesh);

    // 5. Floating Dust / Particle Orbit Constellation
    const particleCount = 240;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleScales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const radius = 2.4 + Math.random() * 1.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      particlePositions[i * 3]     = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = radius * Math.cos(phi);
      particleScales[i] = Math.random() * 0.5 + 0.5;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particlesGeo.setAttribute('scale', new THREE.BufferAttribute(particleScales, 1));

    const particlesMat = new THREE.PointsMaterial({
      color: 0x315A72,
      size: 0.045,
      transparent: true,
      opacity: 0.65,
      blending: THREE.NormalBlending,
    });
    const particleField = new THREE.Points(particlesGeo, particlesMat);
    mainGroup.add(particleField);

    // --- Lighting ---
    const ambientLight = new THREE.AmbientLight(0xE9EEF2, 1.2);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0x315A72, 2.5);
    dirLight1.position.set(5, 6, 5);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xC7D0D7, 1.8);
    dirLight2.position.set(-5, -4, -3);
    scene.add(dirLight2);

    const pointerLight = new THREE.PointLight(0x315A72, 3, 10);
    pointerLight.position.set(0, 0, 3);
    scene.add(pointerLight);

    // --- Mouse & Lenis Scroll Tracking ---
    let mouse = { x: 0, y: 0 };
    let targetX = 0;
    let targetY = 0;
    let scrollVelocity = 0;
    let animId;

    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetX = x * 0.8;
      targetY = y * 0.8;
    };

    window.addEventListener('mousemove', onMouseMove);

    // Lenis scroll listener
    const onLenisScroll = (e) => {
      scrollVelocity = e.velocity || 0;
    };

    if (window.__lenis) {
      window.__lenis.on('scroll', onLenisScroll);
    }

    // --- Render Loop ---
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);

      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      // Smooth mouse lerp
      mouse.x += (targetX - mouse.x) * 0.05;
      mouse.y += (targetY - mouse.y) * 0.05;

      // Update pointer light
      pointerLight.position.x = mouse.x * 4;
      pointerLight.position.y = mouse.y * 4;

      // Group rotation from mouse + base motion + scroll velocity boost
      const scrollSpin = scrollVelocity * 0.002;
      mainGroup.rotation.y += (0.25 + scrollSpin) * delta;
      mainGroup.rotation.x = mouse.y * 0.45;
      mainGroup.rotation.z = -mouse.x * 0.45;

      // Counter-rotate inner rings for gyro effect
      ring1.rotation.x += 0.6 * delta;
      ring1.rotation.y += 0.4 * delta;
      ring2.rotation.y -= 0.5 * delta;
      ring2.rotation.z += 0.3 * delta;

      // Core pulsing
      const pulse = 1 + Math.sin(time * 1.8) * 0.04;
      coreMesh.scale.set(pulse, pulse, pulse);
      coreMesh.rotation.y -= 0.8 * delta;

      // Particle slow orbit
      particleField.rotation.y -= 0.15 * delta;

      renderer.render(scene, camera);
    };

    animate();

    // --- Resize Observer ---
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    ro.observe(container);

    // --- Cleanup ---
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      if (window.__lenis) {
        window.__lenis.off?.('scroll', onLenisScroll);
      }
      ro.disconnect();
      renderer.dispose();
      outerGeo.dispose();
      outerMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full min-h-[380px] lg:min-h-[460px] select-none ${className}`}
      style={{ pointerEvents: 'none' }}
    />
  );
}
