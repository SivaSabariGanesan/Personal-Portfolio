// src/pages/World.jsx
// "Sabari" Portfolio — Bold Cinematic Experience modeled after Filmbot.com
// Assembles the full-bleed dark narrative, oversized display typography, tilted dashboard collage,
// flagship deep-dive, numbered project engines, community initiatives, partner venture, and testimonials.

import React from 'react';
import CinematicHero from '../components/cinematic/CinematicHero';
import CinematicStat from '../components/cinematic/CinematicStat';
import CinematicStack from '../components/cinematic/CinematicStack';
import CinematicFlagship from '../components/cinematic/CinematicFlagship';
import CinematicProjects from '../components/cinematic/CinematicProjects';
import CinematicInitiatives from '../components/cinematic/CinematicInitiatives';
import CinematicPartner from '../components/cinematic/CinematicPartner';
import CinematicTestimonials from '../components/cinematic/CinematicTestimonials';
import CinematicFooter from '../components/cinematic/CinematicFooter';

export default function World() {
  return (
    <main className="relative bg-obsidian text-bone w-full min-h-screen">
      {/* 01: Hero with Tilted Overlapping UI Dashboards */}
      <CinematicHero />

      {/* 02: Oversized Stat Callout ("13K+ users · 41K+ visitors · zero downtime") */}
      <CinematicStat />

      {/* 03: Skills & Technology Stack Strip */}
      <CinematicStack />

      {/* 04: Flagship Deep-Dive ("From idea to 41,000 visitors." — Titanium Fest) */}
      <CinematicFlagship />

      {/* 05: Numbered Project Engines (01 AI Travel, 02 Kiosk, 03 Face Attendance) */}
      <CinematicProjects />

      {/* 06: Hackathons & Community Initiatives (IIT Kanpur, DEVS-REC) */}
      <CinematicInitiatives />

      {/* 07: onefolk.in Entrepreneurial Partner Section */}
      <CinematicPartner />

      {/* 08: Peer & Collaborator Testimonials */}
      <CinematicTestimonials />

      {/* 09: Closing CTA & Contact Horizon */}
      <CinematicFooter />
    </main>
  );
}
