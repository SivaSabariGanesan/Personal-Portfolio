// src/pages/World.jsx
// The Master World: Single scrollable continuous developer universe.
// Assembles all world sectors with smooth Lenis-driven spatial progression.

import React from 'react';
import WorldEnv from '../components/world/WorldEnv';
import WorldsSection from '../components/projects/WorldsSection';
import SkillNetwork from '../components/skills/SkillNetwork';
import CareerMap from '../components/journey/CareerMap';
import AboutWorld from '../components/about/AboutWorld';
import EndScreen from '../components/contact/EndScreen';

export default function World() {
  return (
    <main className="relative bg-obsidian text-bone w-full min-h-screen">
      {/* 01: Hero / World Core */}
      <WorldEnv />

      {/* 02: Project Worlds */}
      <WorldsSection />

      {/* 03: Skill Network Topology */}
      <SkillNetwork />

      {/* 04: Career Progression Trajectory */}
      <CareerMap />

      {/* 05: Operator Profile & Philosophy */}
      <AboutWorld />

      {/* 06: Final Terminal / Contact Horizon */}
      <EndScreen />
    </main>
  );
}
