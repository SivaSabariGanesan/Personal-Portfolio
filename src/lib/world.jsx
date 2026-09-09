// src/lib/world.jsx
// Global exploration state — tracks which sections the visitor has seen this session
// Local session state only — no external tracking

import React, { createContext, useContext, useState, useCallback } from 'react';

const WorldContext = createContext(null);

const SECTIONS = ['world', 'projects', 'skills', 'journey', 'about', 'contact'];

export function WorldProvider({ children }) {
  const [visited, setVisited] = useState(new Set());
  const [activeSection, setActiveSection] = useState('world');
  const [projectWorldsEntered, setProjectWorldsEntered] = useState(new Set());

  const markVisited = useCallback((section) => {
    setVisited(prev => new Set([...prev, section]));
  }, []);

  const enterProjectWorld = useCallback((id) => {
    setProjectWorldsEntered(prev => new Set([...prev, id]));
  }, []);

  const getProgress = () => ({
    total: SECTIONS.length,
    visited: visited.size,
    sections: SECTIONS.map(s => ({ id: s, visited: visited.has(s) })),
  });

  return (
    <WorldContext.Provider value={{
      visited,
      activeSection,
      setActiveSection,
      markVisited,
      projectWorldsEntered,
      enterProjectWorld,
      getProgress,
      sections: SECTIONS,
    }}>
      {children}
    </WorldContext.Provider>
  );
}

export function useWorld() {
  const ctx = useContext(WorldContext);
  if (!ctx) throw new Error('useWorld must be used within WorldProvider');
  return ctx;
}
