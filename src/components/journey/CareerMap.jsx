// src/components/journey/CareerMap.jsx
// Career Map & Progression Path — Not a generic vertical line.
// An interactive trajectory through engineering milestones, architectural learnings, and current frontier.

import React, { useState, useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../../lib/scroll';
import { useWorld } from '../../lib/world';
import { useAchievements } from '../../lib/achievements';
import { MapPin, Compass, Award, Milestone, Calendar, ChevronRight } from 'lucide-react';

const MILESTONES = [
  {
    id: 'genesis',
    year: '2023',
    phase: 'PHASE 01',
    title: 'Foundational Systems & Core Engineering',
    role: 'Computer Science Undergrad',
    org: 'Rajalakshmi Engineering College, Chennai',
    built: 'Built algorithmic benchmarks, foundational full-stack prototypes, distributed data structures, and competed in over 14 national hackathons.',
    learned: 'Low-level memory efficiency, database normalization, relational indexing, and clean API design.',
    stack: ['Python', 'C++', 'JavaScript', 'PostgreSQL', 'Git'],
    achievement: '14+ Hackathon Finalist & Builder',
  },
  {
    id: 'titanium',
    year: '2024',
    phase: 'PHASE 02',
    title: 'High-Concurrency Event Architecture',
    role: 'Website Engineering Lead',
    org: 'Titanium Fest · REC',
    built: 'Architected and shipped an event management platform that handled 13,000+ registered users, 4,700+ entries, with zero downtime and sub-second QR passes.',
    learned: 'Race condition prevention in payment webhooks, database connection pooling under load, QR scan crypto validation, and high-stakes team leadership.',
    stack: ['Next.js', 'PostgreSQL', 'PayU', 'QR Crypto Engine', 'Redis'],
    achievement: 'Engineered for 13,000+ Concurrent Students',
  },
  {
    id: 'wedigi',
    year: '2025',
    phase: 'PHASE 03',
    title: 'Production Full-Stack & Containerized Systems',
    role: 'Full Stack Developer Intern',
    org: 'WeDigi Studio',
    built: 'Engineered backend microservices in FastAPI, responsive React client portals, Docker container pipelines, and automated deployments with Coolify.',
    learned: 'Production async Python performance, reverse proxies, container orchestration, microservice contracts, and client-facing engineering cycles.',
    stack: ['React.js', 'FastAPI', 'PostgreSQL', 'Docker', 'Coolify', 'CI/CD'],
    achievement: 'Production Shipping & Cloud Orchestration',
  },
  {
    id: 'now',
    year: '2026+',
    phase: 'PHASE 04',
    title: 'Autonomous Systems & Next-Gen Architecture',
    role: 'Full Stack & Systems Developer',
    org: 'Frontier Engineering',
    built: 'Building intelligent workflows, real-time WebSocket infrastructure, and high-performance interactive digital worlds.',
    learned: 'Agentic workflows, sub-millisecond event streaming, creative web computing, and scalable system resilience.',
    stack: ['Next.js', 'FastAPI', 'Redis', 'WebSockets', 'Three.js', 'GSAP'],
    achievement: 'Current Frontier // Active Deployment',
    isCurrent: true,
  },
];

export default function CareerMap() {
  const sectionRef = useRef(null);
  const [selectedIdx, setSelectedIdx] = useState(MILESTONES.length - 1);
  const { markVisited } = useWorld();
  const { unlock } = useAchievements();

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top center',
      onEnter: () => markVisited('journey'),
    });
    return () => trigger.kill();
  }, [markVisited]);

  const activeMilestone = MILESTONES[selectedIdx];

  return (
    <section 
      ref={sectionRef} 
      id="journey" 
      className="world-section py-28 relative border-t border-grid bg-obsidian"
    >
      <div className="world-container">
        {/* Header */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-3">
            <span className="world-number">SECTION 04</span>
            <span className="text-sys">/ CAREER TRAJECTORY</span>
          </div>
          <h2 className="text-world-title text-bone max-w-3xl">
            A progression map of shipped systems and acquired engineering depth.
          </h2>
          <p className="text-body mt-4 max-w-2xl">
            Navigate through pivotal architectural chapters — from academic foundations and high-volume college platforms to production agency deployments.
          </p>
        </div>

        {/* Map Trajectory Track */}
        <div className="border border-grid bg-surface/60 p-6 md:p-10 mb-10 relative backdrop-blur-sm">
          <div className="flex items-center justify-between border-b border-grid pb-4 mb-8">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-orange animate-spin" style={{ animationDuration: '12s' }} />
              <span className="text-sys text-bone">TRAJECTORY WAYPOINTS</span>
            </div>
            <span className="text-coord">SELECTED: WAYPOINT 0{selectedIdx + 1} OF 0{MILESTONES.length}</span>
          </div>

          {/* Progression Waypoint Nodes */}
          <div className="relative">
            {/* Connecting Base Line */}
            <div className="absolute top-6 left-6 right-6 h-0.5 bg-grid -translate-y-1/2 z-0 hidden md:block" />

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
              {MILESTONES.map((m, idx) => {
                const isSelected = selectedIdx === idx;

                return (
                  <button
                    key={m.id}
                    onClick={() => setSelectedIdx(idx)}
                    className={`text-left p-4 md:p-5 border transition-all relative flex flex-col justify-between ${
                      isSelected
                        ? 'border-orange bg-obsidian text-bone shadow-[0_0_20px_rgba(255,90,31,0.12)]'
                        : 'border-grid bg-surface/80 hover:border-muted text-muted'
                    }`}
                    data-cursor="true"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-coord text-orange font-mono">{m.year}</span>
                        {m.isCurrent && (
                          <span className="text-[0.6rem] font-mono text-orange flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-orange animate-ping" />
                            LIVE
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-3 mb-2">
                        <div className={`career-dot ${isSelected ? 'active' : ''} ${m.isCurrent ? 'current' : ''}`} />
                        <span className="text-sys text-muted">{m.phase}</span>
                      </div>

                      <h4 className="font-display font-bold text-bone text-base line-clamp-2 mt-1">
                        {m.title}
                      </h4>
                    </div>

                    <div className="text-[0.7rem] text-muted font-mono mt-4 pt-3 border-t border-grid">
                      {m.role}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Selected Milestone Deep Breakdown */}
        <div className="border border-grid bg-surface/90 p-6 md:p-10 relative">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-grid pb-6 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="world-number">{activeMilestone.phase}</span>
                <span className="text-coord">// YEAR {activeMilestone.year}</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold font-display text-bone">
                {activeMilestone.title}
              </h3>
              <p className="text-sys text-orange mt-1">
                {activeMilestone.role} • {activeMilestone.org}
              </p>
            </div>

            <div className="border border-orange/40 bg-orange/10 px-4 py-2 font-mono text-xs text-bone flex items-center gap-2">
              <Award className="w-4 h-4 text-orange" />
              <span>{activeMilestone.achievement}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* What was Built & Learned */}
            <div className="lg:col-span-8 space-y-6">
              <div>
                <div className="text-sys text-bone mb-2">SYSTEM ARCHITECTURE &amp; CONTRIBUTIONS:</div>
                <p className="text-body text-bone/90 leading-relaxed text-sm md:text-base">
                  {activeMilestone.built}
                </p>
              </div>

              <div className="pt-4 border-t border-grid">
                <div className="text-sys text-orange mb-2">KEY ARCHITECTURAL TAKEAWAY:</div>
                <p className="text-body text-muted leading-relaxed text-sm">
                  {activeMilestone.learned}
                </p>
              </div>
            </div>

            {/* Tech Weapons of Choice */}
            <div className="lg:col-span-4 border border-grid bg-obsidian p-5 space-y-4">
              <div className="text-sys text-muted">STACK DEPLOYED:</div>
              <div className="flex flex-wrap gap-1.5">
                {activeMilestone.stack.map(tech => (
                  <span key={tech} className="world-tag">{tech}</span>
                ))}
              </div>

              <div className="pt-4 border-t border-grid text-coord text-muted">
                VERIFIED ARCHITECTURE MILESTONE
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
