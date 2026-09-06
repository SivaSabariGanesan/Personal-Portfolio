// src/components/SkillTable.jsx
import React from 'react';
import { DotGrid, OverlappingSquares } from './GeometricDecorations';
import { skillCategories } from '../data/skills';

export default function SkillTable({ showDecorations = true }) {
  return (
    <div className="flex flex-col xl:flex-row gap-8 xl:gap-10 items-start">
      {/* Left side: Geometric Decorative Composition (only on wide screens xl+) */}
      {showDecorations && (
        <div className="relative hidden xl:flex flex-col items-center justify-center w-48 flex-shrink-0 min-h-[220px] self-center">
          <div className="absolute top-6 left-4">
            <OverlappingSquares />
          </div>
          <div className="absolute top-4 right-2 opacity-60">
            <DotGrid rows={5} cols={5} />
          </div>
          <div className="absolute bottom-4 left-6 opacity-60">
            <DotGrid rows={4} cols={4} />
          </div>
          <div className="absolute bottom-6 right-6 w-12 h-12 border border-primary/40 rounded" />
        </div>
      )}

      {/* Skills Responsive Grid: perfect for laptop view */}
      <div className="flex-1 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillCategories.map((category) => (
            <div
              key={category.label}
              className="border border-border/80 bg-card rounded-lg overflow-hidden hover:border-primary/40 transition-all duration-200"
            >
              {/* Box Header */}
              <div className="px-3.5 py-2.5 border-b border-border/70 bg-card-dark flex items-center justify-between text-white font-bold text-sm font-mono">
                <div className="flex items-center gap-2">
                  <span className="text-base">{category.icon}</span>
                  <span>{category.label}</span>
                </div>
                <span className="text-[11px] text-muted font-normal">
                  {category.skills.length}
                </span>
              </div>

              {/* Box Skills List */}
              <div className="p-3.5 flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-2 py-0.5 rounded bg-bg text-gray border border-border/60 hover:text-white hover:border-accent/40 transition-colors font-mono"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
