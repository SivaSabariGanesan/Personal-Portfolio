// src/App.jsx
// Main Application root: Orchestrates Lenis motion engine, World context,
// Boot lifecycle, Recruiter quick-access, Custom cursor, and Easter eggs.

import React, { useState, useEffect } from 'react';
import { initLenis, destroyLenis } from './lib/scroll';
import { WorldProvider } from './lib/world';
import { AchievementProvider, useAchievements } from './lib/achievements';
import { useKonami } from './lib/konami';

import CustomCursor from './components/CustomCursor';
import BootScreen from './components/world/BootScreen';
import CinematicNav from './components/cinematic/CinematicNav';
import RecruiterPanel from './components/world/RecruiterPanel';
import AchievementToast from './components/world/AchievementToast';
import World from './pages/World';

function AppContent() {
  const [booted, setBooted] = useState(false);
  const [recruiterOpen, setRecruiterOpen] = useState(false);
  const { unlock } = useAchievements();

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = initLenis();
    window.__lenis = lenis;

    return () => {
      destroyLenis();
      window.__lenis = null;
    };
  }, []);

  // Easter Egg: Konami Code triggers Night Builder achievement
  useKonami(() => {
    unlock('NIGHT_BUILDER');
    // Flash background grid momentarily
    const body = document.body;
    body.style.backgroundColor = '#FF5A1F';
    setTimeout(() => {
      body.style.backgroundColor = '';
    }, 180);
  });

  return (
    <div className="min-h-screen bg-obsidian text-bone selection:bg-orange/30 selection:text-bone font-body relative">
      {/* 00: Custom Magnetic Cursor */}
      <CustomCursor />

      {/* 01: Boot Screen Gateway */}
      {!booted && (
        <BootScreen onEnter={() => setBooted(true)} />
      )}

      {/* 02: Cinematic Navigation Header */}
      <CinematicNav onOpenRecruiter={() => setRecruiterOpen(true)} />

      {/* 03: Recruiter Quick-View Panel */}
      <RecruiterPanel 
        isOpen={recruiterOpen} 
        onClose={() => setRecruiterOpen(false)} 
      />

      {/* 04: Achievement Unlock Toasts */}
      <AchievementToast />

      {/* 05: Master Continuous World */}
      <World />
    </div>
  );
}

export default function App() {
  return (
    <WorldProvider>
      <AchievementProvider>
        <AppContent />
      </AchievementProvider>
    </WorldProvider>
  );
}
