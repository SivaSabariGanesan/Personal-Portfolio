// src/components/ContactCard.jsx
import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { Linkedin } from './BrandIcons';

export default function ContactCard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
      {/* Left side info text */}
      <div className="md:col-span-7">
        <p className="text-gray text-sm md:text-base leading-relaxed max-w-lg">
          I'm interested in freelance opportunities and software engineering roles.
          However, if you have other requests or questions, don't hesitate to contact me.
        </p>
      </div>

      {/* Right side contact box */}
      <div className="md:col-span-5 flex justify-start md:justify-end">
        <div className="border border-gray bg-bg p-4 w-full max-w-xs">
          <div className="text-white font-bold text-sm mb-3">
            Message me here
          </div>

          <div className="flex flex-col gap-2 text-xs sm:text-sm text-gray">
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
  );
}
