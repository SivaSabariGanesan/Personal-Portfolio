// src/components/ContactCard.jsx
// Peak 3D Interactive Contact Hub with Tilt3D perspective, one-click copy feedback,
// and magnetic social channels

import React, { useState } from 'react';
import { ArrowUpRight, Copy, Check, Mail, Phone, Send } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import Tilt3D from './Tilt3D';

export default function ContactCard() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('asivasabariganesan@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <Tilt3D
      className="p-6 md:p-8 rounded-2xl glass-card border border-cool-gray shadow-xl relative overflow-hidden"
      maxTilt={8}
      scale={1.02}
      spotlightColor="rgba(49, 90, 114, 0.18)"
    >
      <div style={{ transform: 'translateZ(15px)' }}>

        {/* System Terminal Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-cool-gray">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-steel radar-beacon inline-block" />
            <span className="font-mono text-xs text-graphite font-semibold tracking-wider uppercase">
              Direct Communication Channel
            </span>
          </div>
          <span className="font-mono text-[10px] text-slate bg-surface px-2 py-0.5 rounded border border-cool-gray">
            Avg response &lt; 24h
          </span>
        </div>

        {/* Primary Action: Copy Email Banner */}
        <div className="p-4 rounded-xl bg-surface/80 border border-cool-gray mb-6 flex items-center justify-between gap-3 group">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 rounded-lg bg-steel/15 text-steel flex items-center justify-center shrink-0">
              <Mail size={16} />
            </div>
            <div className="overflow-hidden">
              <div className="font-mono text-[10px] text-slate uppercase tracking-wider">Email Address</div>
              <div className="font-sans font-medium text-sm text-graphite truncate">
                asivasabariganesan@gmail.com
              </div>
            </div>
          </div>

          <button
            onClick={copyEmail}
            className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold flex items-center gap-1.5 transition-all duration-200 shrink-0 ${
              copied
                ? 'bg-[#2E7D32] text-white shadow-sm'
                : 'bg-steel text-white hover:bg-steel/90 shadow-sm'
            }`}
            data-cursor="COPY"
          >
            {copied ? (
              <>
                <Check size={13} />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy size={13} />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Channels Grid */}
        <div className="space-y-2.5">
          {[
            {
              label: 'GitHub',
              handle: 'SivaSabariGanesan',
              href: 'https://github.com/SivaSabariGanesan',
              icon: <Github size={15} />,
            },
            {
              label: 'LinkedIn',
              handle: 'siva-sabari-ganesan',
              href: 'https://linkedin.com/in/siva-sabari-ganesan-a-b3288a28b',
              icon: <Linkedin size={15} />,
            },
            {
              label: 'Direct Phone',
              handle: '+91 93608 32153',
              href: 'tel:+919360832153',
              icon: <Phone size={15} />,
            },
          ].map((ch) => (
            <a
              key={ch.label}
              href={ch.href}
              target={ch.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className="p-3 rounded-lg glass-card border border-cool-gray/70 hover:border-steel flex items-center justify-between transition-all duration-200 group hover:-translate-y-0.5"
              data-cursor="VISIT"
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-md bg-surface text-slate group-hover:text-steel group-hover:bg-steel/10 flex items-center justify-center transition-colors">
                  {ch.icon}
                </div>
                <div>
                  <span className="font-mono text-[10px] text-slate block leading-none mb-0.5">{ch.label}</span>
                  <span className="font-sans text-xs font-semibold text-graphite group-hover:text-steel transition-colors">
                    {ch.handle}
                  </span>
                </div>
              </div>
              <ArrowUpRight size={14} className="text-slate group-hover:text-steel group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          ))}
        </div>

        {/* Footer info */}
        <div className="mt-6 pt-4 border-t border-cool-gray/70 flex items-center justify-between text-[11px] font-mono text-slate">
          <span>Timezone: IST (UTC +5:30)</span>
          <span className="text-steel font-semibold">Ready for Global Teams</span>
        </div>

      </div>
    </Tilt3D>
  );
}
