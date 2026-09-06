// src/components/ExperienceTimeline.jsx
import React from 'react';

export default function ExperienceTimeline() {
  const experiences = [
    {
      period: '2025 — 2026',
      role: 'Full Stack Developer Intern',
      company: 'WeDigi Studio',
      location: 'Chennai, India',
      description: 'Worked directly on production client applications, responsive frontends, and API performance.',
      deliverables: [
        'Built responsive, high-performance React.js web interfaces matching Figma specs down to the pixel.',
        'Engineered fast FastAPI REST endpoints with optimized database schema queries and indexing.',
        'Automated production container builds and deployment pipelines utilizing Coolify PaaS.',
      ],
    },
    {
      period: '2023 — 2027',
      role: 'B.E. Computer Science and Engineering',
      company: 'Rajalakshmi Engineering College',
      location: 'Chennai, India',
      description: 'Focusing on distributed systems, modern web architecture, and full-stack engineering.',
      deliverables: [
        'Website Lead for REC Titanium Fest — engineered platform serving 13,000+ registered attendees.',
        '1st Place Winner at Saveetha Engineering College 24-Hour Hackathon.',
        'Competed in 14+ national collegiate hackathons, prototyping production-grade MVPs under time pressure.',
      ],
    },
  ];

  return (
    <section id="experience" className="py-16 md:py-20 border-b border-[#292C33]">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="mb-12">
          <div className="code-label text-[#6F737D] mb-1.5">004 — TIMELINE</div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#E8E8EA] font-sans">
            <span className="text-[#9B8AFB] font-mono mr-1.5">#</span>experience &amp; education
          </h2>
          <p className="text-xs sm:text-sm text-[#A1A4AD] mt-1 font-sans">
            Roles, engineering responsibilities, and milestones.
          </p>
        </div>

        {/* Minimal Timeline */}
        <div className="space-y-12 max-w-3xl">
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative pl-6 border-l border-[#292C33]">
              {/* Timeline Marker Dot */}
              <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-[#383C45] border border-[#0D0E11]" />

              {/* Year Period Label */}
              <div className="text-xs font-mono text-[#9B8AFB] tracking-wider mb-1">
                {exp.period}
              </div>

              {/* Role & Company */}
              <h3 className="text-lg font-bold text-[#E8E8EA] font-sans">
                {exp.role} <span className="text-[#6F737D] font-normal">at</span> {exp.company}
              </h3>
              <div className="text-xs font-mono text-[#6F737D] mb-3">
                {exp.location}
              </div>

              <p className="text-xs sm:text-sm text-[#A1A4AD] leading-relaxed mb-4 font-sans">
                {exp.description}
              </p>

              {/* Numbered Deliverables: 01, 02, 03 */}
              <div className="space-y-2 font-mono text-xs">
                {exp.deliverables.map((item, dIdx) => (
                  <div key={dIdx} className="flex items-start gap-3 text-[#A1A4AD]">
                    <span className="text-[#6F737D] text-[11px] select-none">
                      0{dIdx + 1}
                    </span>
                    <span className="leading-relaxed font-sans text-xs sm:text-sm text-[#A1A4AD]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
