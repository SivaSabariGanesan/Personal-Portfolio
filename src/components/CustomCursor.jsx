// src/components/CustomCursor.jsx
// Signature High-Precision Engineering Cursor — Filmbot/Cinematic Style
// Features trailing fluid physics, magnetic hover scaling, glow ring, click shockwave ripple, and contextual label

import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef    = useRef(null);
  const ringRef   = useRef(null);
  const labelRef  = useRef(null);
  const rippleRef = useRef(null);

  useEffect(() => {
    // Only enable for fine-pointer desktop devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const dot    = dotRef.current;
    const ring   = ringRef.current;
    const label  = labelRef.current;
    const ripple = rippleRef.current;
    if (!dot || !ring) return;

    let mx = -100, my = -100;
    let rx = -100, ry = -100;
    let isHover = false;
    let isAction = false;
    let hoverText = '';
    let isClicking = false;
    let frame;

    const lerp = (start, end, factor) => start + (end - start) * factor;

    const tick = () => {
      // Instant precision dot tracking
      dot.style.transform = `translate3d(${mx - 3}px, ${my - 3}px, 0)`;

      // Fluid outer ring interpolation
      rx = lerp(rx, mx, 0.18);
      ry = lerp(ry, my, 0.18);

      const size = isAction ? 54 : isHover ? 38 : 22;
      ring.style.transform = `translate3d(${rx - size / 2}px, ${ry - size / 2}px, 0)`;
      ring.style.width = `${size}px`;
      ring.style.height = `${size}px`;

      if (label) {
        label.style.transform = `translate3d(${rx + 16}px, ${ry + 16}px, 0)`;
      }

      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const onMouseMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
    };

    const onMouseOver = (e) => {
      const el = e.target.closest('a, button, [data-cursor]');
      if (el) {
        isHover = true;
        isAction = el.dataset.cursor === 'active';
        hoverText = el.getAttribute('data-cursor-text') || (isAction ? 'EXPLORE' : '');
        
        ring.style.borderColor = '#00E5FF';
        ring.style.backgroundColor = isAction ? 'rgba(0, 229, 255, 0.12)' : 'rgba(0, 229, 255, 0.06)';
        ring.style.boxShadow = '0 0 20px rgba(0, 229, 255, 0.35)';
        dot.style.backgroundColor = '#00E5FF';
        dot.style.boxShadow = '0 0 10px #00E5FF';

        if (label && hoverText) {
          label.innerText = hoverText;
          label.style.opacity = '1';
        }
      }
    };

    const onMouseOut = (e) => {
      const el = e.target.closest('a, button, [data-cursor]');
      if (el) {
        isHover = false;
        isAction = false;
        hoverText = '';
        
        ring.style.borderColor = 'rgba(245, 242, 237, 0.3)';
        ring.style.backgroundColor = 'transparent';
        ring.style.boxShadow = 'none';
        dot.style.backgroundColor = '#F5F2ED';
        dot.style.boxShadow = 'none';

        if (label) {
          label.style.opacity = '0';
        }
      }
    };

    const onMouseDown = (e) => {
      isClicking = true;
      if (ripple) {
        ripple.style.transform = `translate3d(${e.clientX - 24}px, ${e.clientY - 24}px, 0) scale(1)`;
        ripple.style.opacity = '0.75';
        setTimeout(() => {
          ripple.style.transform = `translate3d(${e.clientX - 24}px, ${e.clientY - 24}px, 0) scale(2.2)`;
          ripple.style.opacity = '0';
        }, 10);
      }
      ring.style.transform += ' scale(0.85)';
    };

    const onMouseUp = () => {
      isClicking = false;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseover', onMouseOver, { passive: true });
    document.addEventListener('mouseout', onMouseOut, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, []);

  return (
    <>
      {/* 01: Precision Laser Center Dot */}
      <div
        ref={dotRef}
        className="hidden md:block fixed top-0 left-0 pointer-events-none z-[99999] rounded-full"
        style={{
          width: 6,
          height: 6,
          background: '#F5F2ED',
          transition: 'background 0.2s ease, box-shadow 0.2s ease',
          willChange: 'transform',
        }}
      />

      {/* 02: Fluid Outer Precision Ring */}
      <div
        ref={ringRef}
        className="hidden md:block fixed top-0 left-0 pointer-events-none z-[99998] rounded-full"
        style={{
          width: 22,
          height: 22,
          border: '1px solid rgba(245, 242, 237, 0.3)',
          transition: 'width 0.28s cubic-bezier(0.16, 1, 0.3, 1), height 0.28s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease',
          willChange: 'transform, width, height',
        }}
      />

      {/* 03: Click Shockwave Ripple */}
      <div
        ref={rippleRef}
        className="hidden md:block fixed top-0 left-0 pointer-events-none z-[99997] rounded-full border border-cyan"
        style={{
          width: 48,
          height: 48,
          opacity: 0,
          transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease',
          willChange: 'transform, opacity',
        }}
      />

      {/* 04: Floating Contextual Mini Label */}
      <div
        ref={labelRef}
        className="hidden md:block fixed top-0 left-0 pointer-events-none z-[99999] text-[0.55rem] font-mono tracking-widest text-cyan font-bold opacity-0 transition-opacity duration-200 bg-obsidian/80 px-1.5 py-0.5 border border-cyan/40 backdrop-blur-sm rounded-[2px]"
        style={{ willChange: 'transform, opacity' }}
      />
    </>
  );
}
