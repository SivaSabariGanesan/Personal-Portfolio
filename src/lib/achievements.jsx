// src/lib/achievements.jsx
// Achievement system — real interaction-based discoveries only
// No fake XP, no decorative badges. Only meaningful portfolio exploration milestones.

import React, { createContext, useContext, useState, useCallback } from 'react';

export const ACHIEVEMENTS = {
  WORLD_CITIZEN: {
    id: 'WORLD_CITIZEN',
    title: 'WORLD CITIZEN',
    desc: 'Explored all 3 project worlds.',
    xp: 300,
  },
  DEEP_DIVE: {
    id: 'DEEP_DIVE',
    title: 'DEEP DIVE',
    desc: 'Entered a project world.',
    xp: 150,
  },
  NETWORK_MAPPER: {
    id: 'NETWORK_MAPPER',
    title: 'NETWORK MAPPER',
    desc: 'Explored the skill network.',
    xp: 200,
  },
  CODE_FOUND: {
    id: 'CODE_FOUND',
    title: 'CODE FOUND',
    desc: 'Opened source code.',
    xp: 100,
  },
  NIGHT_BUILDER: {
    id: 'NIGHT_BUILDER',
    title: 'NIGHT BUILDER',
    desc: 'You found a hidden path. Not everyone does.',
    xp: 500,
  },
  JOURNEY_COMPLETE: {
    id: 'JOURNEY_COMPLETE',
    title: 'JOURNEY COMPLETE',
    desc: 'You reached the end of the world.',
    xp: 400,
  },
};

const AchievementContext = createContext(null);

export function AchievementProvider({ children }) {
  const [unlocked, setUnlocked] = useState(new Set());
  const [queue, setQueue] = useState([]);

  const unlock = useCallback((id) => {
    if (!ACHIEVEMENTS[id]) return;
    if (unlocked.has(id)) return; // Don't double-unlock
    setUnlocked(prev => new Set([...prev, id]));
    setQueue(prev => [...prev, ACHIEVEMENTS[id]]);
  }, [unlocked]);

  const dequeue = useCallback(() => {
    setQueue(prev => prev.slice(1));
  }, []);

  return (
    <AchievementContext.Provider value={{ unlocked, unlock, queue, dequeue }}>
      {children}
    </AchievementContext.Provider>
  );
}

export function useAchievements() {
  const ctx = useContext(AchievementContext);
  if (!ctx) throw new Error('useAchievements must be within AchievementProvider');
  return ctx;
}
