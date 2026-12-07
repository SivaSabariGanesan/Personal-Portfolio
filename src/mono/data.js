// src/mono/data.js
// Portfolio content. Projects, skills and links come from the shared data files.

import { WORLDS, OTHER_PROJECTS } from '../data/worlds';
import { skillCategories } from '../data/skills';
import { socialLinks } from '../data/social';

export const NAME = 'Siva Sabari Ganesan';

export const INTRO =
  'I build full-stack products that stay up when thousands of people show up at once.';

export const ABOUT =
  "I'm a Computer Science student at Rajalakshmi Engineering College in Chennai. I work across the whole stack: React and Next.js on the front, Django, FastAPI and Node behind them, PostgreSQL and Redis underneath. I led the platform that took Titanium Fest through 13,000+ signups, and I keep entering hackathons because a 24-hour deadline teaches faster than anything else.";

// The one number that sums up each project, shown in the hover card.
const HEADLINE = {
  'titanium-fest': { value: '13,000+', label: 'users' },
  'kiosk-app': { value: '<100ms', label: 'transaction updates' },
  'pms-devs': { value: '4', label: 'permission levels' },
};

export const WORK = WORLDS.map((w) => ({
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
    years: '2025 — 2026',
    role: 'Full Stack Developer Intern',
    org: 'WeDigi Studio',
    detail:
      'Shipped client apps from Figma to production: React interfaces, FastAPI services on PostgreSQL, container deploys on Coolify.',
  },
  {
    years: '2024',
    role: 'Website Engineering Lead',
    org: 'Titanium Fest, REC',
    detail:
      'Led the event platform: 13,000+ signups, 1,900+ PayU payments and a QR gate-pass system that handled 3,400+ scans.',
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
