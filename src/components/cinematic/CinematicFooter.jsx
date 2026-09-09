// src/components/cinematic/CinematicFooter.jsx
// Closing Footer CTA: "Let's build something that scales." + Contact + Social transmission links

import React, { useState } from 'react';
import { Mail, Copy, Check, Send, ArrowUpRight, Globe } from 'lucide-react';
import { Github, Linkedin } from '../BrandIcons';

export default function CinematicFooter() {
  const [copied, setCopied] = useState(false);
  const EMAIL = 'asivasabariganesan@gmail.com';

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer id="contact" className="py-28 md:py-40 bg-obsidian text-bone relative overflow-hidden">
      <div className="world-container relative z-10">
        
        {/* Eyebrow */}
        <div className="text-[0.65rem] font-mono tracking-widest text-cyan uppercase mb-4 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-ping" />
          <span>START A PROJECT OR CONVERSATION</span>
        </div>

        {/* Big Closing Headline */}
        <h2 className="text-display-huge font-display font-bold text-bone tracking-tight mb-8">
          Let's build something <br />
          <span className="text-cyan underline decoration-cyan/30 underline-offset-8">that scales.</span>
        </h2>

        <p className="text-muted text-base md:text-xl font-body max-w-2xl leading-relaxed mb-12">
          Whether you need a high-throughput backend architecture, a full-stack web application, or an agile engineer for your team — my inbox is open.
        </p>

        {/* Contact Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-4xl mb-20">
          
          {/* Main Direct Mail Card */}
          <div className="md:col-span-7 border border-grid bg-surface/80 p-6 md:p-8 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-muted mb-2">DIRECT EMAIL CHANNEL</div>
              <div className="text-base md:text-lg font-mono text-bone font-semibold break-all mb-4">
                {EMAIL}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-grid">
              <a
                href={`mailto:${EMAIL}`}
                className="bg-cyan text-obsidian font-display font-bold text-xs py-3 px-5 rounded-md flex items-center gap-2 hover:bg-white transition-all shadow-[0_0_20px_rgba(0,229,255,0.3)]"
                data-cursor="active"
              >
                <span>Send Email</span>
                <Send className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={copyEmail}
                className="border border-grid bg-obsidian text-bone hover:border-cyan text-xs py-3 px-4 rounded-md font-mono transition-all flex items-center gap-2"
                data-cursor="true"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-cyan" />
                    <span className="text-cyan">Copied to clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Social Profiles */}
          <div className="md:col-span-5 border border-grid bg-surface/60 p-6 md:p-8 flex flex-col justify-between space-y-3">
            <div className="text-xs font-mono text-muted uppercase">CONNECT CHANNELS</div>

            <div className="space-y-3">
              <a
                href="https://github.com/SivaSabariGanesan"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 border border-grid bg-obsidian/90 hover:border-cyan text-xs font-mono text-bone transition-colors"
                data-cursor="true"
              >
                <span className="flex items-center gap-2">
                  <Github className="w-4 h-4 text-cyan" />
                  GitHub / SivaSabariGanesan
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-muted" />
              </a>

              <a
                href="https://linkedin.com/in/siva-sabari-ganesan-a-b3288a28b"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 border border-grid bg-obsidian/90 hover:border-cyan text-xs font-mono text-bone transition-colors"
                data-cursor="true"
              >
                <span className="flex items-center gap-2">
                  <Linkedin className="w-4 h-4 text-cyan" />
                  LinkedIn / Sabari Ganesan
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-muted" />
              </a>
            </div>

            <div className="text-[0.65rem] font-mono text-muted text-right">
              LOCATION: CHENNAI, IN [UTC +5:30]
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-grid pt-8 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-muted">
          <div>
            <span className="text-bone font-bold">Sabari</span> · Full Stack Engineer © 2026
          </div>
          <button
            onClick={() => {
              const lenis = window.__lenis;
              if (lenis) lenis.scrollTo(0, { duration: 1.3 });
              else window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="hover:text-bone transition-colors"
            data-cursor="true"
          >
            ↑ Back to Top
          </button>
        </div>

      </div>
    </footer>
  );
}
