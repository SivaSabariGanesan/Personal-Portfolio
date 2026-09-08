// src/components/CustomCursor.jsx
// Signature magnetic liquid cursor with spring physics and contextual action morphing
// Palette: Steel Blue (#315A72) & Graphite (#17212B)

import React, { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef   = useRef(null);
  const ringRef  = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    // Only enable on fine pointer (desktop / mouse)
    if (window.matchMedia('(pointer: coarse)').matches) return;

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

    let ringVX = 0, ringVY = 0;
    const spring = 0.14;
    const damping = 0.76;

    function lerp(a, b, t) { return a + (b - a) * t; }

    function animate() {
      // Main center dot follows fast
      dotX = lerp(dotX, mouseX, 0.85);
      dotY = lerp(dotY, mouseY, 0.85);
      dot.style.transform = `translate(${dotX - 3.5}px, ${dotY - 3.5}px)`;

      // Ring with spring inertia
      ringVX += (mouseX - ringX) * spring;
      ringVY += (mouseY - ringY) * spring;
      ringVX *= damping;
      ringVY *= damping;
      ringX += ringVX;
      ringY += ringVY;

      const ringSize = isHovering ? 54 : isPointer ? 38 : 26;
      const ringOpacity = isHovering ? 0.75 : isPointer ? 0.5 : 0.28;

      ring.style.transform = `translate(${ringX - ringSize / 2}px, ${ringY - ringSize / 2}px)`;
      ring.style.width  = `${ringSize}px`;
      ring.style.height = `${ringSize}px`;
      ring.style.opacity = ringOpacity;

      // Contextual action label
      if (lbl) {
        lbl.style.transform = `translate(${mouseX + 16}px, ${mouseY - 10}px)`;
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
      const el = e.target.closest('a, button, .tilt-card, [role="button"], input, textarea');
      if (!el) {
        isPointer = false;
        isHovering = false;
        currentLabel = '';
        return;
      }

      const tag = el.tagName.toLowerCase();
      isPointer = true;
      isHovering = el.classList.contains('tilt-card') || el.classList.contains('project-card');

      if (el.dataset?.cursor) {
        currentLabel = el.dataset.cursor;
      } else if (tag === 'a' && el.href?.startsWith('http')) {
        currentLabel = 'VISIT';
      } else if (el.classList.contains('tilt-card')) {
        currentLabel = 'EXPLORE';
      } else if (tag === 'button') {
        currentLabel = 'CLICK';
      } else {
        currentLabel = '';
      }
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
      {/* Center Dot */}
      <div
        ref={dotRef}
        className="hidden md:block"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 7,
          height: 7,
          borderRadius: '50%',
          backgroundColor: '#315A72',
          pointerEvents: 'none',
          zIndex: 99999,
          boxShadow: '0 0 8px rgba(49, 90, 114, 0.7)',
          transition: 'background-color 0.2s',
        }}
      />

      {/* Spring Ring */}
      <div
        ref={ringRef}
        className="hidden md:block"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 26,
          height: 26,
          borderRadius: '50%',
          border: '1.5px solid #315A72',
          pointerEvents: 'none',
          zIndex: 99998,
          background: 'rgba(49, 90, 114, 0.06)',
          backdropFilter: 'blur(1px)',
          transition: 'width 0.28s cubic-bezier(0.16, 1, 0.3, 1), height 0.28s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s',
        }}
      />

      {/* Contextual Action Label */}
      <div
        ref={labelRef}
        className="hidden md:block"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          fontFamily: 'var(--font-mono)',
          fontSize: '9px',
          fontWeight: 600,
          color: '#17212B',
          background: 'rgba(233, 238, 242, 0.92)',
          padding: '2px 6px',
          borderRadius: '3px',
          border: '1px solid #C7D0D7',
          letterSpacing: '0.12em',
          pointerEvents: 'none',
          zIndex: 99999,
          opacity: 0,
          boxShadow: '0 2px 6px rgba(23, 33, 43, 0.08)',
          transition: 'opacity 0.2s',
          whiteSpace: 'nowrap',
        }}
      />
    </>
  );
}
