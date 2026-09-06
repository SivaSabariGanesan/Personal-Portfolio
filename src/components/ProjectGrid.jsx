// src/components/ProjectGrid.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProjectCard from './ProjectCard';
import { featuredProjects } from '../data/projects';

export default function ProjectGrid() {
  return (
    <section id="projects" className="py-10 md:py-14">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <h2 className="text-white text-xl sm:text-2xl font-bold font-mono">
              <span className="text-gold mr-1">#</span>projects
            </h2>
            <span className="text-muted text-xs sm:text-sm font-mono">
              Some things I've built.
            </span>
          </div>

          <Link
            to="/projects"
            className="text-muted hover:text-gold transition-colors text-xs sm:text-sm font-mono flex items-center gap-1.5 group"
          >
            <span>View all</span>
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 3 Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredProjects.slice(0, 3).map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
