// src/components/SkillTable.jsx
import React from 'react';
import { Code2, Layout, Server, Database, Wrench, Shield } from 'lucide-react';

export default function SkillTable() {
  const skillCategories = [
    {
      label: 'Languages',
      icon: Code2,
      skills: ['Java', 'Python', 'SQL', 'JavaScript', 'TypeScript'],
    },
    {
      label: 'Frontend',
      icon: Layout,
      skills: ['React.js', 'Next.js', 'Tailwind CSS', 'HTML5', 'CSS3'],
    },
    {
      label: 'Backend',
      icon: Server,
      skills: ['Node.js', 'Express.js', 'Django', 'FastAPI'],
    },
    {
      label: 'Databases',
      icon: Database,
      skills: ['PostgreSQL', 'Redis', 'MongoDB'],
    },
    {
      label: 'Tools',
      icon: Wrench,
      skills: ['Git', 'GitHub', 'Docker', 'VS Code', 'Postman'],
    },
    {
      label: 'Other',
      icon: Shield,
      skills: ['REST APIs', 'WebSockets', 'Authentication', 'System Design'],
    },
  ];

  return (
    <section id="skills" className="py-10 md:py-14">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-8">
          <h2 className="text-white text-xl sm:text-2xl font-bold font-mono">
            <span className="text-gold mr-1">#</span>skills
          </h2>
          <span className="text-muted text-xs sm:text-sm font-mono">
            Technologies I work with.
          </span>
        </div>

        {/* 6 Bento Skill Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.label}
                className="border border-border bg-card rounded-xl p-5 hover:border-gold/40 transition-colors"
              >
                {/* Category Header */}
                <div className="flex items-center gap-2.5 text-white font-mono font-bold text-sm mb-4">
                  <Icon size={16} className="text-gold" />
                  <span>{category.label}</span>
                </div>

                {/* Skill Pills */}
                <div className="flex flex-wrap gap-2 font-mono">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs px-2.5 py-1 rounded bg-[#151B27] text-slate-300 border border-border/80 hover:border-gold/40 hover:text-white transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
