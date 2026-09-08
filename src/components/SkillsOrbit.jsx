// src/components/SkillsOrbit.jsx
// 3D CSS orbital rings with glowing skill chips — a signature visual for the stack section

import React, { useEffect, useRef, useState } from 'react';
import { skillCategories } from '../data/skills';

const RING_CONFIGS = [
  {
    label: 'Languages',
    radius: 170,
    speed: 30,
    direction: 1,
    color: '#7C6AF7',
    glow: 'rgba(124,106,247,0.3)',
    skills: ['JavaScript', 'TypeScript', 'Python', 'Java', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    label: 'Frameworks',
    radius: 240,
    speed: 45,
    direction: -1,
    color: '#22D3EE',
    glow: 'rgba(34,211,238,0.3)',
    skills: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'Django', 'FastAPI', 'Tailwind CSS'],
  },
  {
    label: 'Tools & Infra',
    radius: 310,
    speed: 60,
    direction: 1,
    color: '#F472B6',
    glow: 'rgba(244,114,182,0.25)',
    skills: ['PostgreSQL', 'Redis', 'MongoDB', 'Docker', 'Git', 'Coolify', 'REST APIs'],
  },
];

function OrbitRing({ config, paused }) {
  const ringRef = useRef(null);
  const angleRef = useRef(0);
  const frameRef = useRef(null);

  useEffect(() => {
    const skillCount = config.skills.length;

    const animate = (timestamp) => {
      if (!paused) {
        angleRef.current += config.direction * (360 / (config.speed * 60));
      }

      const ring = ringRef.current;
      if (!ring) { frameRef.current = requestAnimationFrame(animate); return; }

      const chips = ring.querySelectorAll('.orbit-chip');
      chips.forEach((chip, i) => {
        const angle = (angleRef.current + (360 / skillCount) * i) * (Math.PI / 180);
        const x = Math.cos(angle) * config.radius;
        const y = Math.sin(angle) * config.radius * 0.38; // flatten to ellipse
        const z = Math.sin(angle) * config.radius; // depth

        // Normalize z for opacity/scale
        const normalZ = (z + config.radius) / (2 * config.radius); // 0..1
        const scale = 0.6 + normalZ * 0.55;
        const opacity = 0.3 + normalZ * 0.7;

        chip.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
        chip.style.opacity = opacity;
        chip.style.zIndex = Math.round(normalZ * 100);
      });

      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, [config, paused]);

  return (
    <div
      ref={ringRef}
      className="absolute inset-0 flex items-center justify-center"
      style={{ pointerEvents: 'none' }}
    >
      {/* Ring ellipse */}
      <div
        className="absolute"
        style={{
          width: config.radius * 2,
          height: config.radius * 0.76,
          borderRadius: '50%',
          border: `1px solid ${config.color}18`,
          boxShadow: `0 0 20px ${config.color}08, inset 0 0 20px ${config.color}04`,
          pointerEvents: 'none',
        }}
      />

      {/* Skill chips */}
      {config.skills.map((skill) => (
        <div
          key={skill}
          className="orbit-chip absolute flex items-center justify-center"
          style={{
            pointerEvents: 'auto',
            willChange: 'transform, opacity',
            transition: 'filter 0.2s',
          }}
        >
          <div
            className="whitespace-nowrap px-3 py-1 rounded-full text-[11px] font-mono font-medium select-none"
            style={{
              background: `rgba(6,6,8,0.85)`,
              border: `1px solid ${config.color}35`,
              color: config.color,
              backdropFilter: 'blur(8px)',
              boxShadow: `0 0 10px ${config.color}15`,
            }}
            onMouseEnter={e => {
              e.currentTarget.style.boxShadow = `0 0 20px ${config.glow}, 0 0 40px ${config.glow}`;
              e.currentTarget.style.borderColor = `${config.color}80`;
              e.currentTarget.style.background = `${config.color}15`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.boxShadow = `0 0 10px ${config.color}15`;
              e.currentTarget.style.borderColor = `${config.color}35`;
              e.currentTarget.style.background = 'rgba(6,6,8,0.85)';
            }}
          >
            {skill}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function SkillsOrbit() {
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="stack" ref={sectionRef} className="py-24 md:py-32 relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="orb orb-violet absolute" style={{ width: 400, height: 400, top: '20%', left: '60%', opacity: 0.3 }} />
        <div className="orb orb-cyan absolute" style={{ width: 300, height: 300, top: '50%', left: '10%', opacity: 0.2 }} />
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div
          className="mb-4"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.8s ease, transform 0.8s ease',
          }}
        >
          <div className="section-label mb-2">003 — ARSENAL</div>
          <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl mb-3">
            The Stack.
          </h2>
          <p className="text-[#8B8FA8] text-sm max-w-md">
            Tools and technologies I reach for. Hover to explore — click to pause.
          </p>
        </div>

        {/* Orbital display */}
        <div
          className="relative mx-auto mt-8"
          style={{
            width: '100%',
            maxWidth: 700,
            height: 340,
            opacity: visible ? 1 : 0,
            transition: 'opacity 1s ease 0.4s',
          }}
          onClick={() => setPaused(p => !p)}
          title={paused ? 'Click to resume' : 'Click to pause'}
        >
          {/* Center nucleus */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="relative flex items-center justify-center w-20 h-20 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(124,106,247,0.2) 0%, rgba(6,6,8,0) 70%)',
                border: '1px solid rgba(124,106,247,0.25)',
                boxShadow: '0 0 30px rgba(124,106,247,0.2), 0 0 60px rgba(124,106,247,0.08)',
              }}
            >
              <div
                className="text-xs font-mono text-center leading-tight"
                style={{ color: '#C4B8FF' }}
              >
                <div className="text-lg font-display font-bold">SSG</div>
                <div className="text-[9px] text-[#4B4F66] tracking-widest uppercase mt-0.5">Dev</div>
              </div>
              {/* Pulse rings */}
              {[1, 2, 3].map(i => (
                <div
                  key={i}
                  className="absolute rounded-full border border-[rgba(124,106,247,0.1)]"
                  style={{
                    width: 20 + i * 25,
                    height: 20 + i * 25,
                    animation: `pulseGlow ${2 + i * 0.7}s ease-in-out infinite`,
                    animationDelay: `${i * 0.4}s`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Orbital rings */}
          {RING_CONFIGS.map((ring, i) => (
            <OrbitRing key={ring.label} config={ring} paused={paused} />
          ))}

          {/* Pause indicator */}
          {paused && (
            <div
              className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] font-mono text-[#4B4F66] tracking-widest uppercase animate-pulse"
            >
              ⏸ Paused — click to resume
            </div>
          )}
        </div>

        {/* Legend */}
        <div
          className="flex flex-wrap justify-center gap-6 mt-6"
          style={{
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.8s ease 0.8s',
          }}
        >
          {RING_CONFIGS.map((ring) => (
            <div key={ring.label} className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: ring.color, boxShadow: `0 0 8px ${ring.glow}` }}
              />
              <span className="text-xs font-mono text-[#4B4F66] uppercase tracking-wider">
                {ring.label}
              </span>
            </div>
          ))}
        </div>

        {/* Additional skills flat list */}
        <div
          className="mt-12 pt-10 border-t border-[rgba(30,33,48,0.6)]"
          style={{
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.8s ease 1s',
          }}
        >
          <div className="text-xs font-mono text-[#4B4F66] uppercase tracking-widest mb-4">Also fluent in</div>
          <div className="flex flex-wrap gap-2">
            {['WebSockets', 'SSE', 'JWT', 'OAuth 2.0', 'PayU', 'Razorpay', 'Cashfree', 'Google Maps API', 'Postman', 'VS Code', 'Chrome DevTools'].map(s => (
              <span key={s} className="tag-cosmic">{s}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
