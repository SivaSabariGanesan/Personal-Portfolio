// src/components/SocialCard.jsx
import React from 'react';
import { ArrowRight, Mail, Phone, Globe } from 'lucide-react';
import { Github, Linkedin, Figma } from './BrandIcons';

const iconMap = {
  Github,
  Linkedin,
  Figma,
  Mail,
  Phone,
  Globe,
};

export default function SocialCard({ platform, username, url, icon, desc }) {
  const Icon = iconMap[icon] || Globe;

  return (
    <a
      href={url}
      target={url.startsWith('http') ? '_blank' : undefined}
      rel="noreferrer"
      className="border border-border/80 bg-card rounded-lg hover:border-primary/50 transition-all duration-200 p-4 group flex items-center gap-3.5 no-underline shadow-sm hover:shadow-lg"
    >
      {/* Icon */}
      <div className="p-2.5 rounded-md bg-primary/10 border border-primary/20 text-accent flex-shrink-0 group-hover:scale-110 transition-transform">
        <Icon size={18} />
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <div className="text-white text-sm font-bold font-mono group-hover:text-accent transition-colors">{platform}</div>
        <div className="text-gray text-xs truncate">{username}</div>
        {desc && <div className="text-muted text-[11px] truncate mt-0.5">{desc}</div>}
      </div>

      {/* Arrow */}
      <ArrowRight
        size={14}
        className="text-muted group-hover:text-accent group-hover:translate-x-1 transition-all flex-shrink-0"
      />
    </a>
  );
}
