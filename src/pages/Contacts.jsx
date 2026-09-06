// src/pages/Contacts.jsx
import React, { useState } from 'react';
import { Mail, Phone } from 'lucide-react';
import { Linkedin } from '../components/BrandIcons';
import { PageHeader, SectionHeader } from '../components/GeometricDecorations';
import { allMedia } from '../data/social';
import SocialCard from '../components/SocialCard';

export default function Contacts() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    title: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate send
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <main className="py-8 md:py-12">
      <div className="max-w-6xl mx-auto px-4 md:px-8">

        {/* Page Header: /contacts */}
        <PageHeader title="contacts" subtitle="Direct channels, collaboration & opportunities" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16 items-start">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-7">
            <p className="text-gray text-sm md:text-base leading-relaxed mb-6 font-sans">
              I'm actively interested in full-time engineering roles, high-impact projects, and freelance opportunities. Whether you want to discuss system architecture, hire me, or just connect, send a note below!
            </p>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 bg-card border border-border/80 rounded-lg p-6 shadow-xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="input-elias"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="input-elias"
                  />
                </div>
              </div>

              <div>
                <input
                  type="text"
                  required
                  placeholder="Subject / Project Title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="input-elias"
                />
              </div>

              <div>
                <textarea
                  required
                  rows={4}
                  placeholder="How can I help you?"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="input-elias resize-none"
                />
              </div>

              <div className="flex items-center gap-4 pt-1">
                <button type="submit" className="btn-primary">
                  Send Message
                </button>
                {submitted && (
                  <span className="text-emerald-400 text-xs font-mono flex items-center gap-1">
                    ✓ Message received! I'll reply soon.
                  </span>
                )}
              </div>
            </form>
          </div>

          {/* Right Column: Support & Message boxes */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            
            {/* Message me here box */}
            <div className="border border-border/80 bg-card rounded-lg p-5 shadow-lg">
              <div className="text-white font-bold text-sm mb-3 font-mono flex items-center justify-between">
                <span>Reach Out Directly</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>

              <div className="flex flex-col gap-2.5 text-xs sm:text-sm text-gray">
                <a
                  href="mailto:asivasabariganesan@gmail.com"
                  className="flex items-center gap-2.5 p-2 rounded hover:bg-primary/10 hover:text-white transition-colors"
                >
                  <Mail size={16} className="text-accent flex-shrink-0" />
                  <span className="truncate font-mono">asivasabariganesan@gmail.com</span>
                </a>

                <a
                  href="https://linkedin.com/in/siva-sabari-ganesan-a-b3288a28b"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 p-2 rounded hover:bg-primary/10 hover:text-white transition-colors"
                >
                  <Linkedin size={16} className="text-accent flex-shrink-0" />
                  <span className="truncate font-mono">siva-sabari-ganesan</span>
                </a>

                <a
                  href="tel:+919360832153"
                  className="flex items-center gap-2.5 p-2 rounded hover:bg-primary/10 hover:text-white transition-colors"
                >
                  <Phone size={16} className="text-accent flex-shrink-0" />
                  <span className="font-mono">+91-9360832153</span>
                </a>
              </div>
            </div>

            {/* Support me here box */}
            <div className="border border-border/80 bg-card rounded-lg p-5 shadow-lg">
              <div className="text-white font-bold text-sm mb-2 font-mono">
                Support Open Source
              </div>
              <p className="text-gray text-xs sm:text-sm leading-relaxed mb-2 font-sans">
                UPI / GPay: <span className="text-white font-mono bg-bg px-2 py-0.5 rounded border border-border/60">9360832153@okaxis</span>
              </p>
              <p className="text-muted text-xs font-sans">
                Open source enthusiast & full-stack developer based in Chennai, India.
              </p>
            </div>

          </div>

        </div>

        {/* #all-media */}
        <section>
          <SectionHeader title="all-media" className="mb-8" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {allMedia.map((item) => (
              <SocialCard key={item.id} {...item} />
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
