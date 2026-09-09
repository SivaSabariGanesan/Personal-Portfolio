// src/components/cinematic/CinematicStack.jsx
// Section 03: TECHNOLOGY / CAPABILITY MAP
// Interactive Capability Map connecting engineering domains to verified production stacks & shipped projects.

import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Cpu, Globe, Server, Zap, Database, Terminal } from 'lucide-react';

const CAPABILITY_DOMAINS = [
  {
    id: 'systems',
    label: 'SYSTEMS & ARCHITECTURE',
    short: 'SYSTEMS',
    icon: Cpu,
    summary: 'High-throughput backend architectures, ACID transactions, and containerized deployments.',
    techs: ['PostgreSQL', 'Docker', 'Linux', 'REST APIs', 'JWT', 'Redis'],
    projects: ['Titanium Fest (13K+ Users)', 'PMS Devs RBAC Engine'],
    stats: '100% platform availability · Zero data loss under load',
  },
  {
    id: 'frontend',
    label: 'FRONTEND & INTERACTIVE UI',
    short: 'FRONTEND',
    icon: Globe,
    summary: 'Kinetic, accessible web applications with bespoke motion, responsive layout, and design precision.',
    techs: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'GSAP', 'HTML5/CSS3'],
    projects: ['Titanium Fest Web Client', 'Campus Kiosk Interface', 'onefolk.in Platforms'],
    stats: '<1.2s First Contentful Paint · 60fps animations',
  },
  {
    id: 'backend',
    label: 'BACKEND & SERVICES',
    short: 'BACKEND',
    icon: Server,
    summary: 'Scalable APIs, authentication pipelines, and payment gateway webhooks.',
    techs: ['Django', 'FastAPI', 'Node.js', 'Express', 'Python', 'Java'],
    projects: ['PayU Gateway Webhooks', 'Razorpay Checkout Pipeline'],
    stats: 'Sub-second API latency · Role-based access control',
  },
  {
    id: 'realtime',
    label: 'REAL-TIME & EVENT STREAMS',
    short: 'REAL-TIME',
    icon: Zap,
    summary: 'Bidirectional WebSocket transaction channels and Redis pub/sub queue buffering.',
    techs: ['WebSockets', 'Redis Pub/Sub', 'SSE', 'Queue Buffering'],
    projects: ['Campus Kiosk Live Orders', 'Titanium Gate-Pass Stream'],
    stats: '<42ms QR Ingress Verification · <100ms sync',
  },
  {
    id: 'aiml',
    label: 'AI & INTELLIGENT WORKFLOWS',
    short: 'AI / ML',
    icon: Terminal,
    summary: 'LLM orchestration, computer vision liveness checks, and BYOK architectures.',
    techs: ['Gemini API', 'OpenCV', 'Scikit-learn', 'NumPy', 'Flask'],
    projects: ['AI Travel Planner (BYOK)', 'Face Recognition Attendance'],
    stats: 'Zero server token cost (BYOK) · Facial landmark checks',
  },
  {
    id: 'automation',
    label: 'AUTOMATION & INFRASTRUCTURE',
    short: 'AUTOMATION',
    icon: Database,
    summary: 'CI/CD pipelines, container orchestration, reverse proxies, and self-hosted cloud.',
    techs: ['Docker', 'Git', 'Coolify', 'Postman', 'Chrome DevTools'],
    projects: ['Dockerized Production Deployments', 'Automated Build Flows'],
    stats: 'Automated container builds · SSL / Reverse proxy',
  },
];

export default function CinematicStack() {
  const [activeDomain, setActiveDomain] = useState(CAPABILITY_DOMAINS[0]);

  return (
    <section id="capability" className="py-28 md:py-36 bg-[#090909] border-b border-[#292824] relative">
      <div className="world-container">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 text-[0.65rem] font-mono tracking-widest text-[#FF5A1F] uppercase mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" />
            <span>03 // CAPABILITY ARCHITECTURE</span>
          </div>
          <h2 className="text-editorial-title">
            What I build and how the systems connect.
          </h2>
          <p className="text-[#85827A] text-sm md:text-base font-body mt-4">
            Select an engineering capability to inspect the underlying technology layer and verified production implementations.
          </p>
        </div>

        {/* Spatial Capability Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Interactive Domain Selector Matrix */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
            {CAPABILITY_DOMAINS.map((domain) => {
              const isActive = activeDomain.id === domain.id;
              const Icon = domain.icon;

              return (
                <button
                  key={domain.id}
                  onClick={() => setActiveDomain(domain)}
                  onMouseEnter={() => setActiveDomain(domain)}
                  className={`text-left p-4 rounded border transition-all duration-200 flex items-center justify-between group ${
                    isActive 
                      ? 'bg-[#121212] border-[#FF5A1F] shadow-[0_0_20px_rgba(255,90,31,0.12)]' 
                      : 'bg-[#090909] border-[#292824] hover:border-[#85827A] hover:bg-[#121212]/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-[#FF5A1F]' : 'text-[#85827A] group-hover:text-[#F1EEE7]'}`} />
                    <span className={`font-mono text-xs font-semibold tracking-wider ${isActive ? 'text-[#F1EEE7]' : 'text-[#85827A] group-hover:text-[#F1EEE7]'}`}>
                      {domain.label}
                    </span>
                  </div>

                  <span className={`text-[0.65rem] font-mono transition-transform ${isActive ? 'text-[#FF5A1F] translate-x-1' : 'text-[#85827A] opacity-0 group-hover:opacity-100'}`}>
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Active Capability Inspector & Shipped Projects */}
          <div className="lg:col-span-7 border border-[#292824] bg-[#121212] p-6 sm:p-8 rounded-lg shadow-2xl relative overflow-hidden transition-all duration-300">
            
            {/* Header Telemetry */}
            <div className="flex items-center justify-between border-b border-[#292824] pb-4 mb-6">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF5A1F]" />
                <span className="font-mono text-xs text-[#F1EEE7] font-bold uppercase tracking-wider">
                  CAPABILITY // {activeDomain.label}
                </span>
              </div>
              <span className="text-[0.62rem] font-mono text-[#FF5A1F] bg-[#FF5A1F]/10 px-2 py-0.5 rounded border border-[#FF5A1F]/30">
                VERIFIED
              </span>
            </div>

            {/* Capability Summary */}
            <p className="text-base sm:text-lg font-body text-[#F1EEE7] leading-relaxed mb-6">
              {activeDomain.summary}
            </p>

            {/* Performance Benchmark */}
            <div className="p-3 bg-[#090909] border border-[#292824] rounded text-xs font-mono text-[#85827A] mb-6 flex items-center justify-between">
              <span className="text-[#85827A] uppercase">BENCHMARK:</span>
              <span className="text-[#FF5A1F] font-semibold">{activeDomain.stats}</span>
            </div>

            {/* Stack Pills */}
            <div className="space-y-2 mb-6">
              <span className="text-[0.62rem] font-mono text-[#85827A] uppercase tracking-widest block">
                PRODUCTION TECHNOLOGY LAYER:
              </span>
              <div className="flex flex-wrap gap-2">
                {activeDomain.techs.map(tech => (
                  <span key={tech} className="text-xs font-mono px-3 py-1.5 border border-[#292824] bg-[#181817] text-[#F1EEE7] rounded">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Shipped Implementations */}
            <div className="pt-5 border-t border-[#292824]">
              <span className="text-[0.62rem] font-mono text-[#85827A] uppercase tracking-widest block mb-2">
                PROVEN IN PRODUCTION SYSTEMS:
              </span>
              <div className="flex flex-wrap gap-3">
                {activeDomain.projects.map((proj, pIdx) => (
                  <div key={pIdx} className="flex items-center gap-2 text-xs font-mono text-[#F1EEE7] bg-[#090909] border border-[#292824] px-3 py-1.5 rounded">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#FF5A1F]" />
                    <span>{proj}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
