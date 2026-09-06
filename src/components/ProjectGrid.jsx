// src/components/ProjectGrid.jsx
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProjectCard from './ProjectCard';
import { featuredProjects } from '../data/projects';

export default function ProjectGrid() {
  return (
    <section id="works" className="py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Heading */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="section-heading">#projects</h2>
          <Link
            to="/projects"
            className="flex items-center gap-1 text-muted text-xs hover:text-accent transition-colors group"
          >
            View all
            <ArrowRight
              size={12}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
