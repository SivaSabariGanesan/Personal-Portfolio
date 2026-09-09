// src/pages/World.jsx
// Full Cinematic Interactive Engineering Experience for SSG (Siva Sabari Ganesan)
// Assembles the 11-stage continuous narrative from Identity and Impact down to Contact.

import React from 'react';
import CinematicHero from '../components/cinematic/CinematicHero';
import CinematicStat from '../components/cinematic/CinematicStat';
import CinematicStack from '../components/cinematic/CinematicStack';
import CinematicFlagship from '../components/cinematic/CinematicFlagship';
import CinematicProjects from '../components/cinematic/CinematicProjects';
import CinematicJourney from '../components/cinematic/CinematicJourney';
import CinematicInitiatives from '../components/cinematic/CinematicInitiatives';
import CinematicPartner from '../components/cinematic/CinematicPartner';
import CinematicTestimonials from '../components/cinematic/CinematicTestimonials';
import CinematicAbout from '../components/cinematic/CinematicAbout';
import CinematicFooter from '../components/cinematic/CinematicFooter';

export default function World() {
  return (
    <main className="relative bg-[#090909] text-[#F1EEE7] w-full min-h-screen">
      {/* 01: Signature Developer System Hero */}
      <CinematicHero />

      {/* 02: Massive Impact Statement (41,000+ Visitors · Zero Downtime) */}
      <CinematicStat />

      {/* 03: Interactive Capability Architecture Map */}
      <CinematicStack />

      {/* 04: Flagship Case Study (Titanium Fest Deep-Dive) */}
      <CinematicFlagship />

      {/* 05: Editorial Project Sequence (AI Travel, Campus Kiosk, PMS / Biometrics) */}
      <CinematicProjects />

      {/* 06: Engineering Journey Progression (2023 Foundation -> 2026 Experimenting) */}
      <CinematicJourney />

      {/* 07: Beyond The Code (IIT Kanpur Hackathon Podium, DEVS-REC Leadership) */}
      <CinematicInitiatives />

      {/* 08: Entrepreneurial Chapter (onefolk.in) */}
      <CinematicPartner />

      {/* 09: Collaborator & Peer Testimonials */}
      <CinematicTestimonials />

      {/* 10: Personal About & Philosophy Section */}
      <CinematicAbout />

      {/* 11: Concluding Contact Horizon */}
      <CinematicFooter />
    </main>
  );
}
