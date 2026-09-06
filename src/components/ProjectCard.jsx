import { ExternalLink } from 'lucide-react';
import { Github, Figma } from './BrandIcons';

// Visual icon placeholder for projects (used when no image is available)
function ProjectThumbnail({ icon, color, title }) {
  return (
    <div
      className="w-full h-36 md:h-44 rounded-lg flex items-center justify-center relative overflow-hidden"
      style={{ backgroundColor: `${color}12` }}
    >
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle, ${color} 1px, transparent 1px)`,
          backgroundSize: '18px 18px',
        }}
      />
      {/* Geometric lines */}
      <div
        className="absolute top-3 right-3 w-12 h-12 border border-current rounded-sm rotate-12 opacity-20"
        style={{ color }}
      />
      <div
        className="absolute bottom-3 left-3 w-6 h-6 border border-current rounded-sm -rotate-6 opacity-15"
        style={{ color }}
      />
      {/* Icon */}
      <span className="text-4xl relative z-10">{icon}</span>
      {/* Title label */}
      <div
        className="absolute bottom-2 left-2 right-2 text-center text-xs font-mono opacity-40"
        style={{ color }}
      >
        {title}
      </div>
    </div>
  );
}

// Featured card (large, used in Projects page)
export function FeaturedProjectCard({ project }) {
  return (
    <div className="card-base card-hover group rounded-xl flex flex-col md:flex-row gap-6">
      {/* Thumbnail */}
      <div className="md:w-80 flex-shrink-0">
        <ProjectThumbnail
          icon={project.icon}
          color={project.color}
          title={project.title}
        />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-start justify-between gap-2 mb-2">
            <div>
              <h3 className="text-text font-bold text-base md:text-lg">{project.title}</h3>
              <p className="text-accent text-xs mt-0.5">{project.subtitle}</p>
            </div>
          </div>

          <p className="text-muted text-sm leading-relaxed mb-4">{project.description}</p>

          {/* Stats */}
          {project.stats && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
              {project.stats.map((stat) => (
                <div key={stat.label} className="bg-bg border border-border/50 rounded-lg p-2 text-center">
                  <div className="text-accent text-sm font-bold">{stat.value}</div>
                  <div className="text-muted text-xs mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span key={tag} className="skill-tag">{tag}</span>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-border/40">
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer" className="btn-outline text-xs py-1.5 px-3">
              <ExternalLink size={12} /> Live ↗
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className="btn-ghost text-xs py-1.5 px-3">
              <Github size={12} /> Github
            </a>
          )}
          {project.figma && (
            <a href={project.figma} target="_blank" rel="noreferrer" className="btn-ghost text-xs py-1.5 px-3">
              <Figma size={12} /> Figma
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

// Standard preview card (used in home + projects grid)
export default function ProjectCard({ project }) {
  return (
    <div className="card-base card-hover group rounded-xl flex flex-col h-full">
      {/* Thumbnail */}
      <ProjectThumbnail
        icon={project.icon}
        color={project.color}
        title={project.title}
      />

      {/* Content */}
      <div className="flex flex-col flex-1 gap-3 mt-4">
        <div>
          <h3 className="text-text font-bold text-sm">{project.title}</h3>
          <p className="text-accent text-xs mt-0.5">{project.subtitle}</p>
        </div>

        <p className="text-muted text-xs leading-relaxed flex-1">{project.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1">
          {project.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="skill-tag text-xs px-2 py-0.5">{tag}</span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-2 pt-2 border-t border-border/40">
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer" className="btn-outline text-xs py-1 px-2.5">
              <ExternalLink size={11} /> Live ↗
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className="btn-ghost text-xs py-1 px-2.5">
              <Github size={11} /> Github
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
