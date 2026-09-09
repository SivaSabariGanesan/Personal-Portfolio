// src/components/contact/EndScreen.jsx
// Final Contact Destination: "You reached the end. But the next world has not been built yet."
// Instant clipboard copy, direct contact links, and journey completion achievement trigger.

import React, { useState, useEffect, useRef } from 'react';
import { ScrollTrigger } from '../../lib/scroll';
import { useWorld } from '../../lib/world';
import { useAchievements } from '../../lib/achievements';
import { Mail, Copy, Check, Send, Sparkles, ArrowUpRight } from 'lucide-react';
import { Github, Linkedin } from '../BrandIcons';

export default function EndScreen() {
  const sectionRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const { markVisited } = useWorld();
  const { unlock } = useAchievements();

  const EMAIL = 'asivasabariganesan@gmail.com';

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 70%',
      onEnter: () => {
        markVisited('contact');
        unlock('JOURNEY_COMPLETE');
      },
    });
    return () => trigger.kill();
  }, [markVisited, unlock]);

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section 
      ref={sectionRef} 
      id="contact" 
      className="world-section min-h-screen py-32 relative border-t border-grid bg-obsidian flex flex-col justify-between"
    >
      <div className="world-container relative z-10 my-auto">
        
        {/* Monospace Indicator */}
        <div className="flex items-center gap-3 mb-8">
          <span className="world-number">FINAL TERMINAL</span>
          <span className="text-sys text-muted">// WORLD HORIZON</span>
        </div>

        {/* Cinematic Headline */}
        <div className="space-y-4 max-w-4xl mb-12">
          <div className="text-sys text-orange tracking-widest uppercase">
            YOU REACHED THE EDGE OF THIS REALM.
          </div>
          <h2 className="text-display text-bone leading-[0.95]">
            BUT THE NEXT WORLD<br />
            <span className="text-orange">HAS NOT BEEN BUILT YET.</span>
          </h2>
          <p className="text-body text-bone/80 text-base md:text-lg max-w-2xl mt-4">
            Have a system in mind, an architectural challenge, or a high-impact team? Let's build the next world together.
          </p>
        </div>

        {/* Interactive Action Hub */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-4xl">
          
          {/* Main Direct Mail Action */}
          <div className="md:col-span-7 border border-grid bg-surface/70 p-6 md:p-8 flex flex-col justify-between">
            <div>
              <div className="text-sys text-muted mb-3">DIRECT FREQUENCY CHANNEL</div>
              <div className="font-mono text-sm md:text-lg text-bone break-all mb-4">
                {EMAIL}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-grid">
              <a
                href={`mailto:${EMAIL}`}
                className="btn-world py-2.5 px-5 flex items-center gap-2 text-xs"
                data-cursor="active"
              >
                <span>[ START A CONVERSATION ]</span>
                <Send className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={copyEmail}
                className="btn-ghost py-2.5 px-4 flex items-center gap-2 text-xs"
                data-cursor="true"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-orange" />
                    <span className="text-orange">COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>COPY EMAIL</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Social Links & Hub */}
          <div className="md:col-span-5 border border-grid bg-surface/50 p-6 md:p-8 flex flex-col justify-between space-y-4">
            <div className="text-sys text-muted">TRANSMISSION NODES</div>

            <div className="space-y-3">
              <a
                href="https://github.com/SivaSabariGanesan"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 border border-grid bg-obsidian hover:border-orange transition-colors text-xs font-mono text-bone"
                data-cursor="true"
                onClick={() => unlock('CODE_FOUND')}
              >
                <span className="flex items-center gap-2">
                  <Github className="w-4 h-4 text-orange" />
                  GITHUB / SIVASABARIGANESAN
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-muted" />
              </a>

              <a
                href="https://linkedin.com/in/siva-sabari-ganesan-a-b3288a28b"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 border border-grid bg-obsidian hover:border-orange transition-colors text-xs font-mono text-bone"
                data-cursor="true"
              >
                <span className="flex items-center gap-2">
                  <Linkedin className="w-4 h-4 text-orange" />
                  LINKEDIN / NETWORK
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-muted" />
              </a>
            </div>

            <div className="text-coord text-muted text-right">
              ENCRYPTION: TLS 1.3 // STATUS: LISTENING
            </div>
          </div>

        </div>

      </div>

      {/* World Footer Bar */}
      <div className="border-t border-grid pt-8 mt-20">
        <div className="world-container flex flex-wrap items-center justify-between gap-4 text-coord">
          <div className="flex items-center gap-4">
            <span className="text-bone font-mono">SSG.DEV // 2026</span>
            <span>CHENNAI, INDIA</span>
            <span className="text-orange">ALL WORLDS OPERATIONAL</span>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={() => {
                const lenis = window.__lenis;
                if (lenis) lenis.scrollTo(0, { duration: 1.5 });
                else window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-muted hover:text-bone transition-colors"
              data-cursor="true"
            >
              ↑ RETURN TO ORBIT
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
