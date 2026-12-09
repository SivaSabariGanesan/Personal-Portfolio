// src/mono/data.js
// Portfolio content. Projects, skills and links come from the shared data files.

import { WORLDS, OTHER_PROJECTS } from '../data/worlds';
import { skillCategories } from '../data/skills';
import { socialLinks } from '../data/social';

export const NAME = 'Siva Sabari Ganesan';

export const INTRO =
  'I build full-stack products that stay up when thousands of people show up at once.';

export const ABOUT =
  "I'm a final-year Computer Science student at Rajalakshmi Engineering College in Chennai, with two full-stack internships behind me: FastAPI procurement workflows at Firstsource, and Node, React and Docker deploys at WeDigi Studio. On campus I led the Titanium Fest platform through 13,000+ signups and built the hostel booking system 2,000+ first-years used to get their rooms. I like owning both halves of the job, writing the code and keeping it running in production.";

// The one number that sums up each project, shown in the hover card.
const HEADLINE = {
  'titanium-fest': { value: '13,000+', label: 'users' },
  'hostel-booking': { value: '2,000+', label: 'students booked, 800+ payments' },
  'devs-recruitment': { value: '3', label: 'scoring pathways, double-blind panels' },
  stocksense: { value: '266', label: 'end-to-end tests' },
  'travel-planner': { value: 'Day 1→N', label: 'itineraries from Gemini' },
  'kiosk-app': { value: '<100ms', label: 'transaction updates' },
  'pms-devs': { value: '4', label: 'permission levels' },
};

// still in WORLDS for the older builds, but listed under smaller builds here
const SMALLER = new Set(OTHER_PROJECTS.map((p) => p.id));

export const WORK = WORLDS.filter((w) => !SMALLER.has(w.id)).map((w) => ({
  id: w.id,
  title: w.title,
  role: w.role,
  year: w.period,
  summary: w.shortDesc,
  problem: w.problem,
  solution: w.solution,
  result: w.result,
  stats: w.stats,
  tags: w.tags,
  links: w.links,
  headline: HEADLINE[w.id] ?? w.stats[0],
}));

export const OTHER_WORK = OTHER_PROJECTS;

export const NUMBERS = [
  { value: 13000, suffix: '+', label: 'People signed up on a platform I led' },
  { value: 3400, suffix: '+', label: 'Gate-pass QR scans, none failed' },
  { value: 14, suffix: '+', label: 'Hackathons entered' },
  { value: 1, prefix: '#', label: 'Finish at a 24-hour hackathon' },
];

export const SKILLS = skillCategories.map((c) => ({ label: c.label, items: c.skills }));

export const EXPERIENCE = [
  {
    years: 'Jun — Sep 2026',
    role: 'Software Developer Intern',
    org: 'Firstsource Private Limited',
    detail: 'Worked on the backend of an enterprise Procure-to-Pay application used to raise, approve and track company purchases.',
    points: [
      'Built backend APIs and business logic in Python and FastAPI.',
      'Implemented 2 core procurement workflows, Purchase Requests and Purchase Orders, each with multi-step approvals.',
      'Added role-based access control so every approval step is limited to the right people.',
      'Wrote the database operations behind both workflows.',
      'Integrated frontend and backend features with the development team and debugged issues across both.',
    ],
    tags: ['Python', 'FastAPI', 'RBAC', 'REST APIs', 'SQL'],
  },
  {
    years: 'Dec 2025 — Feb 2026',
    role: 'Full Stack Developer Intern',
    org: 'WeDigi Studio',
    detail: 'Worked on both development and deployment of live client applications during a 3-month internship.',
    points: [
      'Built the HomeMan API in Node.js, TypeScript and Express.js, with Firebase Authentication and 3 sign-in methods.',
      'Tested the API with Vitest and Supertest and documented it with Swagger/OpenAPI.',
      'Containerised the HomeMan backend with Docker and handled production deployments on Coolify.',
      'Developed React.js interfaces and REST APIs for live client projects, and optimised database queries.',
    ],
    tags: ['Node.js', 'TypeScript', 'Express.js', 'Firebase Auth', 'Docker', 'Coolify', 'React.js', 'Vitest'],
  },
  {
    years: '2025 — 2026',
    role: 'Website Engineering Lead',
    org: 'Titanium Fest, REC',
    detail: 'Led the website team behind the live event platform for Titanium Fest at Rajalakshmi Engineering College.',
    points: [
      'Worked on backend development and deployment of a platform with 13,000+ signups and 4,700+ registrations.',
      'Integrated the PayU payment gateway with secure transaction handling, processing 1,900+ payments.',
      'Built a QR gate-pass system with real-time validation that handled 3,400+ scans during live events.',
    ],
    tags: ['Next.js', 'PostgreSQL', 'PayU', 'QR Systems'],
  },
  {
    years: '2023 — 2027',
    role: 'B.E. Computer Science',
    org: 'Rajalakshmi Engineering College',
    detail: 'First place at the Saveetha 24-hour hackathon. Mentor juniors on Git and open source.',
  },
];

export const LINKS = socialLinks;
export const EMAIL = socialLinks.find((l) => l.id === 'email');
export const PHONE = socialLinks.find((l) => l.id === 'phone');
