// src/pages/Projects.jsx
import React from 'react';
import ProjectCard, { SmallProjectCard } from '../components/ProjectCard';
import { featuredProjects, smallProjects } from '../data/projects';
import { PageHeader, SectionHeader } from '../components/GeometricDecorations';

export default function Projects() {
  return (
    <main className="py-8 md:py-12">
      <div className="max-w-6xl mx-auto px-4 md:px-8">

        {/* Page Header: /projects List of my projects */}
        <PageHeader title="projects" subtitle="Production web platforms, client apps & open source tooling" />

        {/* #complete-apps */}
        <section className="mb-16">
          <SectionHeader title="complete-apps" className="mb-8" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx} />
            ))}
          </div>
        </section>

        {/* #small-projects */}
        <section>
          <SectionHeader title="small-projects" className="mb-8" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {smallProjects.map((project) => (
              <SmallProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
