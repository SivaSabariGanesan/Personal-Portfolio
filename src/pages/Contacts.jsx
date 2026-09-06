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
    <main className="py-10 md:py-14">
      <div className="max-w-6xl mx-auto px-4 md:px-8">

        {/* Page Header: /contacts */}
        <PageHeader title="contacts" subtitle="Who am I? / Get in touch" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 mb-20 items-start">
          
          {/* Left Column: Freelance message + Form matching Figma Input components */}
          <div className="lg:col-span-7">
            <p className="text-gray text-sm md:text-base leading-relaxed mb-8">
              I'm interested in freelance opportunities, full-time engineering roles,
              and collaborative projects. However, if you have other requests or questions,
              don't hesitate to contact me.
            </p>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="input-elias"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    required
                    placeholder="Email"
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
                  placeholder="Title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="input-elias"
                />
              </div>

              <div>
                <textarea
                  required
                  rows={5}
                  placeholder="Message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="input-elias resize-none"
                />
              </div>

              <div className="flex items-center gap-4">
                <button type="submit" className="btn-primary">
                  Send
                </button>
                {submitted && (
                  <span className="text-primary text-xs font-mono">
                    ✓ Message received! I'll reply soon.
                  </span>
                )}
              </div>
            </form>
          </div>

          {/* Right Column: Support me here & Message me here boxes */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:items-end">
            
            {/* Support me here box */}
            <div className="border border-gray bg-bg p-4 w-full max-w-sm">
              <div className="text-white font-bold text-sm mb-3">
                Support me here
              </div>
              <p className="text-gray text-xs sm:text-sm leading-relaxed mb-2">
                UPI / GPay: <span className="text-white font-mono">9360832153@okaxis</span>
              </p>
              <p className="text-gray text-xs">
                Open source enthusiast & developer
              </p>
            </div>

            {/* Message me here box */}
            <div className="border border-gray bg-bg p-4 w-full max-w-sm">
              <div className="text-white font-bold text-sm mb-3">
                Message me here
              </div>

              <div className="flex flex-col gap-2.5 text-xs sm:text-sm text-gray">
                <a
                  href="mailto:asivasabariganesan@gmail.com"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail size={16} className="text-primary flex-shrink-0" />
                  <span className="truncate">asivasabariganesan@gmail.com</span>
                </a>

                <a
                  href="https://linkedin.com/in/siva-sabari-ganesan-a-b3288a28b"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Linkedin size={16} className="text-primary flex-shrink-0" />
                  <span className="truncate">siva-sabari-ganesan</span>
                </a>

                <a
                  href="tel:+919360832153"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone size={16} className="text-primary flex-shrink-0" />
                  <span>+91-9360832153</span>
                </a>
              </div>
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
