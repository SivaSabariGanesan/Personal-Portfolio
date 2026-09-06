// src/components/GeometricDecorations.jsx
import React from 'react';

// Geometric Logo Mark
export function LogoMark({ className = 'w-4 h-4', color = '#9B8AFB' }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M2 2H14V14H2V2Z" stroke={color} strokeWidth="1.5" />
      <path d="M6 6H10V10H6V6Z" fill={color} />
    </svg>
  );
}

// 5x5 (or configurable) Dot Grid pattern
export function DotGrid({ rows = 5, cols = 5, className = '' }) {
  return (
    <div
      className={`grid gap-2 pointer-events-none select-none ${className}`}
      style={{
        gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
        gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
      }}
    >
      {Array.from({ length: rows * cols }).map((_, i) => (
        <span key={i} className="w-1 h-1 rounded-full bg-[#292C33] block" />
      ))}
    </div>
  );
}

// Overlapping outlined squares
export function OverlappingSquares({ className = '' }) {
  return (
    <div className={`relative w-20 h-20 pointer-events-none select-none ${className}`}>
      <div className="absolute top-0 left-0 w-14 h-14 border border-[#383C45] rounded-sm" />
      <div className="absolute bottom-0 right-0 w-14 h-14 border border-[#292C33] rounded-sm" />
    </div>
  );
}

// Section Header with # prefix and horizontal accent line
export function SectionHeader({ title, subtitle, line = true, className = '' }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <h2 className="text-[#E8E8EA] text-xl md:text-2xl font-bold flex items-center whitespace-nowrap font-mono">
        <span className="text-[#9B8AFB] mr-1">#</span>
        <span className="tracking-tight">{title}</span>
      </h2>
      {line && <div className="h-px bg-[#292C33] flex-1 max-w-xs" />}
      {subtitle && <span className="text-[#6F737D] text-xs ml-2 whitespace-nowrap font-mono">{subtitle}</span>}
    </div>
  );
}

// Page Header with / prefix (e.g. /projects, /about-me, /contacts)
export function PageHeader({ title, subtitle, className = '' }) {
  return (
    <div className={`mb-10 ${className}`}>
      <h1 className="text-[#E8E8EA] text-2xl md:text-3xl font-bold flex items-center mb-2 font-mono">
        <span className="text-[#9B8AFB] mr-1.5">&gt;</span>
        <span>{title}</span>
      </h1>
      {subtitle && <p className="text-[#A1A4AD] text-xs md:text-sm font-sans">{subtitle}</p>}
    </div>
  );
}
