// src/components/cinematic/CinematicProjects.jsx
// Numbered Project Pairs ("Engine 01 / 02 / 03") — Alternating image+text blocks with bold technical breakdowns

import React from 'react';
import { ExternalLink, ArrowUpRight, Activity, Smartphone, Eye, Sparkles } from 'lucide-react';
import { Github } from '../BrandIcons';

const ENGINES = [
  {
    num: '01',
    title: 'AI Travel Planner',
    tagline: 'Dynamic Day-by-Day Itineraries with BYOK Gemini Integration',
    problem: 'Travelers struggle with fragmented route planning, rigid templates, and high API costs for personalized recommendations.',
    solution: 'Built a cross-platform mobile architecture with Flutter and Node.js utilizing Gemini API in a Bring-Your-Own-Key (BYOK) paradigm. Generates real-time custom itineraries, dynamic interactive maps, and budget breakdowns.',
    stack: ['Flutter', 'Node.js', 'Express', 'MongoDB', 'Gemini API', 'Google Maps'],
    metrics: 'Real-time day-by-day map generation · Zero server AI token overhead',
    icon: Smartphone,
    github: 'https://github.com/SivaSabariGanesan',
    live: null,
  },
  {
    num: '02',
    title: 'Campus Kiosk Web Application',
    tagline: 'Real-Time WebSocket & Redis Transaction Streaming',
    problem: 'Campus retail and cafeteria queues suffered from slow web reloads, transaction dropouts, and untracked order states.',
    solution: 'Engineered a browser-native kiosk with React and Django featuring WebSocket bidirectional channels and Redis pub/sub queue caching. Dispatches instant live order state transitions and Razorpay payment verification under 100ms.',
    stack: ['React.js', 'Django', 'PostgreSQL', 'Redis Pub/Sub', 'WebSockets', 'Razorpay'],
    metrics: 'Sub-100ms live order sync · Zero dropped transactions under load',
    icon: Activity,
    github: 'https://github.com/SivaSabariGanesan',
    live: null,
  },
  {
    num: '03',
    title: 'Face Recognition Attendance System',
    tagline: 'ML-Powered Real-Time Biometric Verification',
    problem: 'Manual sign-in sheets and proxy attendance create severe classroom friction and administrative overhead.',
    solution: 'Developed an automated biometric logging engine using Flask, OpenCV, and Scikit-learn algorithms. Features facial landmark detection, anti-spoofing liveness checks, and instant CSV/SQLite export.',
    stack: ['Python', 'Flask', 'OpenCV', 'Scikit-learn', 'NumPy', 'SQLite'],
    metrics: '<200ms facial verification latency · Anti-spoofing verification',
    icon: Eye,
    github: 'https://github.com/SivaSabariGanesan',
    live: null,
  },
];

export default function CinematicProjects() {
  return (
    <section id="work" className="py-28 md:py-36 bg-obsidian border-b border-grid">
      <div className="world-container">
        
        {/* Section Header */}
        <div className="mb-20">
          <div className="text-[0.65rem] font-mono tracking-widest text-cyan uppercase mb-2">
            ENGINEERING CATALOG
          </div>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-bone tracking-tight">
            Featured Systems &amp; Engines.
          </h2>
        </div>

        {/* Alternating Project Pairs */}
        <div className="space-y-28">
          {ENGINES.map((eng, idx) => {
            const isEven = idx % 2 === 1;
            const Icon = eng.icon;

            return (
              <div
                key={eng.num}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
              >
                {/* Text Block */}
                <div className={`lg:col-span-6 space-y-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="flex items-center gap-3">
                    <span className="text-cyan font-mono text-xs font-bold px-2.5 py-1 border border-cyan/40 bg-cyan/10">
                      ENGINE {eng.num}
                    </span>
                    <span className="text-coord text-muted font-mono">// PRODUCTION SPEC</span>
                  </div>

                  <h3 className="text-2xl md:text-4xl font-display font-bold text-bone">
                    {eng.title}
                  </h3>
                  <p className="text-xs md:text-sm font-mono text-cyan">{eng.tagline}</p>

                  <div className="space-y-3 text-muted text-sm font-body leading-relaxed">
                    <p><strong className="text-bone">The Challenge:</strong> {eng.problem}</p>
                    <p><strong className="text-bone">The Architecture:</strong> {eng.solution}</p>
                  </div>

                  {/* Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {eng.stack.map(tech => (
                      <span key={tech} className="text-[0.68rem] font-mono px-2.5 py-1 border border-grid bg-surface text-bone/80">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* GitHub Action */}
                  <div className="pt-4">
                    <a
                      href={eng.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-mono text-bone hover:text-cyan transition-colors"
                      data-cursor="true"
                    >
                      <Github className="w-4 h-4 text-cyan" />
                      <span>Explore Repository on GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Visual Representation Block */}
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="border border-grid bg-surface p-6 md:p-8 shadow-2xl relative group hover:border-cyan/50 transition-all">
                    {/* Top Console Bar */}
                    <div className="flex items-center justify-between border-b border-grid pb-3 mb-6">
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-cyan" />
                        <span className="text-xs font-mono text-bone font-bold uppercase">{eng.title} // TELEMETRY</span>
                      </div>
                      <span className="text-[0.65rem] font-mono text-emerald">ACTIVE SPEC</span>
                    </div>

                    <div className="bg-obsidian border border-grid p-4 font-mono text-xs space-y-3 text-bone">
                      <div className="text-[0.68rem] text-muted border-b border-grid/60 pb-1">
                        PERFORMANCE BENCHMARK:
                      </div>
                      <div className="text-cyan font-bold">{eng.metrics}</div>
                      <div className="text-[0.68rem] text-muted">
                        DEPLOYMENT: DOCKER CONTAINER / LINUX CLOUD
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
