// src/CinematicApp.jsx (previous cinematic build, kept for reference)
// Main Application root: Orchestrates Lenis motion engine, World context,
// Quick Access drawer, subtle Custom tracking dot, and subtle Easter eggs.

import React, { useState, useEffect } from 'react';
import { initLenis, destroyLenis } from './lib/scroll';
import { WorldProvider } from './lib/world';
import { AchievementProvider, useAchievements } from './lib/achievements';
import { useKonami } from './lib/konami';

import CustomCursor from './components/CustomCursor';
import CinematicNav from './components/cinematic/CinematicNav';
import RecruiterPanel from './components/world/RecruiterPanel';
import AchievementToast from './components/world/AchievementToast';
import World from './pages/World';

function AppContent() {
  const [quickAccessOpen, setQuickAccessOpen] = useState(false);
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

  // Easter Egg: Konami Code triggers Night Builder achievement & subtle flash
  useKonami(() => {
    unlock('NIGHT_BUILDER');
    const body = document.body;
    body.style.transition = 'filter 0.3s ease';
    body.style.filter = 'contrast(1.2) hue-rotate(10deg)';
    setTimeout(() => {
      body.style.filter = '';
    }, 2800);
  });

  return (
    <div className="min-h-screen bg-[#090909] text-[#F1EEE7] selection:bg-[#FF5A1F]/25 selection:text-[#F1EEE7] font-body relative">
      {/* 00: Subtle Precision Tracking Focal Point (Native Cursor Preserved) */}
      <CustomCursor />

      {/* 01: Minimal Persistent Navigation Header with Story Progress Indicator */}
      <CinematicNav 
        onOpenQuickAccess={() => setQuickAccessOpen(true)}
        onOpenRecruiter={() => setQuickAccessOpen(true)} 
      />

      {/* 02: Express Quick Access Panel (Resume, Projects, Experience, Contact) */}
      <RecruiterPanel 
        isOpen={quickAccessOpen} 
        onClose={() => setQuickAccessOpen(false)} 
      />

      {/* 03: Exploration Achievement Discovery Toast */}
      <AchievementToast />

      {/* 04: Continuous 11-Stage Cinematic Experience */}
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
