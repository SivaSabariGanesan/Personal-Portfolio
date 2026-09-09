// src/components/cinematic/CinematicFooter.jsx
// Section 11: CONTACT HORIZON — "LET'S BUILD SOMETHING WORTH REMEMBERING." + direct contact channels

import React, { useState } from 'react';
import { Mail, Copy, Check, Send, ArrowUpRight, ArrowUp } from 'lucide-react';
import { Github, Linkedin } from '../BrandIcons';

export default function CinematicFooter() {
  const [copied, setCopied] = useState(false);
  const EMAIL = 'asivasabariganesan@gmail.com';

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToTop = () => {
    const lenis = window.__lenis;
    if (lenis) lenis.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="py-28 md:py-40 bg-[#090909] text-[#F1EEE7] relative overflow-hidden">
      <div className="world-container relative z-10">
        
        {/* Eyebrow */}
        <div className="flex items-center gap-2 text-[0.65rem] font-mono tracking-widest text-[#FF5A1F] uppercase mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" />
          <span>11 // INITIATE CONVERSATION</span>
        </div>

        {/* Big Editorial Closing Headline */}
        <h2 className="text-display-huge font-display font-bold text-[#F1EEE7] tracking-tight leading-[0.92] mb-8">
          Let's build <br />
          something <br />
          <span className="text-[#FF5A1F]">worth remembering.</span>
        </h2>

        <p className="text-[#85827A] text-base md:text-xl font-body max-w-2xl leading-relaxed mb-14">
          Open to high-impact full-stack engineering roles, technical co-founder partnerships, and ambitious software platforms.
        </p>

        {/* Direct Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-4xl mb-24">
          
          {/* Main Direct Mail Action Card */}
          <div className="md:col-span-7 border border-[#292824] bg-[#121212] p-8 rounded-lg flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-[#85827A] mb-2 uppercase tracking-wider">
                DIRECT INBOX CHANNEL
              </div>
              <div className="text-base sm:text-lg font-mono text-[#F1EEE7] font-semibold break-all mb-6">
                {EMAIL}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-[#292824]">
              <a
                href={`mailto:${EMAIL}`}
                className="btn-signal"
              >
                <span>Send Email</span>
                <Send className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={copyEmail}
                className="btn-ghost"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#FF5A1F]" />
                    <span className="text-[#FF5A1F]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Connected Networks Card */}
          <div className="md:col-span-5 border border-[#292824] bg-[#121212] p-8 rounded-lg flex flex-col justify-between space-y-4">
            <div className="text-xs font-mono text-[#85827A] uppercase tracking-wider">
              NETWORKS &amp; REPOSITORIES
            </div>

            <div className="space-y-3">
              <a
                href="https://github.com/SivaSabariGanesan"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3.5 border border-[#292824] bg-[#090909] hover:border-[#FF5A1F] text-xs font-mono text-[#F1EEE7] rounded transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <Github className="w-4 h-4 text-[#FF5A1F]" />
                  <span>GitHub</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#85827A]" />
              </a>

              <a
                href="https://linkedin.com/in/siva-sabari-ganesan-a-b3288a28b"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3.5 border border-[#292824] bg-[#090909] hover:border-[#FF5A1F] text-xs font-mono text-[#F1EEE7] rounded transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <Linkedin className="w-4 h-4 text-[#FF5A1F]" />
                  <span>LinkedIn</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#85827A]" />
              </a>
            </div>

            <div className="text-[0.62rem] font-mono text-[#85827A]">
              LOCATION: CHENNAI, IN [UTC +5:30]
            </div>
          </div>

        </div>

        {/* Global Colophon & Back to Top */}
        <div className="border-t border-[#292824] pt-8 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#85827A]">
          <div>
            <span className="text-[#F1EEE7] font-semibold">SSG</span> · Siva Sabari Ganesan © 2026
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-[#F1EEE7] transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#FF5A1F]" />
          </button>
        </div>

      </div>
    </footer>
  );
}
