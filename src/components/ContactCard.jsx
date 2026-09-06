// src/components/ContactCard.jsx
import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function ContactCard() {
  const contacts = [
    { label: 'Email', value: 'asivasabariganesan@gmail.com', href: 'mailto:asivasabariganesan@gmail.com' },
    { label: 'GitHub', value: 'github.com/SivaSabariGanesan', href: 'https://github.com/SivaSabariGanesan' },
    { label: 'LinkedIn', value: 'linkedin.com/in/siva-sabari-ganesan', href: 'https://linkedin.com/in/siva-sabari-ganesan-a-b3288a28b' },
    { label: 'Phone', value: '+91-9360832153', href: 'tel:+919360832153' },
  ];

  return (
    <div className="pt-4 max-w-xl">
      <div className="divide-y divide-[#292C33] border-y border-[#292C33]">
        {contacts.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            className="py-4 flex items-center justify-between text-sm font-mono group hover:text-[#E8E8EA] transition-colors"
          >
            <span className="text-[#6F737D] group-hover:text-[#9B8AFB] transition-colors">
              {item.label}
            </span>
            <span className="flex items-center gap-1.5 text-[#A1A4AD] group-hover:text-[#E8E8EA] transition-colors">
              <span>{item.value}</span>
              <ArrowUpRight size={13} className="text-[#6F737D] group-hover:text-[#9B8AFB] transition-colors" />
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
