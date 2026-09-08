// src/pages/Contacts.jsx
// Peak Architectural Editorial Contacts Page with 3D glass cards and interactive form

import React, { useState } from 'react';
import { Mail, Phone, Send, CheckCircle2, MessageSquare, Copy } from 'lucide-react';
import { Linkedin, Github } from '../components/BrandIcons';
import { PageHeader, SectionHeader } from '../components/GeometricDecorations';
import Tilt3D from '../components/Tilt3D';

export default function Contacts() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    title: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText('asivasabariganesan@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <main className="py-12 md:py-16" style={{ background: 'var(--color-bg)' }}>
      <div className="max-w-6xl mx-auto px-4 md:px-8">

        {/* Page Header */}
        <PageHeader title="contacts" subtitle="Direct channels, collaboration & opportunities" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 mb-20 items-start">

          {/* Left Column: Form */}
          <div className="lg:col-span-7">
            <p className="body-lead text-charcoal leading-relaxed mb-6 font-sans">
              I am actively open to full-time engineering roles, technical advisory, and select client work. Whether you have a complex system to build or want to chat about architecture, send a note below.
            </p>

            {/* Contact Form inside 3D Glass Panel */}
            <Tilt3D
              className="p-6 md:p-8 rounded-2xl glass-card border border-cool-gray shadow-md"
              maxTilt={4}
              scale={1.01}
            >
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-slate mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg bg-surface border border-cool-gray text-graphite placeholder-slate/50 text-sm focus:outline-none focus:border-steel transition-colors font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-slate mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="jane@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg bg-surface border border-cool-gray text-graphite placeholder-slate/50 text-sm focus:outline-none focus:border-steel transition-colors font-sans"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-slate mb-1">Subject</label>
                  <input
                    type="text"
                    required
                    placeholder="Project Inquiry / Engineering Role"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg bg-surface border border-cool-gray text-graphite placeholder-slate/50 text-sm focus:outline-none focus:border-steel transition-colors font-sans"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-slate mb-1">Message</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell me about your timeline, stack, and goals..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg bg-surface border border-cool-gray text-graphite placeholder-slate/50 text-sm focus:outline-none focus:border-steel transition-colors font-sans resize-none"
                  />
                </div>

                <div className="flex items-center gap-4 pt-2">
                  <button type="submit" className="btn-primary flex items-center gap-2">
                    <Send size={14} />
                    <span>Send Message</span>
                  </button>
                  {submitted && (
                    <span className="text-[#2E7D32] text-xs font-mono font-medium flex items-center gap-1">
                      <CheckCircle2 size={14} />
                      <span>Message transmitted! Expect reply within 24h.</span>
                    </span>
                  )}
                </div>
              </form>
            </Tilt3D>
          </div>

          {/* Right Column: Direct Channels & Fast Ping */}
          <div className="lg:col-span-5 flex flex-col gap-5">

            {/* Direct Connect Box */}
            <Tilt3D
              className="glass-card rounded-2xl p-6 border border-cool-gray shadow-md"
              maxTilt={6}
              scale={1.02}
            >
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-cool-gray">
                <span className="font-serif text-lg text-graphite font-medium">Direct Channels</span>
                <span className="w-2 h-2 rounded-full bg-steel radar-beacon inline-block" />
              </div>

              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-surface flex items-center justify-between border border-cool-gray/80">
                  <div className="flex items-center gap-2.5 overflow-hidden">
                    <Mail size={16} className="text-steel shrink-0" />
                    <span className="font-mono text-xs text-graphite truncate">
                      asivasabariganesan@gmail.com
                    </span>
                  </div>
                  <button
                    onClick={copyEmail}
                    className="text-xs font-mono text-steel hover:underline ml-2 shrink-0 font-medium"
                  >
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>

                <a
                  href="https://linkedin.com/in/siva-sabari-ganesan-a-b3288a28b"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-lg bg-surface flex items-center justify-between border border-cool-gray/80 hover:border-steel transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <Linkedin size={16} className="text-steel" />
                    <span className="font-mono text-xs text-graphite group-hover:text-steel transition-colors">
                      siva-sabari-ganesan
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-slate">Connect &rarr;</span>
                </a>

                <a
                  href="https://github.com/SivaSabariGanesan"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-lg bg-surface flex items-center justify-between border border-cool-gray/80 hover:border-steel transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <Github size={16} className="text-steel" />
                    <span className="font-mono text-xs text-graphite group-hover:text-steel transition-colors">
                      SivaSabariGanesan
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-slate">Repos &rarr;</span>
                </a>

                <a
                  href="tel:+919360832153"
                  className="p-3 rounded-lg bg-surface flex items-center justify-between border border-cool-gray/80 hover:border-steel transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <Phone size={16} className="text-steel" />
                    <span className="font-mono text-xs text-graphite">
                      +91 93608 32153
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-slate">Call &rarr;</span>
                </a>
              </div>
            </Tilt3D>

            {/* Quick Status Pill */}
            <div className="p-4 rounded-xl glass-card border border-cool-gray text-xs font-mono text-slate flex flex-col gap-1">
              <div className="text-graphite font-semibold">Location & Availability</div>
              <div>Base: Chennai, Tamil Nadu, India (UTC +5:30)</div>
              <div className="text-steel font-medium">Relocation / Remote: Open to global opportunities</div>
            </div>

          </div>

        </div>

      </div>
    </main>
  );
}
