// src/components/ProjectCard.jsx
import React from 'react';

// Project Card (used in Complete Apps & Home Projects)
export default function ProjectCard({ project }) {
  const { title, description, tags, live, github, cached, icon, color = '#C778DD' } = project;

  return (
    <div className="border border-gray bg-bg flex flex-col h-full hover:border-white transition-colors duration-150">
      {/* 1. Top Banner / Graphic */}
      <div
        className="w-full h-44 sm:h-48 border-b border-gray flex items-center justify-center relative overflow-hidden select-none"
        style={{
          background: `linear-gradient(135deg, #1E2229 0%, #282C33 100%)`,
        }}
      >
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: `radial-gradient(circle, ${color} 1px, transparent 1px)`,
            backgroundSize: '16px 16px',
          }}
        />

        {/* Decorative corner brackets */}
        <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-gray/40" />
        <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-gray/40" />
        <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-gray/40" />
        <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-gray/40" />

        {/* Center Logo & Title Graphic */}
        <div className="flex flex-col items-center gap-2 z-10">
          <span className="text-4xl filter drop-shadow">{icon || '⚡'}</span>
          <span
            className="text-base sm:text-lg font-bold tracking-wider"
            style={{ color: color || '#FFFFFF' }}
          >
            {title}
          </span>
        </div>
      </div>

      {/* 2. Middle Tech Stack Strip */}
      <div className="px-3 py-2 border-b border-gray text-xs text-gray font-mono overflow-x-auto whitespace-nowrap scrollbar-hide">
        {tags.join(' ')}
      </div>

      {/* 3. Card Body: Title, Description, Buttons */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-4">
        <div>
          <h3 className="text-white text-xl font-bold mb-2">{title}</h3>
          <p className="text-gray text-sm leading-relaxed">{description}</p>
        </div>

        {/* Action Buttons with exact Elias labels */}
        <div className="flex flex-wrap gap-3 pt-2">
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noreferrer"
              className="btn-primary text-xs py-1.5 px-3"
            >
              Live &lt;~&gt;
            </a>
          )}
          {cached && (
            <a
              href={cached}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary text-xs py-1.5 px-3"
            >
              Cached &gt;=
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary text-xs py-1.5 px-3"
            >
              Github &lt;~&gt;
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

// Small Project Card (used in #small-projects on Projects page)
export function SmallProjectCard({ project }) {
  const { title, description, tags, live, github, figma } = project;

  return (
    <div className="border border-gray bg-bg flex flex-col h-full hover:border-white transition-colors duration-150">
      {/* Top Tech Header Strip */}
      <div className="px-3 py-2 border-b border-gray text-xs text-gray font-mono overflow-x-auto whitespace-nowrap">
        {tags.join(' ')}
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div>
          <h3 className="text-white text-lg font-bold mb-2">{title}</h3>
          <p className="text-gray text-xs leading-relaxed">{description}</p>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-2 pt-2">
          {live && live !== '#' && (
            <a
              href={live}
              target="_blank"
              rel="noreferrer"
              className="btn-primary text-xs py-1 px-3"
            >
              Live &lt;~&gt;
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary text-xs py-1 px-3"
            >
              Github &lt;~&gt;
            </a>
          )}
          {figma && (
            <a
              href={figma}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary text-xs py-1 px-3"
            >
              Figma &lt;~&gt;
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
