// src/components/projects/WorldsSection.jsx
// Projects as Worlds: Immersive, distinct interactive environments per project
// Features progressive disclosure, interactive topology/signal/RBAC simulations,
// deep case study modes, and achievement triggers.

import React, { useState, useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../../lib/scroll';
import { WORLDS, OTHER_PROJECTS } from '../../data/worlds';
import { useWorld } from '../../lib/world';
import { useAchievements } from '../../lib/achievements';
import { ExternalLink, ChevronRight, Terminal, Activity, Shield, Sparkles, Layers } from 'lucide-react';
import { Github } from '../BrandIcons';

// Simulation 1: Titanium Fest (Event Flow & Gate Topology)
function TitaniumSim() {
  const [activeGate, setActiveGate] = useState(1);
  const [scanCount, setScanCount] = useState(3412);
  const [status, setStatus] = useState('VALIDATED');

  const triggerScan = () => {
    setScanCount(prev => prev + 1);
    setStatus('VALIDATING...');
    setTimeout(() => setStatus('ENTRY GRANTED #0' + (scanCount + 1)), 250);
  };

  return (
    <div className="border border-grid bg-surface/80 p-5 font-mono relative overflow-hidden backdrop-blur-sm">
      <div className="flex items-center justify-between border-b border-grid pb-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-orange animate-ping" />
          <span className="text-sys text-bone">QR GATE-PASS TOPOLOGY</span>
        </div>
        <span className="text-coord text-orange">LATENCY: 42ms</span>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-4 text-center">
        {[1, 2, 3].map(gate => (
          <button
            key={gate}
            onClick={() => { setActiveGate(gate); triggerScan(); }}
            className={`p-3 border text-left transition-all ${
              activeGate === gate 
                ? 'border-orange bg-orange/10 text-bone' 
                : 'border-grid hover:border-muted text-muted'
            }`}
            data-cursor="true"
          >
            <div className="text-coord mb-1">GATE 0{gate}</div>
            <div className="text-xs font-bold text-bone">TURNSTILE</div>
            <div className="text-[0.6rem] text-orange mt-1">ACTIVE • 99.9%</div>
          </button>
        ))}
      </div>

      <div className="bg-obsidian border border-grid p-3 text-xs mb-4">
        <div className="flex justify-between text-muted text-[0.65rem] mb-1">
          <span>EVENT STREAM: PAYU + JWT INGRESS</span>
          <span className="text-orange">{status}</span>
        </div>
        <div className="text-bone font-mono text-xs truncate">
          &gt; POST /api/v1/gate/verify [UID: REC-2024-{(scanCount % 9000) + 1000}]
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-sys text-muted">TOTAL VERIFIED: <span className="text-bone">{scanCount.toLocaleString()}</span></span>
        <button 
          onClick={triggerScan}
          className="text-sys text-orange border border-orange/40 hover:border-orange px-3 py-1.5 transition-colors"
          data-cursor="true"
        >
          [ SIMULATE QR PASS SCAN ]
        </button>
      </div>
    </div>
  );
}

// Simulation 2: Campus Kiosk (WebSocket Live Transaction Stream)
function KioskSim() {
  const [messages, setMessages] = useState([
    { id: 1, text: 'WS_CONN: CLIENT_0x4F CONNECTED', time: '12:04:18' },
    { id: 2, text: 'REDIS_PUB: CART_UPDATE [ITEM: SNACK_BOX_A]', time: '12:04:19' },
    { id: 3, text: 'RAZORPAY: WEBHOOK_SIGNATURE_VERIFIED', time: '12:04:20' },
  ]);
  const [transacting, setTransacting] = useState(false);

  const simulateTx = () => {
    if (transacting) return;
    setTransacting(true);
    const newTxId = Math.random().toString(36).substring(2, 7).toUpperCase();
    
    setMessages(prev => [
      ...prev.slice(-3),
      { id: Date.now(), text: `TX_INIT: ORDER_${newTxId} VIA REDIS CACHE`, time: new Date().toLocaleTimeString() }
    ]);

    setTimeout(() => {
      setMessages(prev => [
        ...prev.slice(-3),
        { id: Date.now() + 1, text: `TX_SETTLED: ORDER_${newTxId} &lt;100ms`, time: new Date().toLocaleTimeString() }
      ]);
      setTransacting(false);
    }, 450);
  };

  return (
    <div className="border border-grid bg-surface/80 p-5 font-mono relative overflow-hidden backdrop-blur-sm">
      <div className="flex items-center justify-between border-b border-grid pb-3 mb-4">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-orange animate-pulse" />
          <span className="text-sys text-bone">WS + REDIS STREAM PIPELINE</span>
        </div>
        <span className="text-coord text-bone/60">SOCKET: ESTABLISHED</span>
      </div>

      {/* Stream Terminal */}
      <div className="bg-obsidian border border-grid p-3 space-y-2 mb-4 h-32 overflow-hidden flex flex-col justify-end text-[0.7rem]">
        {messages.map((m) => (
          <div key={m.id} className="flex gap-2">
            <span className="text-coord text-muted">{m.time}</span>
            <span className="text-bone/90">{m.text}</span>
          </div>
        ))}
        {transacting && (
          <div className="text-orange animate-pulse flex items-center gap-2">
            <span>● PRODUCING STREAM PACKET...</span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sys text-muted">BUFFER: <span className="text-bone">0 DROPPED</span></div>
        <button
          onClick={simulateTx}
          disabled={transacting}
          className="text-sys text-orange border border-orange/40 hover:border-orange px-3 py-1.5 transition-colors disabled:opacity-50"
          data-cursor="true"
        >
          [ DISPATCH TRANSACTION ]
        </button>
      </div>
    </div>
  );
}

// Simulation 3: PMS Devs (RBAC Matrix Visualizer)
function PMSSim() {
  const [selectedRole, setSelectedRole] = useState('LEAD');
  
  const roles = {
    PRESIDENT: { perms: ['Global Overview', 'Budget Approval', 'Assign Mentors', 'Full Write Access'], color: '#FF5A1F' },
    VP: { perms: ['Team Allocation', 'Sprint Reviews', 'Escalation Handling', 'Project Auditing'], color: '#E8E5D8' },
    MENTOR: { perms: ['Code Review', 'Architecture Sign-off', 'Sprint Guidance', 'Lead Feedback'], color: '#7D8076' },
    LEAD: { perms: ['Task Decomposition', 'Feature Branching', 'Daily Standup Logs', 'Issue Tracking'], color: '#FF5A1F' }
  };

  return (
    <div className="border border-grid bg-surface/80 p-5 font-mono relative overflow-hidden backdrop-blur-sm">
      <div className="flex items-center justify-between border-b border-grid pb-3 mb-4">
        <div className="flex items-center gap-2">
          <Shield className="w-3.5 h-3.5 text-orange" />
          <span className="text-sys text-bone">RBAC PERMISSION ENGINE</span>
        </div>
        <span className="text-coord text-orange">4-TIER MATRIX</span>
      </div>

      <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
        {Object.keys(roles).map(role => (
          <button
            key={role}
            onClick={() => setSelectedRole(role)}
            className={`px-3 py-1.5 border text-xs transition-all ${
              selectedRole === role
                ? 'border-orange bg-orange/10 text-bone font-bold'
                : 'border-grid text-muted hover:border-muted'
            }`}
            data-cursor="true"
          >
            {role}
          </button>
        ))}
      </div>

      <div className="bg-obsidian border border-grid p-3.5 mb-4">
        <div className="text-[0.65rem] text-muted mb-2 tracking-wider">GRANTED CAPABILITIES:</div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          {roles[selectedRole].perms.map((p, i) => (
            <div key={i} className="flex items-center gap-2 text-bone">
              <span className="text-orange text-xs">✓</span>
              <span>{p}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="text-coord text-muted text-right">
        SECURITY PROTOCOL: JWT HS256 + SCOPED ROUTE GUARDS
      </div>
    </div>
  );
}

export default function WorldsSection() {
  const sectionRef = useRef(null);
  const [expandedWorld, setExpandedWorld] = useState(null);
  const { markVisited, enterProjectWorld, projectWorldsEntered } = useWorld();
  const { unlock } = useAchievements();

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top center',
      onEnter: () => markVisited('projects'),
    });
    return () => trigger.kill();
  }, [markVisited]);

  const handleEnterWorld = (worldId) => {
    enterProjectWorld(worldId);
    unlock('DEEP DIVE');
    if (projectWorldsEntered.size + 1 >= WORLDS.length) {
      unlock('WORLD_CITIZEN');
    }
    setExpandedWorld(prev => prev === worldId ? null : worldId);
  };

  return (
    <section 
      ref={sectionRef} 
      id="projects" 
      className="world-section py-28 relative border-t border-grid"
      style={{ background: 'var(--color-obsidian)' }}
    >
      <div className="world-container">
        {/* Header */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-3">
            <span className="world-number">SECTION 02</span>
            <span className="text-sys">/ PROJECT WORLDS</span>
          </div>
          <h2 className="text-world-title text-bone max-w-3xl">
            Each project is an engineered world. Explore their architectures.
          </h2>
          <p className="text-body mt-4 max-w-2xl">
            Software is more than visual cards. Step inside the telemetry, real-time pipelines, and security layers built for high-stakes operation.
          </p>
        </div>

        {/* 3 Major Worlds */}
        <div className="space-y-24">
          {WORLDS.map((w, idx) => {
            const isExpanded = expandedWorld === w.id;

            return (
              <div 
                key={w.id} 
                className="border border-grid bg-surface/50 p-6 md:p-10 relative group transition-colors hover:border-muted"
              >
                {/* Header Row */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6 border-b border-grid pb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="world-number">WORLD {w.worldNumber}</span>
                      <span className="text-coord">COORD // 0{idx + 1}.SYS</span>
                      <span className="text-coord text-orange font-mono">[{w.role}]</span>
                    </div>
                    <h3 className="text-2xl md:text-4xl font-bold font-display text-bone">
                      {w.title}
                    </h3>
                    <p className="text-sys text-orange mt-1">{w.tagline}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    {w.links.live && (
                      <a
                        href={w.links.live}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-ghost flex items-center gap-1.5 text-xs py-2 px-3"
                        data-cursor="true"
                        onClick={() => unlock('CODE_FOUND')}
                      >
                        <span>LIVE SYSTEM</span>
                        <ExternalLink className="w-3.5 h-3.5 text-orange" />
                      </a>
                    )}
                    <a
                      href={w.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-ghost flex items-center gap-1.5 text-xs py-2 px-3"
                      data-cursor="true"
                      onClick={() => unlock('CODE_FOUND')}
                    >
                      <Github className="w-3.5 h-3.5 text-bone" />
                      <span>SOURCE</span>
                    </a>
                    <button
                      onClick={() => handleEnterWorld(w.id)}
                      className="btn-world text-xs py-2 px-4"
                      data-cursor="active"
                    >
                      {isExpanded ? '[ COLLAPSE WORLD ]' : '[ ENTER WORLD ]'}
                    </button>
                  </div>
                </div>

                {/* Primary Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left Column: Descriptions & Stats */}
                  <div className="lg:col-span-6 space-y-6">
                    <p className="text-body text-bone/90 leading-relaxed text-sm md:text-base">
                      {w.shortDesc}
                    </p>

                    {/* Stats Metrics Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 border-y border-grid">
                      {w.stats.map((stat, sIdx) => (
                        <div key={sIdx} className="bg-obsidian/60 p-3 border border-grid">
                          <div className="text-xs text-muted font-mono">{stat.label}</div>
                          <div className="text-lg md:text-xl font-bold font-display text-bone mt-0.5">
                            {stat.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack Pills */}
                    <div>
                      <div className="text-sys mb-2.5 text-muted">STACK ARCHITECTURE:</div>
                      <div className="flex flex-wrap gap-1.5">
                        {w.tags.map(t => (
                          <span key={t} className="world-tag">{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Interactive Simulation Component */}
                  <div className="lg:col-span-6">
                    {w.id === 'titanium-fest' && <TitaniumSim />}
                    {w.id === 'kiosk-app' && <KioskSim />}
                    {w.id === 'pms-devs' && <PMSSim />}
                  </div>
                </div>

                {/* Progressive Disclosure: Deep Case Study Environment */}
                {isExpanded && (
                  <div className="mt-8 pt-8 border-t border-grid animate-fadeIn space-y-6 bg-obsidian/80 p-6 border border-orange/30">
                    <div className="flex items-center gap-2 text-orange text-sys">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>DEEP DIVE CASE STUDY // TECHNICAL SPECS</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="border border-grid p-4 bg-surface/50">
                        <div className="text-sys text-orange mb-2">THE PROBLEM</div>
                        <p className="text-xs text-muted leading-relaxed">{w.problem}</p>
                      </div>
                      <div className="border border-grid p-4 bg-surface/50">
                        <div className="text-sys text-bone mb-2">THE SOLUTION</div>
                        <p className="text-xs text-muted leading-relaxed">{w.solution}</p>
                      </div>
                      <div className="border border-grid p-4 bg-surface/50">
                        <div className="text-sys text-orange mb-2">ARCHITECTURAL RESULT</div>
                        <p className="text-xs text-muted leading-relaxed">{w.result}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Secondary Projects: Field Entries */}
        <div className="mt-24 pt-16 border-t border-grid">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="world-number">SUB-SYSTEMS</span>
              <h3 className="text-xl md:text-2xl font-bold font-display text-bone mt-1">
                Field Experiments &amp; Utilities
              </h3>
            </div>
            <span className="text-coord">{OTHER_PROJECTS.length} REPOSITORIES</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {OTHER_PROJECTS.map(op => (
              <div 
                key={op.id}
                className="border border-grid bg-surface/40 p-5 hover:border-orange/60 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-display font-bold text-bone text-base">{op.title}</h4>
                    <a 
                      href={op.github} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="text-muted hover:text-orange transition-colors"
                      data-cursor="true"
                      onClick={() => unlock('CODE_FOUND')}
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  </div>
                  <p className="text-xs text-muted leading-relaxed mb-4">{op.desc}</p>
                </div>
                <div className="flex flex-wrap gap-1">
                  {op.tags.map(t => (
                    <span key={t} className="text-[0.6rem] font-mono px-2 py-0.5 border border-grid text-muted">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
