// src/data/worlds.js
// World configurations — per-project visual identity, metadata, discovery content
// Each world is a unique environment with its own visual language

export const WORLDS = [
  {
    id: 'titanium-fest',
    worldNumber: '01',
    title: 'Titanium Fest',
    tagline: 'Event Management at Scale',
    shortDesc: 'A full-stack event platform serving 13,000 users with real-time QR validation.',
    role: 'Website Engineering Lead',
    period: '2025 — 2026',
    problem: 'Rajalakshmi Engineering College needed a platform to handle the largest tech fest in the region. Thousands of concurrent registrations, payment processing, and on-site gate verification — all at once.',
    solution: 'Architected a Next.js + PostgreSQL stack with JWT auth, PayU payment gateway, and a QR gate-pass verification engine that validated entry in sub-second response times.',
    architecture: 'Next.js · PostgreSQL · JWT · PayU · QR Engine · Redis Cache',
    result: '13,000 registered users. 4,700 event entries. 1,900 payment transactions. 3,400 QR scans processed without a single failure.',
    stats: [
      { label: 'Users', value: '13,000+' },
      { label: 'Entries', value: '4,700+' },
      { label: 'Payments', value: '1,900+' },
      { label: 'QR Scans', value: '3,400+' },
    ],
    tags: ['Next.js', 'PostgreSQL', 'PayU', 'QR Systems', 'JWT', 'Redis'],
    links: {
      live: 'https://titaniumfest.com',
      github: 'https://github.com/SivaSabariGanesan',
    },
    // Visual language: registration flow topology — nodes and edges
    world: {
      theme: 'flow-topology',
      description: 'An event pipeline — thousands of users flowing through registration nodes, payment gateways, and verification checkpoints.',
      envColor: '#0A0F14',
      nodeColor: '#00E5FF',
    },
  },
  {
    id: 'hostel-booking',
    worldNumber: '02',
    title: 'Campus Accommodation Suite',
    tagline: 'Concurrency-Safe Hostel Booking',
    shortDesc:
      'The hostel booking platform our college runs on: first-year students pick a room, pay online and get their allotment slip in minutes, with no double-booked beds.',
    role: 'Full Stack Developer',
    period: '2025 — 2026',
    problem:
      'Hostel admissions ran on paperwork, queues, spreadsheets and payment counters. Allocation rushes caused double-booked beds, wardens had no live view of occupancy, and payments took days to reconcile.',
    solution:
      'Built a student self-service portal and an admin portal on a Django REST backend. Room allocation runs in an atomic transaction with row-level locks, roles separate Chief Wardens, Superintendents, Finance Officers and Students, and PayU payments are verified by checksum and webhook before the allotment slip is issued.',
    architecture: 'React · TypeScript · Django REST · PostgreSQL · Redis · PayU · Docker · Nginx',
    result:
      '2,000+ students booked through it and 800+ payments went through, with zero double-booked beds. Booking and payment now take minutes instead of days of office visits.',
    stats: [
      { label: 'Users', value: '2,000+' },
      { label: 'Payments', value: '800+' },
      { label: 'Double bookings', value: '0' },
      { label: 'Roles', value: '4' },
    ],
    tags: ['React', 'TypeScript', 'Django REST', 'PostgreSQL', 'Redis', 'PayU', 'Docker', 'Nginx'],
    links: {
      live: null,
      github: 'https://github.com/SivaSabariGanesan',
    },
    // Visual language: block and floor grid of beds filling up
    world: {
      theme: 'room-grid',
      description: 'A hostel block filling up bed by bed — every booking locked, every slip issued.',
      envColor: '#0B0D0B',
      nodeColor: '#3BFF5B',
    },
  },
  {
    id: 'kiosk-app',
    worldNumber: '03',
    title: 'Campus Kiosk',
    tagline: 'Real-Time Transaction Pipeline',
    shortDesc: 'A WebSocket-driven digital kiosk for campus purchases with live transaction streaming.',
    role: 'Full Stack Developer',
    period: '2025 — 2026',
    problem: 'Students needed a fast, browser-native kiosk to purchase campus services. The system had to handle concurrent users with instant feedback — no page refreshes, no delays.',
    solution: 'Built a Django + React system with WebSocket channels for live transaction state, Redis as the pub/sub cache layer, and Razorpay for secure payment processing.',
    architecture: 'React · Django · PostgreSQL · WebSocket · Redis · Razorpay',
    result: 'Concurrent multi-user support with sub-100ms transaction state updates. Live queue management. Zero data loss under load.',
    stats: [
      { label: 'Latency', value: '<100ms' },
      { label: 'Real-time', value: 'WebSocket' },
      { label: 'Cache', value: 'Redis' },
      { label: 'Gateway', value: 'Razorpay' },
    ],
    tags: ['React', 'Django', 'PostgreSQL', 'Redis', 'WebSockets', 'Razorpay'],
    links: {
      live: null,
      github: 'https://github.com/SivaSabariGanesan',
    },
    // Visual language: oscilloscope signal / live data feed
    world: {
      theme: 'signal-stream',
      description: 'A live transaction stream — data pulses flowing through WebSocket channels in real time.',
      envColor: '#0A0D0A',
      nodeColor: '#7D8076',
    },
  },
  {
    id: 'pms-devs',
    worldNumber: '04',
    title: 'PMS Devs',
    tagline: 'Structured Authority & Workflow',
    shortDesc: 'A modular project management system with role-based access across 4 authority levels.',
    role: 'Full Stack Developer',
    period: '2025 — 2026',
    problem: 'Managing development teams with overlapping responsibilities and unclear authority caused workflow confusion. The team needed structured task routing with explicit permission hierarchies.',
    solution: 'Built a React + Django platform with RBAC across Mentor, President, VP, and Lead roles. Each role sees a different interface, different permissions, and different project scopes.',
    architecture: 'React · Django · PostgreSQL · JWT · REST API · RBAC',
    result: 'Four distinct role interfaces. Complete task lifecycle management. Clear ownership and escalation paths across the development team.',
    stats: [
      { label: 'RBAC Roles', value: '4' },
      { label: 'Architecture', value: 'Modular' },
      { label: 'Stack', value: 'Full-Stack' },
      { label: 'Auth', value: 'JWT + RBAC' },
    ],
    tags: ['React', 'Django', 'PostgreSQL', 'JWT', 'REST API', 'RBAC'],
    links: {
      live: null,
      github: 'https://github.com/SivaSabariGanesan',
    },
    // Visual language: org hierarchy / permission flow diagram
    world: {
      theme: 'org-hierarchy',
      description: 'A structured permission system — authority flowing through defined channels.',
      envColor: '#0B0C0B',
      nodeColor: '#E8E5D8',
    },
  },
];

export const OTHER_PROJECTS = [
  {
    id: 'weather-app',
    title: 'Weather App',
    desc: 'Real-time weather dashboard using OpenWeather API.',
    tags: ['React', 'API'],
    github: 'https://github.com/SivaSabariGanesan',
  },
  {
    id: 'qr-generator',
    title: 'QR Generator',
    desc: 'Dynamic QR code generator with custom styling and download.',
    tags: ['React', 'Canvas API'],
    github: 'https://github.com/SivaSabariGanesan',
  },
  {
    id: 'notes-app',
    title: 'Notes App',
    desc: 'Markdown notes with local storage persistence and tagging.',
    tags: ['React', 'LocalStorage', 'Markdown'],
    github: 'https://github.com/SivaSabariGanesan',
  },
  {
    id: 'portfolio-v1',
    title: 'Portfolio v1',
    desc: 'The first iteration — HTML, CSS, vanilla JS, built from scratch.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/SivaSabariGanesan',
  },
  {
    id: 'color-palette',
    title: 'Color Palette Tool',
    desc: 'Generate, explore and export harmonious color palettes.',
    tags: ['JavaScript', 'Canvas'],
    github: 'https://github.com/SivaSabariGanesan',
  },
  {
    id: 'markdown-previewer',
    title: 'Markdown Previewer',
    desc: 'Live markdown editor and previewer with syntax highlighting.',
    tags: ['React', 'Marked.js'],
    github: 'https://github.com/SivaSabariGanesan',
  },
];

export const SKILL_GRAPH = {
  nodes: [
    // Core pillars
    { id: 'systems',  label: 'SYSTEMS',   x: 50,  y: 10, type: 'pillar', projects: [] },

    // Layer 2 — domains
    { id: 'frontend', label: 'FRONTEND',  x: 25,  y: 30, type: 'domain', projects: ['titanium-fest', 'kiosk-app', 'pms-devs'] },
    { id: 'backend',  label: 'BACKEND',   x: 75,  y: 30, type: 'domain', projects: ['titanium-fest', 'kiosk-app', 'pms-devs'] },

    // Layer 3 — technologies
    { id: 'react',    label: 'React',     x: 15,  y: 52, type: 'tech',   projects: ['kiosk-app', 'pms-devs'] },
    { id: 'nextjs',   label: 'Next.js',   x: 32,  y: 52, type: 'tech',   projects: ['titanium-fest'] },
    { id: 'node',     label: 'Node.js',   x: 62,  y: 52, type: 'tech',   projects: [] },
    { id: 'django',   label: 'Django',    x: 78,  y: 52, type: 'tech',   projects: ['kiosk-app', 'pms-devs'] },
    { id: 'fastapi',  label: 'FastAPI',   x: 90,  y: 52, type: 'tech',   projects: [] },

    // Layer 4 — data/infra
    { id: 'postgres', label: 'PostgreSQL',x: 30,  y: 72, type: 'infra',  projects: ['titanium-fest', 'kiosk-app', 'pms-devs'] },
    { id: 'redis',    label: 'Redis',     x: 50,  y: 72, type: 'infra',  projects: ['kiosk-app'] },
    { id: 'docker',   label: 'Docker',    x: 70,  y: 72, type: 'infra',  projects: [] },
    { id: 'ws',       label: 'WebSocket', x: 50,  y: 88, type: 'tech',   projects: ['kiosk-app'] },
  ],
  edges: [
    ['systems', 'frontend'],
    ['systems', 'backend'],
    ['frontend', 'react'],
    ['frontend', 'nextjs'],
    ['backend', 'node'],
    ['backend', 'django'],
    ['backend', 'fastapi'],
    ['react', 'postgres'],
    ['nextjs', 'postgres'],
    ['django', 'postgres'],
    ['django', 'redis'],
    ['redis', 'ws'],
    ['node', 'docker'],
  ],
};
