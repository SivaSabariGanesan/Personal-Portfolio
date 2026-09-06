// src/pages/AboutMe.jsx
import heroPortrait from '../assets/hero_portrait.jpg';
import SkillTable from '../components/SkillTable';
import { funFacts } from '../data/skills';
import { GraduationCap, Briefcase, MapPin } from 'lucide-react';

function TimelineItem({ icon: Icon, title, subtitle, period, points, accent = false }) {
  return (
    <div className="flex gap-4 group">
      <div className="flex flex-col items-center">
        <div
          className={`p-2 rounded-lg border flex-shrink-0 transition-colors ${
            accent
              ? 'border-accent/40 bg-accent/10 text-accent'
              : 'border-border bg-card-dark text-muted group-hover:border-accent/40 group-hover:text-accent'
          }`}
        >
          <Icon size={16} />
        </div>
        <div className="w-px flex-1 bg-border/30 mt-2" />
      </div>

      <div className="pb-8 flex-1">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
          <div>
            <h3 className="text-text font-bold text-sm">{title}</h3>
            <p className="text-accent text-xs mt-0.5">{subtitle}</p>
          </div>
          <span className="text-muted text-xs bg-card border border-border/50 rounded-full px-2.5 py-0.5 whitespace-nowrap">
            {period}
          </span>
        </div>

        {points && (
          <ul className="mt-3 flex flex-col gap-1.5">
            {points.map((pt, i) => (
              <li key={i} className="flex items-start gap-2 text-muted text-xs leading-relaxed">
                <span className="text-accent/60 mt-0.5 flex-shrink-0">▸</span>
                {pt}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function AboutMe() {
  return (
    <main className="py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 md:px-8">

        {/* Page Header */}
        <h1 className="text-accent font-bold text-2xl md:text-3xl mb-10">#about-me</h1>

        {/* Profile Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Photo */}
          <div className="relative flex justify-center md:justify-start md:col-span-1">
            <div className="absolute -top-3 -left-3 w-full h-full border border-accent/20 rounded-2xl pointer-events-none" />
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-accent/50 rounded-tl-sm z-10" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-accent/30 rounded-br-sm z-10" />
            <img
              src={heroPortrait}
              alt="Siva Sabari Ganesan"
              className="w-48 md:w-full rounded-2xl border border-border/50 object-cover"
              style={{ aspectRatio: '3/4', maxHeight: '380px' }}
            />
          </div>

          {/* Bio */}
          <div className="md:col-span-2">
            <h2 className="text-text font-bold text-xl md:text-2xl mb-1">
              Siva Sabari Ganesan A
            </h2>
            <div className="flex items-center gap-1.5 text-muted text-xs mb-4">
              <MapPin size={11} className="text-accent" />
              <span>Chennai, India</span>
              <span className="text-border mx-1">·</span>
              <span>Full Stack Developer</span>
            </div>

            <p className="text-muted text-sm leading-relaxed mb-4">
              I'm a final-year Computer Science student at Rajalakshmi Engineering College,
              Chennai, building full-stack web applications with real-world impact.
              I started coding out of curiosity and never stopped — I've shipped platforms
              that handled 13,000+ users, integrated payment gateways, and built real-time
              pipelines using WebSockets and Redis.
            </p>

            <p className="text-muted text-sm leading-relaxed mb-6">
              My stack spans React, Next.js, Node.js, Django, FastAPI, and PostgreSQL.
              I've also interned as a Full Stack Developer at WeDigi Studio, where I worked
              on responsive interfaces, RESTful APIs, and production deployments.
              When I'm not coding, you'll find me listening to music, exploring photography,
              or participating in hackathons — I've competed in 14+ national-level ones.
            </p>

            {/* Quick stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'User Signups', value: '13K+' },
                { label: 'Hackathons', value: '14+' },
                { label: 'Projects', value: '9+' },
                { label: 'CGPA', value: '7.16' },
              ].map((stat) => (
                <div key={stat.label} className="card-base rounded-xl text-center py-3">
                  <div className="text-accent text-lg font-bold">{stat.value}</div>
                  <div className="text-muted text-xs mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline: Experience + Education */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Experience */}
          <div>
            <h2 className="text-text font-bold text-base mb-6 flex items-center gap-2">
              <span className="text-accent">#</span>experience
            </h2>
            <TimelineItem
              icon={Briefcase}
              title="Full Stack Developer Intern"
              subtitle="WeDigi Studio"
              period="Dec 2025 – Feb 2026"
              accent
              points={[
                'Built responsive React.js interfaces with pixel-perfect design fidelity',
                'Developed RESTful APIs using FastAPI for core product features',
                'Optimised API response times and PostgreSQL query performance',
                'Deployed production apps using Coolify (self-hosted PaaS)',
                'Collaborated with designers, product managers, and senior engineers',
              ]}
            />
          </div>

          {/* Education */}
          <div>
            <h2 className="text-text font-bold text-base mb-6 flex items-center gap-2">
              <span className="text-accent">#</span>education
            </h2>
            <TimelineItem
              icon={GraduationCap}
              title="B.E. Computer Science"
              subtitle="Rajalakshmi Engineering College"
              period="Aug 2023 – May 2027"
              points={[
                'CGPA: 7.16',
                'Chennai, India',
                'Focus: Full-stack development, system design, and DSA',
              ]}
            />

            <h2 className="text-text font-bold text-base mb-6 flex items-center gap-2">
              <span className="text-accent">#</span>achievements
            </h2>
            <div className="flex flex-col gap-2">
              {[
                { icon: '🏆', text: '1st Place — Saveetha Engineering College Hackathon' },
                { icon: '⚡', text: '14+ National-level hackathons participated' },
                { icon: '🌐', text: 'Website Lead — Titanium Fest (13,000+ signups)' },
                { icon: '⚙', text: 'Operational Head — DEVS-REC Tech Team' },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 card-base rounded-lg py-2.5 px-3 text-xs"
                >
                  <span className="flex-shrink-0">{item.icon}</span>
                  <span className="text-muted">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="mb-16">
          <h2 className="text-accent font-bold text-xl md:text-2xl mb-6">#skills</h2>
          <SkillTable />
        </div>

        {/* Fun Facts */}
        <div>
          <h2 className="text-accent font-bold text-xl md:text-2xl mb-6">#my-fun-facts</h2>
          <div className="flex flex-wrap gap-2">
            {funFacts.map((fact) => (
              <span
                key={fact.text}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-border/60 bg-card text-muted text-xs hover:border-accent/50 hover:text-accent transition-all duration-150 cursor-default"
              >
                <span>{fact.icon}</span>
                <span>{fact.text}</span>
              </span>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}
