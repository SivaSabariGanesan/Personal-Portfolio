// src/components/world/RecruiterPanel.jsx
// Quick Access Panel — Slide-out drawer providing immediate direct access to Resume, Projects, Experience, Skills, Contact.

import React, { useEffect, useRef } from 'react';
import { gsap } from '../../lib/scroll';
import { WORLDS } from '../../data/worlds';
import { FileText, ArrowUpRight, X, Mail, Phone, ExternalLink } from 'lucide-react';
import { Github, Linkedin } from '../BrandIcons';

const QUICK_SKILLS = [
  'React.js', 'Next.js', 'TypeScript', 'Python', 'Django',
  'FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'WebSockets',
  'Node.js', 'REST APIs', 'JWT', 'Git', 'Linux',
];

export default function RecruiterPanel({ isOpen, onClose }) {
  const panelRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    const panel = panelRef.current;
    const overlay = overlayRef.current;
    if (!panel || !overlay) return;

    if (isOpen) {
      gsap.to(overlay, { opacity: 1, pointerEvents: 'all', duration: 0.3, ease: 'none' });
      gsap.to(panel, { x: 0, duration: 0.4, ease: 'power3.out' });
    } else {
      gsap.to(panel, { x: '-100%', duration: 0.3, ease: 'power3.in' });
      gsap.to(overlay, { opacity: 0, pointerEvents: 'none', duration: 0.3, ease: 'none' });
    }
  }, [isOpen]);

  return (
    <>
      {/* Dimmed Backdrop Overlay */}
      <div
        ref={overlayRef}
        onClick={onClose}
        className="fixed inset-0 z-[98999] pointer-events-none opacity-0 bg-black/75 backdrop-blur-sm"
      />

      {/* Slide-out Drawer */}
      <div
        ref={panelRef}
        className="quick-access-panel"
        style={{ transform: 'translateX(-100%)' }}
      >
        <div className="p-8 min-h-full space-y-8">

          {/* Drawer Header */}
          <div className="flex items-start justify-between">
            <div>
              <div className="text-[0.62rem] font-mono text-[#FF5A1F] tracking-widest uppercase mb-1">
                EXPRESS DIRECT ACCESS
              </div>
              <h2 className="font-display font-bold text-2xl text-[#F1EEE7] tracking-tight">
                Siva Sabari Ganesan
              </h2>
              <p className="text-xs font-mono text-[#85827A] mt-1">
                FULL STACK DEVELOPER · CHENNAI, INDIA
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 border border-[#292824] bg-[#121212] hover:border-[#FF5A1F] text-[#F1EEE7] rounded transition-colors"
              title="Close Panel"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Action: View / Download Resume */}
          <div className="p-4 border border-[#FF5A1F]/40 bg-[#121212] rounded flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-[#FF5A1F]" />
              <div>
                <div className="text-xs font-display font-bold text-[#F1EEE7]">Curriculum Vitae / Resume</div>
                <div className="text-[0.65rem] font-mono text-[#85827A]">PDF FORMAT · UPDATED 2026</div>
              </div>
            </div>
            <a
              href="mailto:asivasabariganesan@gmail.com?subject=Requesting%20Resume%20-%20Siva%20Sabari%20Ganesan"
              className="btn-signal text-xs py-1.5 px-3"
            >
              <span>Request</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Direct Contact Links */}
          <div className="space-y-3">
            <div className="text-[0.65rem] font-mono text-[#FF5A1F] uppercase tracking-wider">
              COMMUNICATION CHANNELS
            </div>
            <div className="space-y-2 text-xs font-mono">
              <a
                href="mailto:asivasabariganesan@gmail.com"
                className="flex items-center justify-between p-3 border border-[#292824] bg-[#121212] hover:border-[#FF5A1F] text-[#F1EEE7] rounded transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#FF5A1F]" />
                  <span>asivasabariganesan@gmail.com</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#85827A]" />
              </a>

              <a
                href="https://linkedin.com/in/siva-sabari-ganesan-a-b3288a28b"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 border border-[#292824] bg-[#121212] hover:border-[#FF5A1F] text-[#F1EEE7] rounded transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Linkedin className="w-3.5 h-3.5 text-[#FF5A1F]" />
                  <span>LinkedIn Profile</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#85827A]" />
              </a>

              <a
                href="https://github.com/SivaSabariGanesan"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 border border-[#292824] bg-[#121212] hover:border-[#FF5A1F] text-[#F1EEE7] rounded transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Github className="w-3.5 h-3.5 text-[#FF5A1F]" />
                  <span>GitHub Repositories</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#85827A]" />
              </a>
            </div>
          </div>

          {/* Featured Production Projects */}
          <div className="space-y-3">
            <div className="text-[0.65rem] font-mono text-[#FF5A1F] uppercase tracking-wider">
              SHIPPED PLATFORMS
            </div>
            <div className="space-y-3">
              {WORLDS.map((w) => (
                <div key={w.id} className="border border-[#292824] bg-[#121212] p-4 rounded space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-sm text-[#F1EEE7]">{w.title}</span>
                    <span className="text-[0.65rem] font-mono text-[#FF5A1F] font-bold">{w.worldNumber}</span>
                  </div>
                  <p className="text-xs text-[#85827A] font-body">{w.shortDesc}</p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {w.tags.slice(0, 4).map(t => (
                      <span key={t} className="text-[0.6rem] font-mono px-2 py-0.5 border border-[#292824] bg-[#090909] text-[#85827A] rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Technical Stacks */}
          <div className="space-y-3">
            <div className="text-[0.65rem] font-mono text-[#FF5A1F] uppercase tracking-wider">
              PRIMARY TECHNOLOGIES
            </div>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_SKILLS.map(s => (
                <span key={s} className="text-xs font-mono px-2.5 py-1 border border-[#292824] bg-[#121212] text-[#F1EEE7] rounded">
                  {s}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
