// src/components/ContactCard.jsx
import React from 'react';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { Linkedin, Github } from './BrandIcons';

export default function ContactCard() {
  const contactLinks = [
    {
      label: 'Email',
      value: 'asivasabariganesan@gmail.com',
      href: 'mailto:asivasabariganesan@gmail.com',
      icon: Mail,
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/siva-sabari-ganesan',
      href: 'https://linkedin.com/in/siva-sabari-ganesan-a-b3288a28b',
      icon: Linkedin,
    },
    {
      label: 'GitHub',
      value: 'github.com/SivaSabariGanesan',
      href: 'https://github.com/SivaSabariGanesan',
      icon: Github,
    },
    {
      label: 'Discord / Phone',
      value: 'Let\'s connect! • +91-9360832153',
      href: 'tel:+919360832153',
      icon: MessageCircle,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {contactLinks.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.label}
            href={item.href}
            target={item.href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            className="border border-border bg-card rounded-xl p-4 sm:p-5 flex items-center gap-4 hover:border-gold/50 transition-all duration-200 group"
          >
            <div className="p-2.5 rounded-lg bg-[#151B27] border border-border/80 text-gold flex-shrink-0 group-hover:scale-110 transition-transform">
              <Icon size={18} />
            </div>

            <div className="flex-1 min-w-0 font-mono">
              <div className="text-white font-bold text-xs sm:text-sm mb-0.5 group-hover:text-gold transition-colors">
                {item.label}
              </div>
              <div className="text-muted text-xs truncate">
                {item.value}
              </div>
            </div>
          </a>
        );
      })}
    </div>
  );
}
