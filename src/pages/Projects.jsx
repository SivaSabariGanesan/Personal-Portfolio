import { ExternalLink } from 'lucide-react';
import { Github } from '../components/BrandIcons';
import { FeaturedProjectCard } from '../components/ProjectCard';
import { featuredProjects, smallProjects } from '../data/projects';

function SmallProjectCard({ project }) {
  return (
    <div className="card-base card-hover group rounded-xl flex flex-col h-full">
      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{project.icon}</span>
          <h3 className="text-text font-bold text-sm">{project.title}</h3>
        </div>
        <div className="flex gap-1.5">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="text-muted hover:text-accent transition-colors"
              aria-label="Live demo"
            >
              <ExternalLink size={14} />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="text-muted hover:text-accent transition-colors"
              aria-label="GitHub"
            >
              <Github size={14} />
            </a>
          )}
        </div>
      </div>

      <p className="text-muted text-xs leading-relaxed flex-1 mb-3">{project.description}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1 pt-2 border-t border-border/40">
        {project.tags.map((tag) => (
          <span key={tag} className="skill-tag text-xs px-2 py-0.5">{tag}</span>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <main className="py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 md:px-8">

        {/* Page Header */}
        <div className="mb-12">
          <h1 className="text-accent font-bold text-2xl md:text-3xl mb-3">#projects</h1>
          <p className="text-muted text-sm max-w-xl">
            A collection of projects I've built — from large-scale production platforms
            to smaller experiments and experiments.
          </p>
        </div>

        {/* Complete Apps */}
        <section className="mb-16">
          <h2 className="text-text font-bold text-base mb-6 flex items-center gap-2">
            <span className="text-accent">#</span>complete-apps
            <span className="text-muted/40 text-xs font-normal ml-2">// Production-grade platforms</span>
          </h2>

          <div className="flex flex-col gap-4">
            {featuredProjects.map((project) => (
              <FeaturedProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* Thin divider */}
        <div className="h-px bg-border/40 mb-16" />

        {/* Small Projects */}
        <section>
          <h2 className="text-text font-bold text-base mb-6 flex items-center gap-2">
            <span className="text-accent">#</span>small-projects
            <span className="text-muted/40 text-xs font-normal ml-2">// Experiments & utilities</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {smallProjects.map((project) => (
              <SmallProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
