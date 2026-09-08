// src/components/CustomCursor.jsx
// Magnetic liquid cursor with spring physics — morphs on interactive elements

import React, { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef   = useRef(null);
  const ringRef  = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const dot  = dotRef.current;
    const ring = ringRef.current;
    const lbl  = labelRef.current;
    if (!dot || !ring) return;

    let mouseX = -100, mouseY = -100;
    let dotX = -100, dotY = -100;
    let ringX = -100, ringY = -100;
    let isHovering = false;
    let isPointer = false;
    let currentLabel = '';
    let frame;

    // Spring state
    let ringVX = 0, ringVY = 0;

    const spring = 0.12;
    const damping = 0.78;

    function lerp(a, b, t) { return a + (b - a) * t; }

    function animate() {
      // Dot follows directly
      dotX = lerp(dotX, mouseX, 0.9);
      dotY = lerp(dotY, mouseY, 0.9);
      dot.style.transform = `translate(${dotX - 4}px, ${dotY - 4}px)`;

      // Ring with spring physics
      ringVX += (mouseX - ringX) * spring;
      ringVY += (mouseY - ringY) * spring;
      ringVX *= damping;
      ringVY *= damping;
      ringX += ringVX;
      ringY += ringVY;

      const ringSize = isHovering ? 56 : isPointer ? 40 : 28;
      const ringOpacity = isHovering ? 0.6 : 0.35;

      ring.style.transform = `translate(${ringX - ringSize / 2}px, ${ringY - ringSize / 2}px)`;
      ring.style.width  = `${ringSize}px`;
      ring.style.height = `${ringSize}px`;
      ring.style.opacity = ringOpacity;

      // Label
      if (lbl) {
        lbl.style.transform = `translate(${mouseX + 18}px, ${mouseY - 10}px)`;
        lbl.style.opacity = currentLabel ? '1' : '0';
        lbl.textContent = currentLabel;
      }

      frame = requestAnimationFrame(animate);
    }

    animate();

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const onEnter = (e) => {
      const el = e.target;
      const tag = el.tagName.toLowerCase();
      const role = el.getAttribute('role');
      isPointer = tag === 'a' || tag === 'button' || role === 'button' || el.classList.contains('card-3d');
      isHovering = el.classList.contains('card-3d') || el.classList.contains('project-card');

      // Set contextual label
      if (tag === 'a' && el.href?.startsWith('http')) currentLabel = 'VISIT';
      else if (tag === 'button') currentLabel = 'CLICK';
      else if (isHovering) currentLabel = 'EXPLORE';
      else currentLabel = '';
    };

    const onLeave = () => {
      isPointer = false;
      isHovering = false;
      currentLabel = '';
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onEnter);
    document.addEventListener('mouseout', onLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onEnter);
      document.removeEventListener('mouseout', onLeave);
    };
  }, []);

  return (
    <>
      {/* Dot — main cursor */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #7C6AF7, #22D3EE)',
          pointerEvents: 'none',
          zIndex: 99999,
          mixBlendMode: 'screen',
          boxShadow: '0 0 10px rgba(124,106,247,0.8), 0 0 20px rgba(34,211,238,0.4)',
          transition: 'width 0.2s, height 0.2s',
        }}
      />

      {/* Ring — follows with lag */}
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 28,
          height: 28,
          borderRadius: '50%',
          border: '1px solid rgba(124,106,247,0.6)',
          pointerEvents: 'none',
          zIndex: 99998,
          background: 'rgba(124,106,247,0.04)',
          backdropFilter: 'blur(2px)',
          transition: 'width 0.3s cubic-bezier(0.16,1,0.3,1), height 0.3s cubic-bezier(0.16,1,0.3,1), opacity 0.2s',
        }}
      />

      {/* Contextual label */}
      <div
        ref={labelRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '10px',
          color: '#C4B8FF',
          letterSpacing: '0.1em',
          pointerEvents: 'none',
          zIndex: 99999,
          opacity: 0,
          transition: 'opacity 0.2s',
          whiteSpace: 'nowrap',
        }}
      />
    </>
  );
}
