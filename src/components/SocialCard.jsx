import { ArrowRight, Mail, Phone, Globe } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';

const iconMap = {
  Github,
  Linkedin,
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
      className="card-base card-hover group flex items-center gap-4 rounded-xl no-underline"
    >
      {/* Icon */}
      <div className="p-3 rounded-lg border border-border bg-card-dark text-muted group-hover:border-accent/50 group-hover:text-accent transition-all flex-shrink-0">
        <Icon size={18} />
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <div className="text-text text-sm font-semibold">{platform}</div>
        <div className="text-muted text-xs mt-0.5 truncate">{username}</div>
        {desc && <div className="text-muted/60 text-xs mt-0.5">{desc}</div>}
      </div>

      {/* Arrow */}
      <ArrowRight
        size={14}
        className="text-muted/40 group-hover:text-accent group-hover:translate-x-1 transition-all flex-shrink-0"
      />
    </a>
  );
}
