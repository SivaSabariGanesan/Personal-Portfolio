// src/components/SkillTable.jsx
import React from 'react';
import { DotGrid, OverlappingSquares } from './GeometricDecorations';
import { skillCategories } from '../data/skills';

export default function SkillTable({ showDecorations = true }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left side: Geometric Decorative Composition */}
      {showDecorations && (
        <div className="lg:col-span-5 relative hidden sm:flex flex-col items-center justify-center min-h-[260px]">
          {/* Overlapping Squares */}
          <div className="absolute top-4 left-6">
            <OverlappingSquares />
          </div>

          {/* 5x5 Dot Grids */}
          <div className="absolute top-2 right-10">
            <DotGrid rows={5} cols={5} />
          </div>
          <div className="absolute bottom-6 left-12">
            <DotGrid rows={5} cols={5} />
          </div>

          {/* Geometric box */}
          <div className="absolute bottom-4 right-14 w-16 h-16 border border-primary" />
        </div>
      )}

      {/* Right side: Skill category bordered boxes */}
      <div className={showDecorations ? 'lg:col-span-7' : 'w-full'}>
        <div className="flex flex-wrap gap-4 items-start justify-start lg:justify-end">
          {skillCategories.map((category) => (
            <div
              key={category.label}
              className="border border-gray bg-bg min-w-[170px] flex-1 max-w-[240px]"
            >
              {/* Box Header */}
              <div className="px-3 py-2 border-b border-gray text-white font-bold text-sm">
                {category.label}
              </div>

              {/* Box Skills List */}
              <div className="p-3 text-gray text-xs sm:text-sm flex flex-wrap gap-x-2 gap-y-1">
                {category.skills.map((skill, index) => (
                  <span key={skill}>
                    {skill}
                    {index < category.skills.length - 1 ? ' ' : ''}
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
