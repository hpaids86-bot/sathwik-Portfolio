import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { ArrowUp, Mail, MapPin } from 'lucide-react';
import { Github, Linkedin } from './Icons';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#10251D] text-[#F4F1EA] pt-16 pb-12 relative overflow-hidden border-t border-[#D9C7A5]/20">
      {/* Blueprint grid subtle overlay */}
      <div className="absolute inset-0 bg-blueprint-grid-dark opacity-30 pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 relative z-10 space-y-12">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 pb-12 border-b border-[#D9C7A5]/20">
          {/* Brand & Monogram */}
          <div className="space-y-3">
            <h3 className="text-3xl sm:text-4xl font-serif-title font-bold text-[#F4F1EA] tracking-tight">
              SATHWIK NARAYANAN<span className="text-[#C46A3A]">.</span>
            </h3>
            <p className="text-xs font-mono-code uppercase tracking-[0.25em] text-[#D9C7A5]/80">
              {portfolioData.personal.domain}
            </p>
            <div className="flex items-center gap-1.5 text-xs text-[#D9C7A5]/60 font-sans">
              <MapPin className="w-3.5 h-3.5 text-[#C46A3A]" />
              <span>{portfolioData.personal.location}</span>
            </div>
          </div>

          {/* Navigation Links & Back to Top */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="flex items-center gap-4 text-xs font-mono-code">
              <a
                href={portfolioData.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-white/5 hover:bg-[#C46A3A] text-[#F4F1EA] rounded-xs transition-colors"
                aria-label="GitHub profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={portfolioData.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-white/5 hover:bg-[#C46A3A] text-[#F4F1EA] rounded-xs transition-colors"
                aria-label="LinkedIn profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={portfolioData.social.emailMailto}
                className="p-2.5 bg-white/5 hover:bg-[#C46A3A] text-[#F4F1EA] rounded-xs transition-colors"
                aria-label="Email inquiry"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-[#C46A3A] text-[#F4F1EA] text-xs font-mono-code rounded-xs transition-colors"
            >
              <span>TOP</span>
              <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Bottom Legal & Colophon */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-code text-[#D9C7A5]/60">
          <p>© {portfolioData.personal.copyrightYear} Sathwik Narayanan. All rights reserved.</p>
          <p className="text-[11px]">
            Designed & Engineered with Editorial Rigor
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
