// src/components/Lens3DScene.jsx
// Signature 3D Interactive Optical Lens & Gyroscopic Core for the Developer World
// Three.js geodesic lattice + rotating gyroscopic rings + refractive crystal core
// Colored in Obsidian, Bone, Grid, and Signal Orange (#FF5A1F) with pointer interaction & HUD modes

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function Lens3DScene({ className = '', mode = 'all' }) {
  const containerRef = useRef(null);
  const [fps, setFps] = useState(60);
  const [wireframeMode, setWireframeMode] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // --- Scene Setup ---
    const scene = new THREE.Scene();

    const width = container.clientWidth || 450;
    const height = container.clientHeight || 450;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 6.8;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // --- Core 3D Group ---
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // 1. Geodesic Outer Lattice (Grid color)
    const outerGeo = new THREE.IcosahedronGeometry(2.1, 2);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x1E2732, // Deep Space Grid
      wireframe: true,
      transparent: true,
      opacity: 0.75,
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    mainGroup.add(outerMesh);

    // 2. Vertex Nodes on Geodesic Mesh (Quantum Emerald + Solar Amber nodes)
    const vertGeo = new THREE.IcosahedronGeometry(2.1, 2);
    const posAttr = vertGeo.getAttribute('position');
    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute('position', posAttr);

    const nodeMat = new THREE.PointsMaterial({
      color: 0x00E5A3, // Quantum Emerald
      size: 0.09,
      transparent: true,
      opacity: 0.95,
    });
    const nodePoints = new THREE.Points(nodeGeo, nodeMat);
    mainGroup.add(nodePoints);

    // 3. Inner Optical Torus Rings (Solar Amber + Astral Violet)
    const ringGeo = new THREE.TorusGeometry(1.4, 0.038, 16, 100);
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0xFF6B2C, // Solar Amber
      roughness: 0.15,
      metalness: 0.9,
      transparent: true,
      opacity: 0.9,
    });
    const ring1 = new THREE.Mesh(ringGeo, ringMat1);
    ring1.rotation.x = Math.PI / 3;
    mainGroup.add(ring1);

    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0x9D4EDD, // Astral Violet
      roughness: 0.2,
      metalness: 0.85,
      transparent: true,
      opacity: 0.75,
    });
    const ring2 = new THREE.Mesh(ringGeo, ringMat2);
    ring2.rotation.y = Math.PI / 2.5;
    ring2.scale.set(0.85, 0.85, 0.85);
    mainGroup.add(ring2);

    // 4. Center Refractive Core (Octahedron Crystal)
    const coreGeo = new THREE.OctahedronGeometry(0.82, 2);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x11161B, // Surface
      emissive: 0x9D4EDD, // Astral Violet glow
      emissiveIntensity: 0.25,
      roughness: 0.08,
      metalness: 0.3,
      transmission: 0.75,
      ior: 1.55,
      transparent: true,
      opacity: 0.95,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    mainGroup.add(coreMesh);

    // 5. Floating Dust Constellation (Cyan + Amber)
    const particleCount = 200;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.2 + Math.random() * 1.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      particlePositions[i * 3]     = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = radius * Math.cos(phi);
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    const particlesMat = new THREE.PointsMaterial({
      color: 0x00D4FF, // Cyan Laser Data
      size: 0.045,
      transparent: true,
      opacity: 0.65,
    });
    const particleField = new THREE.Points(particlesGeo, particlesMat);
    mainGroup.add(particleField);

    // --- Lighting ---
    const ambientLight = new THREE.AmbientLight(0xE8E5D8, 0.85);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xFF5A1F, 2.2);
    dirLight1.position.set(4, 5, 4);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x7D8076, 1.4);
    dirLight2.position.set(-4, -4, -3);
    scene.add(dirLight2);

    const pointerLight = new THREE.PointLight(0xFF5A1F, 3.0, 8);
    pointerLight.position.set(0, 0, 3);
    scene.add(pointerLight);

    // --- Mouse & Scroll Tracking ---
    let mouse = { x: 0, y: 0 };
    let targetX = 0;
    let targetY = 0;
    let scrollVelocity = 0;
    let animId;
    let frameCount = 0;
    let lastTime = performance.now();

    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetX = x * 0.75;
      targetY = y * 0.75;
    };

    window.addEventListener('mousemove', onMouseMove);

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

      // FPS tracking
      frameCount++;
      const now = performance.now();
      if (now - lastTime >= 1000) {
        setFps(Math.round((frameCount * 1000) / (now - lastTime)));
        frameCount = 0;
        lastTime = now;
      }

      // Smooth mouse lerp
      mouse.x += (targetX - mouse.x) * 0.06;
      mouse.y += (targetY - mouse.y) * 0.06;

      pointerLight.position.x = mouse.x * 4;
      pointerLight.position.y = mouse.y * 4;

      const scrollSpin = scrollVelocity * 0.0015;
      mainGroup.rotation.y += (0.22 + scrollSpin) * delta;
      mainGroup.rotation.x = mouse.y * 0.4;
      mainGroup.rotation.z = -mouse.x * 0.4;

      ring1.rotation.x += 0.55 * delta;
      ring1.rotation.y += 0.4 * delta;
      ring2.rotation.y -= 0.45 * delta;
      ring2.rotation.z += 0.3 * delta;

      const pulse = 1 + Math.sin(time * 2.2) * 0.045;
      coreMesh.scale.set(pulse, pulse, pulse);
      coreMesh.rotation.y -= 0.75 * delta;

      particleField.rotation.y -= 0.14 * delta;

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
      ringMat1.dispose();
      ringMat2.dispose();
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
    <div className={`relative ${className}`}>
      {/* 3D Canvas Canvas Container */}
      <div
        ref={containerRef}
        className="w-full h-full min-h-[380px] lg:min-h-[460px] select-none"
      />

      {/* Floating Holographic HUD Overlay Elements */}
      <div className="absolute top-4 left-4 border border-grid/60 bg-obsidian/70 backdrop-blur-md px-2.5 py-1 text-[0.6rem] font-mono text-muted flex items-center gap-2 pointer-events-none">
        <span className="w-1.5 h-1.5 rounded-full bg-orange animate-ping" />
        <span className="text-bone">OPTICAL_CORE</span>
        <span className="text-orange">[{fps} FPS]</span>
      </div>

      <div className="absolute top-4 right-4 border border-grid/60 bg-obsidian/70 backdrop-blur-md px-2.5 py-1 text-[0.6rem] font-mono text-muted pointer-events-none">
        <span className="text-coord text-bone">13.0827°N 80.2707°E</span>
      </div>

      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between border-t border-grid/60 bg-obsidian/60 backdrop-blur-md p-2 text-[0.6rem] font-mono text-muted pointer-events-none">
        <div className="flex items-center gap-2">
          <span className="text-orange">SYS_MODE:</span>
          <span className="text-bone">GYROSCOPIC REFRACTION</span>
        </div>
        <div className="flex items-center gap-1 text-orange animate-pulse">
          <span>▮</span>
          <span>█</span>
          <span>▄</span>
          <span>▅</span>
          <span>█</span>
        </div>
      </div>
    </div>
  );
}
