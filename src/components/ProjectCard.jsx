// src/components/ProjectCard.jsx
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Github } from './BrandIcons';

export default function ProjectCard({ project, index }) {
  const { title, subtitle, description, tags, live, github } = project;
  const num = String(index + 1).padStart(2, '0');

  return (
    <div className="border border-border bg-card rounded-xl p-5 sm:p-6 flex flex-col justify-between h-full hover:border-gold/50 transition-all duration-200 group">
      <div>
        {/* Top Number & Mockup Header */}
        <div className="flex items-start justify-between mb-4">
          <span className="text-muted font-mono text-xs font-semibold">{num}</span>
          
          {/* Subtle Mini Preview Window Badge */}
          <div className="w-16 h-10 rounded border border-border/80 bg-card-dark p-1 flex flex-col justify-between overflow-hidden opacity-80 group-hover:opacity-100 transition-opacity">
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 inline-block" />
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 inline-block" />
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
            </div>
            <div className="h-2 w-full bg-border/40 rounded-sm" />
            <div className="h-2 w-2/3 bg-gold/30 rounded-sm" />
          </div>
        </div>

        {/* Title & Subtitle */}
        <h3 className="text-white text-base sm:text-lg font-bold font-mono group-hover:text-gold transition-colors mb-1">
          {title}
        </h3>
        <div className="text-muted text-xs font-mono mb-3">
          {subtitle}
        </div>

        {/* Description */}
        <p className="text-gray text-xs sm:text-sm leading-relaxed mb-6 font-sans">
          {description}
        </p>
      </div>

      <div>
        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5 font-mono">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] px-2 py-0.5 rounded bg-[#151B27] text-slate-300 border border-border/70"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Bottom Actions */}
        <div className="flex items-center gap-3 pt-3 border-t border-border/60">
          {live && live !== '#' && (
            <a
              href={live}
              target="_blank"
              rel="noreferrer"
              className="btn-dark text-xs py-1.5 px-3 flex items-center gap-1 hover:border-gold hover:text-gold"
            >
              <span>Live</span>
              <ArrowUpRight size={13} />
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="btn-dark text-xs py-1.5 px-3 flex items-center gap-1.5 hover:border-gold hover:text-gold"
            >
              <Github size={13} />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

// Small Project Card (used in /projects page)
export function SmallProjectCard({ project }) {
  const { title, description, tags, live, github } = project;

  return (
    <div className="border border-border bg-card rounded-xl p-5 flex flex-col justify-between h-full hover:border-gold/40 transition-colors">
      <div>
        <h4 className="text-white font-bold text-base font-mono mb-2">{title}</h4>
        <p className="text-gray text-xs leading-relaxed mb-4">{description}</p>
      </div>

      <div>
        <div className="flex flex-wrap gap-1 mb-4">
          {tags.map((t) => (
            <span key={t} className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-bg text-muted border border-border">
              {t}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2 pt-2 border-t border-border/60">
          {live && live !== '#' && (
            <a href={live} target="_blank" rel="noreferrer" className="text-gold text-xs hover:underline flex items-center gap-1 font-mono">
              <span>Live</span>
              <ArrowUpRight size={12} />
            </a>
          )}
          {github && (
            <a href={github} target="_blank" rel="noreferrer" className="text-slate-400 text-xs hover:text-white flex items-center gap-1 font-mono ml-auto">
              <Github size={12} />
              <span>Code</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
