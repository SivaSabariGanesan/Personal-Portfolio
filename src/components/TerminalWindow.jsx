// src/components/TerminalWindow.jsx
import React, { useState } from 'react';

export default function TerminalWindow() {
  const [activeTab, setActiveTab] = useState(0);

  const terminalTabs = [
    { name: 'siva@portfolio:~', id: 'main' },
  ];

  return (
    <div className="w-full rounded-xl border border-border bg-card-dark shadow-2xl overflow-hidden font-mono text-xs select-none">
      {/* 1. Terminal Window Header */}
      <div className="bg-[#090C12] px-4 py-2.5 border-b border-border flex items-center justify-between">
        {/* Left: Window Dots & Tabs */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444] inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B] inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] inline-block" />
          </div>

          <div className="flex items-center gap-1 bg-card border border-border/80 px-3 py-1 rounded text-slate-300 text-[11px]">
            <span>{terminalTabs[0].name}</span>
            <span className="text-muted hover:text-white ml-2 cursor-pointer text-xs">×</span>
          </div>

          <button className="text-muted hover:text-white text-xs px-1" title="New Tab">
            +
          </button>
        </div>

        {/* Right: Window Index */}
        <div className="text-muted text-[11px] font-mono tracking-widest hidden sm:block">
          01 / 05
        </div>
      </div>

      {/* 2. Terminal Body Split Grid */}
      <div className="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#080B11] text-[12px] leading-relaxed">

        {/* Left Side: CLI Prompts & Values */}
        <div className="lg:col-span-7 flex flex-col gap-2.5 text-slate-300">
          <div>
            <span className="text-gold font-bold mr-2">$</span>
            <span className="text-slate-400">whoami</span>
            <div className="text-slate-200 pl-4">siva-sabari</div>
          </div>

          <div>
            <span className="text-gold font-bold mr-2">$</span>
            <span className="text-slate-400">role</span>
            <div className="text-slate-200 pl-4">student &amp;&amp; developer</div>
          </div>

          <div>
            <span className="text-gold font-bold mr-2">$</span>
            <span className="text-slate-400">location</span>
            <div className="text-slate-200 pl-4">Chennai, India</div>
          </div>

          <div>
            <span className="text-gold font-bold mr-2">$</span>
            <span className="text-slate-400">currently</span>
            <div className="text-slate-200 pl-4">building impactful products...</div>
          </div>

          <div>
            <span className="text-gold font-bold mr-2">$</span>
            <span className="text-slate-400">status</span>
            <div className="pl-4 flex items-center gap-2 text-emerald">
              <span className="w-2 h-2 rounded-full bg-emerald inline-block animate-pulse" />
              <span>Open to opportunities</span>
            </div>
          </div>

          <div>
            <span className="text-gold font-bold mr-2">$</span>
            <span className="text-slate-400">tech</span>
            <div className="text-slate-200 pl-4 flex flex-wrap gap-2 pt-0.5">
              <span className="text-gold-light">React.js</span>
              <span className="text-slate-400">•</span>
              <span className="text-gold-light">Next.js</span>
              <span className="text-slate-400">•</span>
              <span className="text-gold-light">Node.js</span>
              <span className="text-slate-400">•</span>
              <span className="text-gold-light">Python</span>
            </div>
          </div>

          <div>
            <span className="text-gold font-bold mr-2">$</span>
            <span className="text-slate-400">motto</span>
            <div className="text-slate-300 pl-4 italic">
              &ldquo;Consistent progress &gt; Perfection&rdquo;
            </div>
          </div>

          {/* Active blinking prompt line */}
          <div className="flex items-center pt-1">
            <span className="text-gold font-bold mr-2">$</span>
            <span className="cursor-blink" />
          </div>
        </div>

        {/* Right Side: Wireframe ASCII Tech Sphere & Workflow */}
        <div className="lg:col-span-5 flex flex-col justify-between items-center lg:items-end border-t lg:border-t-0 lg:border-l border-border/60 pt-4 lg:pt-0 lg:pl-5">
          {/* Wireframe Globe SVG */}
          <div className="relative w-36 h-36 flex items-center justify-center my-auto">
            <svg viewBox="0 0 100 100" className="w-full h-full text-gold/30 animate-[spin_40s_linear_infinite]">
              {/* Outer dashed boundary */}
              <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" />
              {/* Latitude and Longitude ellipses */}
              <ellipse cx="50" cy="50" rx="46" ry="18" fill="none" stroke="currentColor" strokeWidth="0.8" />
              <ellipse cx="50" cy="50" rx="46" ry="34" fill="none" stroke="currentColor" strokeWidth="0.8" />
              <ellipse cx="50" cy="50" rx="18" ry="46" fill="none" stroke="currentColor" strokeWidth="0.8" />
              <ellipse cx="50" cy="50" rx="34" ry="46" fill="none" stroke="currentColor" strokeWidth="0.8" />
              {/* Core Node */}
              <circle cx="50" cy="50" r="3" fill="#E5A93C" className="opacity-90" />
            </svg>

            {/* Workflow Mantra Pills */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-[9px] tracking-widest text-slate-400 font-bold gap-1">
              <span className="text-gold-light/90">IDEAS</span>
              <span>CODE</span>
              <span className="text-gold-light/90">PROTOTYPE</span>
              <span>DEPLOY</span>
              <span className="text-gold-light/90">LEARN</span>
              <span>REPEAT</span>
            </div>
          </div>

          {/* Footer code comment */}
          <div className="text-[10px] text-muted text-center lg:text-right pt-3 font-mono">
            <div>/* A better web</div>
            <div className="pl-3">for a brighter tomorrow. */</div>
          </div>
        </div>

      </div>
    </div>
  );
}
