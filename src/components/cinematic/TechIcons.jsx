// src/components/cinematic/TechIcons.jsx
// Lightweight SVG icons for the 10 core tools: JS, TS, Python, React, Next.js, Node.js, PostgreSQL, MongoDB, Firebase, Redis

import React from 'react';

export const TECH_ICONS = [
  {
    name: 'JavaScript',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M0 0h24v24H0z" fill="none"/>
        <path d="M3 3h18v18H3V3zm14.5 13.5c-.3.5-.8.8-1.5.8-1 0-1.6-.6-1.6-1.7v-4.1h1.3v4.1c0 .5.3.7.6.7.4 0 .6-.2.8-.5l.4.7zm-4.7-.2c-.3.6-.9 1-1.7 1-1.3 0-2.1-.9-2.1-2.3 0-1.5.9-2.4 2.2-2.4.7 0 1.3.3 1.6.8l-1 .6c-.2-.3-.4-.4-.7-.4-.7 0-1.1.5-1.1 1.4 0 .8.4 1.3 1.1 1.3.3 0 .6-.1.8-.4l.9.4z" />
      </svg>
    ),
    color: '#F7DF1E',
  },
  {
    name: 'TypeScript',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 3h18v18H3V3zm8.2 8.7h-2v6.5H8v-6.5H6V10h5.2v1.7zm6 3.5c-.3.4-.7.7-1.3.7-.8 0-1.2-.4-1.2-1.1 0-.6.4-.9 1.2-1.2l.6-.2c1-.4 1.5-.9 1.5-1.8 0-1.2-.9-1.9-2.2-1.9-1 0-1.8.4-2.2 1.1l1.1.7c.2-.4.6-.7 1.1-.7.6 0 .9.3.9.8 0 .5-.3.7-1 .9l-.7.3c-1.1.4-1.6 1-1.6 2 0 1.3 1 2.1 2.4 2.1 1 0 1.8-.4 2.2-1.1l-1.1-.7z"/>
      </svg>
    ),
    color: '#3178C6',
  },
  {
    name: 'Python',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2c-3.3 0-5.5 1.5-5.5 3.5v2h5.5v1H5C3.3 8.5 2 10.3 2 12.5S3.3 16.5 5 16.5h1.5v-2c0-1.9 1.6-3.5 3.5-3.5h5.5v-1h-5.5V8c0-3.3 2.7-6 6-6h-4zm0 20c3.3 0 5.5-1.5 5.5-3.5v-2H12v-1h7c1.7 0 3-1.8 3-4s-1.3-4-3-4h-1.5v2c0 1.9-1.6 3.5-3.5 3.5H8.5v1H14v2c0 3.3-2.7 6-6 6h4z"/>
      </svg>
    ),
    color: '#3776AB',
  },
  {
    name: 'React',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <ellipse cx="12" cy="12" rx="10" ry="4"/>
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/>
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>
        <circle cx="12" cy="12" r="1.8" fill="currentColor"/>
      </svg>
    ),
    color: '#61DAFB',
  },
  {
    name: 'Next.js',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.36 14.5l-4.88-6.3v6.3H9V7.5h1.64l4.84 6.3V7.5h1.52v9h-1.64z"/>
      </svg>
    ),
    color: '#FFFFFF',
  },
  {
    name: 'Node.js',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L3 7.2v10.4L12 22l9-4.4V7.2L12 2zm6.8 14.6l-6.8 3.3-6.8-3.3V8.1l6.8-3.9 6.8 3.9v8.5z"/>
      </svg>
    ),
    color: '#5FA04E',
  },
  {
    name: 'PostgreSQL',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 3c-4.4 0-8 3.6-8 8 0 3.5 2.3 6.5 5.5 7.5v-2.2c-2.3-.9-4-3.1-4-5.3 0-3.3 2.7-6 6.5-6s6.5 2.7 6.5 6c0 2.2-1.7 4.4-4 5.3v2.2c3.2-1 5.5-4 5.5-7.5 0-4.4-3.6-8-8-8z"/>
      </svg>
    ),
    color: '#4169E1',
  },
  {
    name: 'MongoDB',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C11.5 2 7 8 7 13.5 7 17.5 9.5 21 12 22c2.5-1 5-4.5 5-8.5C17 8 12.5 2 12 2zm0 18c-1.5-.7-3-3.2-3-6.5 0-3.3 2.3-7.5 3-9.5.7 2 3 6.2 3 9.5 0 3.3-1.5 5.8-3 6.5z"/>
      </svg>
    ),
    color: '#47A248',
  },
  {
    name: 'Firebase',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M4.5 16.5L6.8 2.3c.1-.5.7-.7 1-.3l3.2 5.9-6.5 8.6zm13.7-2.3L15.3 4.2c-.2-.5-.9-.6-1.2-.1L4.2 18.2l7.8 4.4c.5.3 1.1.3 1.6 0l4.6-8.4z"/>
      </svg>
    ),
    color: '#FFCA28',
  },
  {
    name: 'Redis',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M2 9.5l10-4.5 10 4.5-10 4.5L2 9.5zm0 5l10 4.5 10-4.5-1.5-.7-8.5 3.8-8.5-3.8L2 14.5zm0 3.5l10 4.5 10-4.5-1.5-.7-8.5 3.8-8.5-3.8L2 18z"/>
      </svg>
    ),
    color: '#DC382D',
  },
];
