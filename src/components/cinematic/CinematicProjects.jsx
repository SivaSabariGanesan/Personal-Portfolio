// src/components/cinematic/CinematicProjects.jsx
// Section 05: EDITORIAL PROJECT SEQUENCE — Alternating visual compositions, dynamic hover focus, real engineering breakdowns.

import React, { useState } from 'react';
import { ArrowUpRight, Activity, Smartphone, Eye, Database, ExternalLink } from 'lucide-react';
import { Github } from '../BrandIcons';

const PROJECTS = [
  {
    num: '02',
    title: 'AI Travel Planner',
    subtitle: 'Cross-Platform Dynamic Itinerary Engine',
    overview: 'A cross-platform mobile architecture built with Flutter and Node.js utilizing Gemini API in a Bring-Your-Own-Key (BYOK) paradigm. Generates real-time custom itineraries, dynamic interactive maps, and budget breakdowns.',
    stack: ['Flutter', 'Node.js', 'Express', 'MongoDB', 'Gemini API', 'Google Maps'],
    metrics: 'Dynamic Day-by-Day Maps · Zero Server AI Token Overhead',
    icon: Smartphone,
    github: 'https://github.com/SivaSabariGanesan',
    live: null,
    highlight: 'BYOK Architecture',
  },
  {
    num: '03',
    title: 'Campus Kiosk Web Application',
    subtitle: 'Real-Time WebSocket & Redis Transaction Pipeline',
    overview: 'A browser-native kiosk engineered with React and Django featuring WebSocket bidirectional channels and Redis pub/sub queue caching. Dispatches instant live order state transitions and Razorpay payment verification under 100ms.',
    stack: ['React.js', 'Django', 'PostgreSQL', 'Redis Pub/Sub', 'WebSockets', 'Razorpay'],
    metrics: '<100ms Live Order Sync · Zero Dropped Transactions Under Load',
    icon: Activity,
    github: 'https://github.com/SivaSabariGanesan',
    live: null,
    highlight: 'Pub/Sub Queue Buffering',
  },
  {
    num: '04',
    title: 'PMS Devs & Biometric Engine',
    subtitle: 'Role-Based Workflow & Real-Time Computer Vision',
    overview: 'A modular project management system with 4-level RBAC (Mentor, President, VP, Lead) combined with a real-time facial recognition attendance engine utilizing Flask, OpenCV, and anti-spoofing liveness algorithms.',
    stack: ['Python', 'Flask', 'OpenCV', 'React.js', 'Django', 'PostgreSQL', 'JWT'],
    metrics: '<200ms Facial Liveness Check · Multi-Role Authority Matrix',
    icon: Eye,
    github: 'https://github.com/SivaSabariGanesan',
    live: null,
    highlight: '4-Level RBAC & Liveness',
  },
];

export default function CinematicProjects() {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <section id="work" className="py-28 md:py-40 bg-[#090909] border-b border-[#292824] relative">
      <div className="world-container">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-24">
          <div className="flex items-center gap-2 text-[0.65rem] font-mono tracking-widest text-[#FF5A1F] uppercase mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" />
            <span>05 // EDITORIAL PROJECT CATALOG</span>
          </div>
          <h2 className="text-display-huge font-display font-bold text-[#F1EEE7] tracking-tight leading-[0.94]">
            Featured Systems.
          </h2>
          <p className="text-[#85827A] text-base md:text-lg font-body mt-4">
            Production engines, real-time pipelines, and AI experiments built for scale.
          </p>
        </div>

        {/* Alternating Project Compositions */}
        <div className="space-y-32">
          {PROJECTS.map((project, idx) => {
            const isEven = idx % 2 === 1;
            const isHovered = hoveredIdx === idx;
            const isOtherHovered = hoveredIdx !== null && hoveredIdx !== idx;
            const Icon = project.icon;

            return (
              <div
                key={project.num}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center transition-opacity duration-300 ${
                  isOtherHovered ? 'opacity-40' : 'opacity-100'
                }`}
              >
                {/* Text Block */}
                <div className={`lg:col-span-6 space-y-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  
                  {/* Number & Highlight */}
                  <div className="flex items-center gap-3">
                    <span className="text-[#FF5A1F] font-mono text-xs font-bold px-2.5 py-1 border border-[#FF5A1F]/30 bg-[#FF5A1F]/10 rounded">
                      {project.num} // SPEC
                    </span>
                    <span className="text-xs font-mono text-[#85827A]">
                      {project.highlight}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <div>
                    <h3 className="text-2xl sm:text-4xl font-display font-bold text-[#F1EEE7]">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-mono text-[#FF5A1F] mt-1.5">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Overview Paragraph */}
                  <p className="text-[#85827A] text-sm sm:text-base font-body leading-relaxed">
                    {project.overview}
                  </p>

                  {/* Stack Pills */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.stack.map(tech => (
                      <span key={tech} className="text-[0.68rem] font-mono px-2.5 py-1 border border-[#292824] bg-[#121212] text-[#F1EEE7]/90 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Link Action */}
                  <div className="pt-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-mono text-[#F1EEE7] hover:text-[#FF5A1F] transition-colors"
                    >
                      <Github className="w-4 h-4 text-[#FF5A1F]" />
                      <span>Explore Repository on GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                </div>

                {/* Visual Architecture Representation */}
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div 
                    className={`border border-[#292824] bg-[#121212] p-6 sm:p-8 rounded-lg shadow-2xl transition-all duration-300 ${
                      isHovered ? 'border-[#FF5A1F] scale-[1.02] shadow-[0_0_30px_rgba(255,90,31,0.15)]' : ''
                    }`}
                  >
                    {/* Header Bar */}
                    <div className="flex items-center justify-between border-b border-[#292824] pb-3 mb-6">
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-[#FF5A1F]" />
                        <span className="text-xs font-mono text-[#F1EEE7] font-bold uppercase tracking-wider">
                          {project.title}
                        </span>
                      </div>
                      <span className="text-[0.62rem] font-mono text-[#85827A]">
                        PRODUCTION ENGINE
                      </span>
                    </div>

                    {/* Console Telemetry Panel */}
                    <div className="bg-[#090909] border border-[#292824] p-5 rounded font-mono text-xs space-y-3">
                      <div className="text-[0.68rem] text-[#85827A] border-b border-[#292824] pb-1.5 flex justify-between">
                        <span>PERFORMANCE SPECIFICATION:</span>
                        <span className="text-[#FF5A1F]">ACTIVE</span>
                      </div>
                      <div className="text-[#F1EEE7] font-semibold text-sm">
                        &gt; {project.metrics}
                      </div>
                      <div className="text-[0.65rem] text-[#85827A] pt-1">
                        DEPLOYMENT: LINUX / CONTAINER PIPELINE
                      </div>
                    </div>

                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
