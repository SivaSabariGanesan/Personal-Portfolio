// src/components/skills/SkillNetwork.jsx
// Interactive Skill System — Not a generic grid of badges.
// A live topological graph of interconnected systems, domains, and technologies.
// Hovering skills highlights related projects and traces dependencies.

import React, { useState, useEffect, useRef } from 'react';
import { ScrollTrigger } from '../../lib/scroll';
import { SKILL_GRAPH, WORLDS } from '../../data/worlds';
import { useWorld } from '../../lib/world';
import { useAchievements } from '../../lib/achievements';
import { Network, Cpu, Database, Server, Code2, Globe } from 'lucide-react';

export default function SkillNetwork() {
  const sectionRef = useRef(null);
  const [activeNode, setActiveNode] = useState(null);
  const [hoveredCount, setHoveredCount] = useState(0);
  const { markVisited } = useWorld();
  const { unlock } = useAchievements();

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top center',
      onEnter: () => markVisited('skills'),
    });
    return () => trigger.kill();
  }, [markVisited]);

  const handleNodeHover = (node) => {
    setActiveNode(node);
    setHoveredCount(prev => {
      const next = prev + 1;
      if (next >= 5) {
        unlock('NETWORK_MAPPER');
      }
      return next;
    });
  };

  // Find connected nodes
  const connectedNodeIds = new Set();
  if (activeNode) {
    connectedNodeIds.add(activeNode.id);
    SKILL_GRAPH.edges.forEach(([a, b]) => {
      if (a === activeNode.id) connectedNodeIds.add(b);
      if (b === activeNode.id) connectedNodeIds.add(a);
    });
  }

  // Find which projects use this skill
  const relatedProjects = activeNode?.projects?.map(pId => 
    WORLDS.find(w => w.id === pId)
  ).filter(Boolean) || [];

  return (
    <section 
      ref={sectionRef} 
      id="skills" 
      className="world-section py-28 relative border-t border-grid bg-obsidian"
    >
      <div className="world-container">
        {/* Header */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-3">
            <span className="world-number">SECTION 03</span>
            <span className="text-sys">/ SKILL TOPOLOGY</span>
          </div>
          <h2 className="text-world-title text-bone max-w-3xl">
            A continuous network of architecture, languages, and distributed systems.
          </h2>
          <p className="text-body mt-4 max-w-2xl">
            Hover or touch nodes in the graph to observe architectural linkages, dependencies, and real-world system implementations.
          </p>
        </div>

        {/* Network & Info Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left / Main: Interactive SVG Graph Canvas */}
          <div className="lg:col-span-8 border border-grid bg-surface/60 p-6 md:p-8 relative overflow-hidden backdrop-blur-sm">
            <div className="flex items-center justify-between border-b border-grid pb-4 mb-6">
              <div className="flex items-center gap-2">
                <Network className="w-4 h-4 text-orange" />
                <span className="text-sys text-bone">DEPENDENCY MESH</span>
              </div>
              <span className="text-coord">NODES: {SKILL_GRAPH.nodes.length} // EDGES: {SKILL_GRAPH.edges.length}</span>
            </div>

            {/* SVG Visualizer */}
            <div className="relative aspect-[16/10] w-full border border-grid/40 bg-obsidian/80 rounded-sm">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                {/* Connections (Edges) */}
                {SKILL_GRAPH.edges.map(([fromId, toId], i) => {
                  const fromNode = SKILL_GRAPH.nodes.find(n => n.id === fromId);
                  const toNode = SKILL_GRAPH.nodes.find(n => n.id === toId);
                  if (!fromNode || !toNode) return null;

                  const isConnected = activeNode && (
                    (activeNode.id === fromId && connectedNodeIds.has(toId)) ||
                    (activeNode.id === toId && connectedNodeIds.has(fromId))
                  );

                  return (
                    <line
                      key={i}
                      x1={fromNode.x}
                      y1={fromNode.y}
                      x2={toNode.x}
                      y2={toNode.y}
                      stroke={isConnected ? '#00E5FF' : '#18222C'}
                      strokeWidth={isConnected ? '0.8' : '0.4'}
                      strokeDasharray={isConnected ? 'none' : '1, 1'}
                      className="transition-all duration-300"
                    />
                  );
                })}

                {/* Nodes */}
                {SKILL_GRAPH.nodes.map(node => {
                  const isHovered = activeNode?.id === node.id;
                  const isNeighbor = connectedNodeIds.has(node.id);
                  const hasProjects = node.projects.length > 0;

                  return (
                    <g 
                      key={node.id} 
                      className="cursor-pointer transition-transform group"
                      onMouseEnter={() => handleNodeHover(node)}
                      onClick={() => handleNodeHover(node)}
                    >
                      {/* Outer pulse ring for active/pillar */}
                      {(isHovered || node.type === 'pillar') && (
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={isHovered ? 4.5 : 3.5}
                          fill="none"
                          stroke={isHovered ? '#00E5FF' : '#7E8E9F'}
                          strokeWidth="0.4"
                          opacity="0.6"
                          className={isHovered ? 'animate-ping' : ''}
                        />
                      )}

                      {/* Main Node Point */}
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isHovered ? 2.8 : 2.0}
                        fill={isHovered ? '#00E5FF' : isNeighbor ? '#F0F6FC' : '#151D24'}
                        stroke={isHovered ? '#00E5FF' : isNeighbor ? '#00E5FF' : '#7E8E9F'}
                        strokeWidth={isHovered ? '0.6' : '0.3'}
                        className="transition-all duration-200"
                      />

                      {/* Node Label */}
                      <text
                        x={node.x}
                        y={node.y + 4.2}
                        textAnchor="middle"
                        className={`text-[2.5px] font-mono select-none transition-colors duration-200 ${
                          isHovered 
                            ? 'fill-orange font-bold text-[3px]' 
                            : isNeighbor 
                            ? 'fill-bone' 
                            : 'fill-muted'
                        }`}
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Matrix Legend */}
            <div className="flex flex-wrap items-center justify-between gap-4 mt-6 text-coord pt-4 border-t border-grid">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-orange inline-block" /> ACTIVE NODE
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full border border-bone inline-block" /> CONNECTED
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-surface-2 border border-muted inline-block" /> IDLE
                </span>
              </div>
              <div>TIP: HOVER OR TOUCH NODES TO INSPECT CONNECTIVITY</div>
            </div>
          </div>

          {/* Right Column: Node Telemetry & Linked Systems */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Active Node Detail Card */}
            <div className="border border-grid bg-surface/80 p-6">
              <div className="text-sys text-orange mb-2">TELEMETRY INSPECTOR</div>
              
              {activeNode ? (
                <div>
                  <h3 className="text-2xl font-bold font-display text-bone flex items-center justify-between">
                    <span>{activeNode.label}</span>
                    <span className="text-xs font-mono text-orange uppercase">[{activeNode.type}]</span>
                  </h3>
                  <p className="text-xs text-muted font-mono mt-2">
                    NODE_ID: {activeNode.id.toUpperCase()} // COORD: {activeNode.x},{activeNode.y}
                  </p>

                  <div className="mt-6 pt-4 border-t border-grid">
                    <div className="text-sys text-bone mb-3">LINKED PRODUCTION SYSTEMS:</div>
                    {relatedProjects.length > 0 ? (
                      <div className="space-y-2">
                        {relatedProjects.map(proj => (
                          <div key={proj.id} className="p-3 bg-obsidian border border-grid flex items-center justify-between">
                            <div>
                              <div className="text-xs font-bold text-bone">{proj.title}</div>
                              <div className="text-[0.65rem] text-orange font-mono">WORLD {proj.worldNumber}</div>
                            </div>
                            <a
                              href={`#projects`}
                              className="text-sys text-muted hover:text-bone text-[0.65rem]"
                              data-cursor="true"
                            >
                              VIEW ↗
                            </a>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-muted font-mono">
                        Core foundation layer utilized across multiple architectural workflows.
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="py-8 text-center">
                  <Network className="w-8 h-8 text-grid mx-auto mb-3" />
                  <p className="text-xs font-mono text-muted">
                    HOVER ANY GRAPH NODE TO INSPECT ARCHITECTURAL DEPENDENCIES
                  </p>
                </div>
              )}
            </div>

            {/* Core Competencies Quick Summary */}
            <div className="border border-grid bg-surface/50 p-6">
              <div className="text-sys text-bone mb-3">SYSTEM CAPABILITIES</div>
              <ul className="space-y-2 text-xs font-mono text-muted">
                <li className="flex items-center gap-2">
                  <span className="text-orange">&gt;</span> High-Throughput WebSockets &amp; Redis Pub/Sub
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-orange">&gt;</span> Relational Schema Design (PostgreSQL / ACID)
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-orange">&gt;</span> Role-Based Authorization &amp; JWT Verification
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-orange">&gt;</span> Containerized Deployments (Docker / Cloud)
                </li>
              </ul>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
