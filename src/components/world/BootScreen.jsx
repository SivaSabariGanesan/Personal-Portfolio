// src/components/world/BootScreen.jsx
// Boot / entry experience — minimal, fast, cinematic
// Detects returning visitors via localStorage for skip affordance

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from '../../lib/scroll';

export default function BootScreen({ onEnter }) {
  const screenRef  = useRef(null);
  const lineARef   = useRef(null);
  const lineBRef   = useRef(null);
  const lineCRef   = useRef(null);
  const btnRef     = useRef(null);
  const skipRef    = useRef(null);
  const scanRef    = useRef(null);

  const [hasVisited] = useState(() => {
    try { return !!localStorage.getItem('ssg-world-visited'); } catch { return false; }
  });

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.1 });

    tl.fromTo(lineARef.current,
      { opacity: 0, y: 6 },
      { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
    )
    .fromTo(lineBRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.6, ease: 'none' },
      '+=0.15'
    )
    .fromTo(lineCRef.current,
      { opacity: 0, y: 4 },
      { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' },
      '+=0.2'
    )
    .fromTo([btnRef.current, skipRef.current],
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out' },
      '+=0.2'
    );
  }, []);

  const handleEnter = () => {
    try { localStorage.setItem('ssg-world-visited', '1'); } catch {}

    const tl = gsap.timeline({ onComplete: onEnter });

    // Scan line effect
    tl.fromTo(scanRef.current,
      { y: '-100%', opacity: 1 },
      { y: '100vh', duration: 0.55, ease: 'power2.in' }
    )
    // Collapse and exit
    .to(screenRef.current,
      {
        clipPath: 'inset(50% 0% 50% 0%)',
        duration: 0.45,
        ease: 'power3.inOut',
      },
      '-=0.1'
    )
    .to(screenRef.current,
      { opacity: 0, duration: 0.2, ease: 'none' }
    );
  };

  return (
    <div
      ref={screenRef}
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center"
      style={{
        background: 'var(--color-obsidian)',
        clipPath: 'inset(0% 0% 0% 0%)',
      }}
    >
      {/* Scan line — used in exit animation */}
      <div
        ref={scanRef}
        className="absolute inset-x-0 h-px pointer-events-none opacity-0"
        style={{ background: 'var(--color-orange)', top: 0, zIndex: 10 }}
      />

      {/* Grid background */}
      <div className="env-grid" style={{ opacity: 0.15 }} />

      <div className="text-center select-none px-6">
        {/* Monogram */}
        <div
          ref={lineARef}
          className="mb-8 opacity-0"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.75rem',
            letterSpacing: '0.4em',
            color: 'var(--color-muted)',
          }}
        >
          SSG
        </div>

        {/* System status — typewriter feel via GSAP opacity */}
        <div
          ref={lineBRef}
          className="mb-1 opacity-0"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            letterSpacing: '0.18em',
            color: 'var(--color-muted)',
          }}
        >
          SYSTEM INITIALIZING...
        </div>
        <div
          ref={lineCRef}
          className="mb-12 opacity-0"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            letterSpacing: '0.18em',
            color: 'var(--color-orange)',
          }}
        >
          WORLD 01 / ONLINE
        </div>

        {/* Enter button */}
        <div className="flex flex-col items-center gap-4">
          <button
            ref={btnRef}
            onClick={handleEnter}
            className="btn-world opacity-0"
            style={{ fontSize: '0.72rem', padding: '0.75rem 2.5rem' }}
            data-cursor="active"
          >
            [ ENTER THE WORLD ]
          </button>

          <button
            ref={skipRef}
            onClick={handleEnter}
            className="opacity-0"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.6rem',
              letterSpacing: '0.12em',
              color: 'var(--color-muted)',
              background: 'none',
              border: 'none',
              textDecoration: 'underline',
              textDecorationColor: 'var(--color-grid)',
            }}
          >
            {hasVisited ? '→ Return to Portfolio' : '→ Skip Experience'}
          </button>
        </div>
      </div>

      {/* Corner coordinates */}
      <div className="text-coord absolute bottom-6 left-6">32.4°N 80.2°E</div>
      <div className="text-coord absolute bottom-6 right-6">2025 / 2027</div>
      <div className="text-coord absolute top-6 left-6">SSG.WORLD</div>
      <div
        className="text-coord absolute top-6 right-6"
        style={{ color: 'var(--color-orange)' }}
      >
        ●
      </div>
    </div>
  );
}
