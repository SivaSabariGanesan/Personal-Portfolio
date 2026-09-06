// src/components/ProjectGrid.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import ProjectCard from './ProjectCard';
import { featuredProjects } from '../data/projects';
import { SectionHeader } from './GeometricDecorations';

export default function ProjectGrid() {
  return (
    <section id="projects" className="py-8 md:py-12">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Section Header with View all ~~> */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <SectionHeader title="projects" />
          <Link
            to="/projects"
            className="text-muted hover:text-accent transition-colors text-xs sm:text-sm font-mono whitespace-nowrap flex items-center gap-1 group"
          >
            <span>View all</span>
            <span className="group-hover:translate-x-0.5 transition-transform">~~&gt;</span>
          </Link>
        </div>

        {/* 3 Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.slice(0, 3).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
