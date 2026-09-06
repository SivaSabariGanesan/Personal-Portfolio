// src/components/SkillTable.jsx
import React from 'react';

export default function SkillTable() {
  const stackGroups = [
    {
      category: 'Frontend',
      items: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3'],
    },
    {
      category: 'Backend',
      items: ['Node.js', 'Express', 'Django', 'FastAPI', 'REST APIs', 'WebSockets'],
    },
    {
      category: 'Database',
      items: ['PostgreSQL', 'Redis', 'MongoDB', 'SQLite', 'Database Indexing'],
    },
    {
      category: 'Tools & DevOps',
      items: ['Git', 'GitHub', 'Docker', 'VS Code', 'Postman', 'Linux', 'Coolify PaaS'],
    },
  ];

  return (
    <section id="stack" className="py-16 md:py-20 border-b border-[#292C33]">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="mb-10">
          <div className="code-label text-[#6F737D] mb-1.5">003 — CAPABILITIES</div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#E8E8EA] font-sans">
            <span className="text-[#9B8AFB] font-mono mr-1.5">#</span>stack
          </h2>
          <p className="text-xs sm:text-sm text-[#A1A4AD] mt-1 font-sans">
            Technologies and tooling I use to architect and ship software.
          </p>
        </div>

        {/* Clean Editorial Stack Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stackGroups.map((group) => (
            <div
              key={group.category}
              className="border border-[#292C33] bg-[#14161A] rounded-lg p-5 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-mono text-xs font-bold text-[#E8E8EA] uppercase tracking-wider mb-4 pb-2 border-b border-[#292C33]">
                  {group.category}
                </h3>

                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="tag-tech text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-[#292C33]/60 text-[10px] font-mono text-[#6F737D]">
                <span>{group.items.length} TECHNOLOGIES</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
