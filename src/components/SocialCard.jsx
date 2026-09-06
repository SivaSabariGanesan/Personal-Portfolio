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
      className="border border-gray bg-bg hover:border-primary transition-colors p-4 group flex items-center gap-3 no-underline"
    >
      {/* Icon */}
      <div className="p-2 border border-primary text-primary flex-shrink-0">
        <Icon size={18} />
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <div className="text-white text-sm font-bold">{platform}</div>
        <div className="text-gray text-xs truncate">{username}</div>
        {desc && <div className="text-gray/60 text-xs truncate mt-0.5">{desc}</div>}
      </div>

      {/* Arrow */}
      <ArrowRight
        size={14}
        className="text-gray group-hover:text-primary group-hover:translate-x-1 transition-transform flex-shrink-0"
      />
    </a>
  );
}
