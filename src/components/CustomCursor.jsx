// src/components/CustomCursor.jsx
// Subtle, lightweight precision tracking dot that complements the native cursor.

import React, { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);

  useEffect(() => {
    // Only on fine-pointer devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const dot = dotRef.current;
    if (!dot) return;

    let mx = -100, my = -100;
    let rx = -100, ry = -100;
    let frame;

    const tick = () => {
      rx += (mx - rx) * 0.25;
      ry += (my - ry) * 0.25;
      dot.style.transform = `translate3d(${rx - 3}px, ${ry - 3}px, 0)`;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const onMouseMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      className="hidden md:block fixed top-0 left-0 pointer-events-none z-[99999] rounded-full"
      style={{
        width: 6,
        height: 6,
        backgroundColor: '#FF5A1F',
        boxShadow: '0 0 8px rgba(255, 90, 31, 0.6)',
        opacity: 0.65,
        willChange: 'transform',
      }}
    />
  );
}
