// src/components/ProjectCard3D.jsx
// 3D perspective card with real-time mouse tilt, holographic shimmer, spotlight glow

import React, { useRef, useState } from 'react';
import { ArrowUpRight, ExternalLink, GitBranch } from 'lucide-react';

export default function ProjectCard3D({ project, large = false }) {
  const cardRef = useRef(null);
  const [style, setStyle] = useState({});
  const [glowStyle, setGlowStyle] = useState({});
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * -12;
    const rotY = ((x - cx) / cx) * 12;

    setStyle({
      transform: `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02, 1.02, 1.02)`,
      transition: 'transform 0.05s ease-out',
    });

    // Spotlight glow follows cursor
    setGlowStyle({
      background: `radial-gradient(circle 200px at ${x}px ${y}px, rgba(124,106,247,0.12) 0%, transparent 80%)`,
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
    });
    setGlowStyle({});
    setHovered(false);
  };

  const { title, subtitle, description, stats, tags, live, github, color, icon } = project;
  const accentColor = color || '#7C6AF7';

  return (
    <div
      ref={cardRef}
      className="project-card holo-card rounded-2xl overflow-hidden relative"
      style={{
        ...style,
        background: 'rgba(10,11,15,0.8)',
        border: `1px solid rgba(30,33,48,0.9)`,
        backdropFilter: 'blur(20px)',
        willChange: 'transform',
        cursor: 'none',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* Spotlight overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none rounded-2xl" style={glowStyle} />

      {/* Shimmer border on hover */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none z-10"
        style={{
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.3s',
          background: `linear-gradient(135deg, ${accentColor}20, transparent 50%, rgba(34,211,238,0.1))`,
        }}
      />

      {/* Colored top stripe */}
      <div
        className="absolute top-0 left-0 right-0 h-px z-20"
        style={{
          background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
          opacity: hovered ? 1 : 0.4,
          transition: 'opacity 0.3s',
        }}
      />

      <div className={`relative z-20 p-6 ${large ? 'lg:p-8' : ''} flex flex-col h-full`}>
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-3">
            <div
              className="text-2xl flex items-center justify-center w-12 h-12 rounded-xl"
              style={{
                background: `linear-gradient(135deg, ${accentColor}20, ${accentColor}10)`,
                border: `1px solid ${accentColor}30`,
                boxShadow: hovered ? `0 0 20px ${accentColor}30` : 'none',
                transition: 'box-shadow 0.3s',
              }}
            >
              {icon}
            </div>
            <div>
              <div
                className="text-xs font-mono uppercase tracking-widest mb-1"
                style={{ color: accentColor }}
              >
                {subtitle}
              </div>
              <h3 className="text-lg font-display font-bold text-[#F0F0F5] leading-tight">
                {title}
              </h3>
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-2">
            {github && (
              <a
                href={github} target="_blank" rel="noreferrer"
                className="flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-200"
                style={{
                  background: 'rgba(30,33,48,0.8)',
                  border: '1px solid rgba(42,45,62,0.8)',
                  color: '#8B8FA8',
                }}
                onMouseEnter={e => { e.currentTarget.style.color = '#F0F0F5'; e.currentTarget.style.borderColor = `${accentColor}60`; }}
                onMouseLeave={e => { e.currentTarget.style.color = '#8B8FA8'; e.currentTarget.style.borderColor = 'rgba(42,45,62,0.8)'; }}
              >
                <ArrowUpRight size={14} />
              </a>
            )}
            {live && (
              <a
                href={live} target="_blank" rel="noreferrer"
                className="flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-200"
                style={{
                  background: `${accentColor}20`,
                  border: `1px solid ${accentColor}40`,
                  color: accentColor,
                }}
                onMouseEnter={e => { e.currentTarget.style.background = `${accentColor}35`; e.currentTarget.style.boxShadow = `0 0 12px ${accentColor}30`; }}
                onMouseLeave={e => { e.currentTarget.style.background = `${accentColor}20`; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-[#8B8FA8] leading-relaxed mb-5 flex-1">
          {description}
        </p>

        {/* Stats grid */}
        {stats && stats.length > 0 && (
          <div
            className="grid grid-cols-2 gap-2 mb-5 p-3 rounded-xl"
            style={{ background: 'rgba(15,17,22,0.6)', border: '1px solid rgba(30,33,48,0.6)' }}
          >
            {stats.map((s, i) => (
              <div key={i} className="text-center py-1">
                <div
                  className="text-base font-display font-bold"
                  style={{ color: accentColor }}
                >
                  {s.value}
                </div>
                <div className="text-[10px] text-[#4B4F66] font-mono uppercase tracking-wider mt-0.5">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-[10px] font-mono rounded-md"
              style={{
                background: `${accentColor}10`,
                border: `1px solid ${accentColor}25`,
                color: accentColor,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
