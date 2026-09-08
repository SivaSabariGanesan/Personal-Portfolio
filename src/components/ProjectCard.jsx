// src/components/ProjectCard.jsx
// Peak 3D Project Cards for /projects page with Tilt3D perspective and glassmorphism

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Github } from './BrandIcons';
import Tilt3D from './Tilt3D';

export default function ProjectCard({ project, index }) {
  const { title, subtitle, description, tags, live, github } = project;
  const num = String(index + 1).padStart(2, '0');

  return (
    <Tilt3D
      className="p-6 rounded-2xl glass-card border border-cool-gray shadow-md flex flex-col justify-between h-full hover:border-steel hover:shadow-xl transition-all duration-300 group"
      maxTilt={8}
      scale={1.02}
      spotlightColor="rgba(49, 90, 114, 0.16)"
    >
      <div style={{ transform: 'translateZ(15px)' }}>
        {/* Top Number & Mockup Header */}
        <div className="flex items-start justify-between mb-4">
          <span className="font-mono text-xs font-bold text-steel">{num}</span>

          {/* Mini Preview Window Badge */}
          <div className="w-16 h-10 rounded-md border border-cool-gray bg-surface p-1 flex flex-col justify-between overflow-hidden shadow-inner">
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E06C75]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#E5C07B]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#98C379]" />
            </div>
            <div className="h-1.5 w-full bg-cool-gray/50 rounded-sm" />
            <div className="h-1.5 w-2/3 bg-steel/40 rounded-sm" />
          </div>
        </div>

        {/* Title & Subtitle */}
        <h3 className="text-graphite text-lg font-serif font-medium group-hover:text-steel transition-colors mb-1">
          {title}
        </h3>
        <div className="text-slate text-xs font-mono mb-3">
          {subtitle}
        </div>

        {/* Description */}
        <p className="text-charcoal text-xs sm:text-sm leading-relaxed mb-6 font-sans">
          {description}
        </p>
      </div>

      <div style={{ transform: 'translateZ(12px)' }}>
        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5 font-mono">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] px-2 py-0.5 rounded bg-surface text-charcoal border border-cool-gray/70"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Bottom Actions */}
        <div className="flex items-center gap-3 pt-3 border-t border-cool-gray/70">
          {live && live !== '#' && (
            <a
              href={live}
              target="_blank"
              rel="noreferrer"
              className="btn-primary text-xs py-1.5 px-3 flex items-center gap-1 shadow-sm"
              data-cursor="VISIT"
            >
              <span>Live Site</span>
              <ArrowUpRight size={13} />
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost text-xs py-1.5 px-3 flex items-center gap-1.5"
              data-cursor="SOURCE"
            >
              <Github size={13} />
              <span>Source</span>
            </a>
          )}
        </div>
      </div>
    </Tilt3D>
  );
}

// Small Project Card (used in /projects page)
export function SmallProjectCard({ project }) {
  const { title, description, tags, live, github } = project;

  return (
    <Tilt3D
      className="p-5 rounded-xl glass-card border border-cool-gray flex flex-col justify-between h-full hover:border-steel hover:shadow-md transition-all duration-300"
      maxTilt={6}
      scale={1.02}
      spotlightColor="rgba(49, 90, 114, 0.12)"
    >
      <div style={{ transform: 'translateZ(12px)' }}>
        <h4 className="text-graphite font-serif font-medium text-base mb-2">{title}</h4>
        <p className="text-slate text-xs leading-relaxed mb-4 font-sans">{description}</p>
      </div>

      <div style={{ transform: 'translateZ(10px)' }}>
        <div className="flex flex-wrap gap-1 mb-4 font-mono">
          {tags.map((t) => (
            <span key={t} className="text-[10px] px-1.5 py-0.5 rounded bg-surface text-slate border border-cool-gray/50">
              {t}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2 pt-2.5 border-t border-cool-gray/70">
          {live && live !== '#' && (
            <a
              href={live}
              target="_blank"
              rel="noreferrer"
              className="text-steel font-medium text-xs flex items-center gap-1 font-mono hover:underline"
            >
              <span>Live</span>
              <ArrowUpRight size={12} />
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="text-slate text-xs hover:text-steel flex items-center gap-1 font-mono ml-auto"
            >
              <Github size={12} />
              <span>Code</span>
            </a>
          )}
        </div>
      </div>
    </Tilt3D>
  );
}
