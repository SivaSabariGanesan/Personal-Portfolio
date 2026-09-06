// src/components/ProjectCard.jsx
import React from 'react';
import { ExternalLink, Terminal, Layers } from 'lucide-react';
import { Github } from './BrandIcons';

// Project Card (used in Complete Apps & Home Projects)
export default function ProjectCard({ project }) {
  const { title, subtitle, description, tags, stats, live, github, cached, icon } = project;

  return (
    <div className="border border-border/80 bg-card rounded-lg overflow-hidden flex flex-col h-full hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 group">
      {/* 1. Top Sleek Engineering Banner */}
      <div className="w-full bg-card-dark border-b border-border/80 p-4 relative overflow-hidden">
        {/* Terminal Header Bar */}
        <div className="flex items-center justify-between mb-3 text-xs text-muted font-mono">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70 inline-block" />
          </div>
          <span className="text-[11px] text-muted truncate">{subtitle || 'Production App'}</span>
        </div>

        {/* Project Header Info */}
        <div className="py-2 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center text-lg flex-shrink-0 group-hover:scale-110 transition-transform">
              {icon || '🚀'}
            </div>
            <div>
              <h3 className="text-white text-lg font-bold group-hover:text-accent transition-colors font-mono">
                {title}
              </h3>
              <p className="text-xs text-muted">{subtitle}</p>
            </div>
          </div>
        </div>

        {/* Highlight Stats if available */}
        {stats && stats.length > 0 && (
          <div className="mt-2 grid grid-cols-2 gap-2 pt-2 border-t border-border/50">
            {stats.slice(0, 2).map((s, idx) => (
              <div key={idx} className="bg-bg/60 rounded px-2.5 py-1 border border-border/40">
                <span className="text-white font-mono font-bold text-xs">{s.value}</span>
                <span className="text-[10px] text-muted block truncate">{s.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 2. Tech Stack Strip */}
      <div className="px-4 py-2.5 border-b border-border/60 bg-bg/40 flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span
            key={tag}
            className="text-[11px] font-mono px-2 py-0.5 rounded bg-primary/10 text-accent-purple border border-primary/20"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* 3. Card Body: Description & Action Buttons */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-4">
        <p className="text-gray text-xs sm:text-sm leading-relaxed font-sans">
          {description}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-border/40">
          {live && live !== '#' && (
            <a
              href={live}
              target="_blank"
              rel="noreferrer"
              className="btn-primary text-xs py-1.5 px-3 flex items-center gap-1.5"
            >
              <span>Live Demo</span>
              <ExternalLink size={13} />
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary text-xs py-1.5 px-3 flex items-center gap-1.5"
            >
              <Github size={13} />
              <span>GitHub</span>
            </a>
          )}
          {cached && (
            <a
              href={cached}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost text-xs py-1.5 px-3"
            >
              Preview
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

// Small Project Card (used in #small-projects on Projects page)
export function SmallProjectCard({ project }) {
  const { title, description, tags, live, github, figma, icon } = project;

  return (
    <div className="border border-border/80 bg-card rounded-lg overflow-hidden flex flex-col h-full hover:border-primary/50 transition-all duration-300 hover:shadow-lg group">
      {/* Top Tech Header Strip */}
      <div className="px-4 py-2 border-b border-border/60 bg-card-dark flex items-center justify-between text-xs font-mono">
        <div className="flex items-center gap-2">
          <span>{icon || '📦'}</span>
          <span className="text-white font-bold truncate">{title}</span>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-muted">
          {tags[0]}
        </div>
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div>
          <p className="text-gray text-xs leading-relaxed font-sans mb-3">{description}</p>
          <div className="flex flex-wrap gap-1">
            {tags.map((t) => (
              <span key={t} className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-bg text-muted border border-border/60">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-border/40">
          {live && live !== '#' && (
            <a
              href={live}
              target="_blank"
              rel="noreferrer"
              className="btn-primary text-xs py-1 px-2.5"
            >
              Live &lt;~&gt;
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary text-xs py-1 px-2.5"
            >
              GitHub
            </a>
          )}
          {figma && (
            <a
              href={figma}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary text-xs py-1 px-2.5"
            >
              Figma
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
