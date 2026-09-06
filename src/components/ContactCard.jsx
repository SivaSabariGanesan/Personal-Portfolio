// src/components/ContactCard.jsx
import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { Linkedin } from './BrandIcons';

export default function ContactCard() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Left side info text */}
      <div className="lg:col-span-7">
        <p className="text-gray text-sm sm:text-base leading-relaxed max-w-lg font-sans">
          I'm actively open to full-time engineering roles, high-impact projects, and freelance opportunities. Feel free to reach out directly via email or LinkedIn.
        </p>
      </div>

      {/* Right side contact box */}
      <div className="lg:col-span-5 flex justify-start lg:justify-end">
        <div className="border border-border/80 bg-card rounded-lg p-5 w-full max-w-sm shadow-lg">
          <div className="text-white font-bold text-sm mb-4 font-mono flex items-center justify-between">
            <span>Direct Channels</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
          </div>

          <div className="flex flex-col gap-3 text-xs sm:text-sm text-gray">
            <a
              href="mailto:asivasabariganesan@gmail.com"
              className="flex items-center gap-3 p-2 rounded hover:bg-primary/10 hover:text-white transition-colors"
            >
              <div className="p-1.5 rounded bg-primary/10 text-accent">
                <Mail size={15} />
              </div>
              <span className="truncate font-mono">asivasabariganesan@gmail.com</span>
            </a>

            <a
              href="https://linkedin.com/in/siva-sabari-ganesan-a-b3288a28b"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 p-2 rounded hover:bg-primary/10 hover:text-white transition-colors"
            >
              <div className="p-1.5 rounded bg-primary/10 text-accent">
                <Linkedin size={15} />
              </div>
              <span className="truncate font-mono">siva-sabari-ganesan</span>
            </a>

            <a
              href="tel:+919360832153"
              className="flex items-center gap-3 p-2 rounded hover:bg-primary/10 hover:text-white transition-colors"
            >
              <div className="p-1.5 rounded bg-primary/10 text-accent">
                <Phone size={15} />
              </div>
              <span className="font-mono">+91-9360832153</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
