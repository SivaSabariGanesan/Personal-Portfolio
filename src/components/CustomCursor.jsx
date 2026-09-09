// src/components/CustomCursor.jsx
// Custom magnetic cursor — bone dot + grid ring, morphs on interaction
// Signal orange on hover over interactive elements

import React, { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const dot  = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mx = -100, my = -100;
    let rx = -100, ry = -100;
    let vx = 0, vy = 0;
    let isHover = false;
    let isActive = false;
    let frame;

    const spring = 0.12;
    const damp   = 0.76;
    const lerp = (a, b, t) => a + (b - a) * t;

    const tick = () => {
      // Dot follows instantly
      dot.style.transform = `translate(${mx - 3}px, ${my - 3}px)`;

      // Ring with spring physics
      vx += (mx - rx) * spring;
      vy += (my - ry) * spring;
      vx *= damp;
      vy *= damp;
      rx += vx;
      ry += vy;

      const size = isActive ? 48 : isHover ? 32 : 20;
      ring.style.transform  = `translate(${rx - size / 2}px, ${ry - size / 2}px)`;
      ring.style.width      = `${size}px`;
      ring.style.height     = `${size}px`;
      ring.style.borderColor = isHover ? 'var(--color-orange)' : 'var(--color-muted)';
      dot.style.background   = isHover ? 'var(--color-orange)' : 'var(--color-bone)';

      frame = requestAnimationFrame(tick);
    };
    tick();

    const onMove = (e) => { mx = e.clientX; my = e.clientY; };
    const onEnter = (e) => {
      const el = e.target.closest('a, button, [data-cursor]');
      isHover  = !!el;
      isActive = el?.dataset?.cursor === 'active';
    };
    const onLeave = () => { isHover = false; isActive = false; };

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
      {/* Center dot */}
      <div
        ref={dotRef}
        className="hidden md:block fixed top-0 left-0 pointer-events-none z-[99999]"
        style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: 'var(--color-bone)',
          transition: 'background 0.2s ease',
        }}
      />
      {/* Spring ring */}
      <div
        ref={ringRef}
        className="hidden md:block fixed top-0 left-0 pointer-events-none z-[99998]"
        style={{
          width: 20,
          height: 20,
          borderRadius: '50%',
          border: '1px solid var(--color-muted)',
          transition: 'width 0.25s var(--ease-world), height 0.25s var(--ease-world), border-color 0.2s ease',
        }}
      />
    </>
  );
}
