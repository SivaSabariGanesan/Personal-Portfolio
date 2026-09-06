import { Mail, Phone, ArrowRight } from 'lucide-react';
import { Github, Linkedin } from '../components/BrandIcons';
import SocialCard from '../components/SocialCard';
import { allMedia } from '../data/social';

export default function Contacts() {
  return (
    <main className="py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 md:px-8">

        {/* Page Header */}
        <div className="mb-12">
          <h1 className="text-accent font-bold text-2xl md:text-3xl mb-3">#contacts</h1>
          <p className="text-muted text-sm max-w-xl">
            Feel free to reach out — I'm always open to new opportunities,
            ideas, or just a friendly chat!
          </p>
        </div>

        {/* Main Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
          {/* Card 1 — Phone */}
          <div className="card-base rounded-xl group hover:border-accent/40 transition-all">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-lg border border-border bg-card-dark text-muted">
                <Phone size={16} />
              </div>
              <div>
                <div className="text-text font-semibold text-sm">Call me here</div>
                <div className="text-muted/60 text-xs">Direct line</div>
              </div>
            </div>
            <a
              href="tel:+919360832153"
              className="block text-text text-base font-bold hover:text-accent transition-colors mb-1"
            >
              +91-9360832153
            </a>
            <p className="text-muted text-xs">India (IST, UTC+5:30)</p>
          </div>

          {/* Card 2 — Message */}
          <div className="card-base rounded-xl group hover:border-accent/40 transition-all">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-lg border border-accent/40 bg-accent/10 text-accent">
                <Mail size={16} />
              </div>
              <div>
                <div className="text-text font-semibold text-sm">Message me here</div>
                <div className="text-muted/60 text-xs">Preferred contact</div>
              </div>
            </div>
            <a
              href="mailto:asivasabariganesan@gmail.com"
              className="block text-accent text-sm font-bold hover:underline mb-1 break-all"
            >
              asivasabariganesan@gmail.com
            </a>
            <a
              href="https://linkedin.com/in/siva-sabari-ganesan-a-b3288a28b"
              target="_blank"
              rel="noreferrer"
              className="text-muted text-xs hover:text-accent transition-colors flex items-center gap-1 mt-2"
            >
              <Linkedin size={11} />
              LinkedIn: siva-sabari-ganesan-a
            </a>
          </div>
        </div>

        {/* Quick CTA */}
        <div className="card-base rounded-2xl border-accent/20 mb-16 text-center py-10 px-4 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(circle, #A786EA 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
          <h2 className="text-text font-bold text-xl md:text-2xl mb-2 relative">
            Let's build something <span className="text-accent">amazing</span> together.
          </h2>
          <p className="text-muted text-sm mb-6 relative">
            Available for freelance, internships, and full-time roles.
          </p>
          <div className="flex flex-wrap justify-center gap-3 relative">
            <a href="mailto:asivasabariganesan@gmail.com" className="btn-outline group">
              <Mail size={14} />
              Send an email
              <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="https://github.com/SivaSabariGanesan"
              target="_blank"
              rel="noreferrer"
              className="btn-ghost group"
            >
              <Github size={14} />
              View GitHub
            </a>
          </div>
        </div>

        {/* All Media */}
        <div>
          <h2 className="text-text font-bold text-base mb-6 flex items-center gap-2">
            <span className="text-accent">#</span>all-media
            <span className="text-muted/40 text-xs font-normal ml-2">// Find me online</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {allMedia.map((item) => (
              <SocialCard key={item.id} {...item} />
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}
