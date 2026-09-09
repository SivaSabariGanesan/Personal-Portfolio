// src/components/cinematic/CinematicJourney.jsx
// Section 06: EXPERIENCE / JOURNEY — Editorial chronological progression (2023 -> 2026)

import React from 'react';
import { ArrowUpRight, Calendar, Briefcase, Award, GraduationCap } from 'lucide-react';

const MILESTONES = [
  {
    year: '2023',
    phase: 'FOUNDATION',
    role: 'Computer Science & Engineering',
    company: 'Rajalakshmi Engineering College',
    desc: 'Deep-dive into computer science fundamentals, data structures, algorithms, relational database design, and web architecture.',
    stack: ['C++', 'Python', 'JavaScript', 'SQL', 'Git'],
  },
  {
    year: '2024',
    phase: 'BUILDING',
    role: 'Website Engineering Lead & Operations Head',
    company: 'Titanium Fest · DEVS-REC · IIT Kanpur Finalist',
    desc: 'Led the engineering team delivering the Titanium Fest platform for 13,000+ users. Scaled DEVS-REC developer operations to 500+ students. Finished Top-6 nationally at IIT Kanpur Hackathon.',
    stack: ['Next.js', 'PostgreSQL', 'PayU', 'Redis', 'QR Cryptography', 'Django'],
  },
  {
    year: '2025',
    phase: 'SCALING',
    role: 'Full Stack Developer Intern',
    company: 'WeDigi Studio',
    desc: 'Engineered production client applications, RESTful microservices with FastAPI, and automated containerized cloud deployments using Docker and Coolify.',
    stack: ['React.js', 'FastAPI', 'Docker', 'Coolify', 'PostgreSQL', 'Linux'],
  },
  {
    year: '2026',
    phase: 'EXPERIMENTING',
    role: 'Full Stack Engineer & Platform Builder',
    company: 'SSG Labs · onefolk.in',
    desc: 'Architecting high-performance web systems, exploring AI video processing pipelines, BYOK LLM architectures, and shipping production software.',
    stack: ['Next.js', 'TypeScript', 'AI / Gemini', 'WebSocket', 'Cloud Architecture'],
  },
];

export default function CinematicJourney() {
  return (
    <section id="journey" className="py-28 md:py-40 bg-[#090909] border-b border-[#292824] relative">
      <div className="world-container">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <div className="flex items-center gap-2 text-[0.65rem] font-mono tracking-widest text-[#FF5A1F] uppercase mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" />
            <span>06 // ENGINEERING TIMELINE</span>
          </div>
          <h2 className="text-display-huge font-display font-bold text-[#F1EEE7] tracking-tight leading-[0.94]">
            The Journey.
          </h2>
          <p className="text-[#85827A] text-base md:text-lg font-body mt-4">
            From foundational computer science to shipping production systems at scale.
          </p>
        </div>

        {/* Editorial Progression Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MILESTONES.map((m) => (
            <div 
              key={m.year}
              className="border border-[#292824] bg-[#121212] p-6 rounded-lg flex flex-col justify-between hover:border-[#FF5A1F] transition-all group"
            >
              <div>
                {/* Year & Phase Eyebrow */}
                <div className="flex items-center justify-between border-b border-[#292824] pb-3 mb-6">
                  <span className="text-2xl font-display font-bold text-[#F1EEE7] group-hover:text-[#FF5A1F] transition-colors">
                    {m.year}
                  </span>
                  <span className="text-[0.65rem] font-mono text-[#FF5A1F] uppercase tracking-wider font-semibold">
                    {m.phase}
                  </span>
                </div>

                {/* Role & Company */}
                <h3 className="font-display font-bold text-base text-[#F1EEE7] mb-1">
                  {m.role}
                </h3>
                <div className="text-xs font-mono text-[#85827A] mb-4">
                  {m.company}
                </div>

                {/* Description */}
                <p className="text-[#85827A] text-xs font-body leading-relaxed mb-6">
                  {m.desc}
                </p>
              </div>

              {/* Stack Footer */}
              <div className="pt-4 border-t border-[#292824]/60">
                <div className="flex flex-wrap gap-1.5">
                  {m.stack.map(tech => (
                    <span key={tech} className="text-[0.62rem] font-mono px-2 py-0.5 border border-[#292824] bg-[#090909] text-[#85827A] rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
