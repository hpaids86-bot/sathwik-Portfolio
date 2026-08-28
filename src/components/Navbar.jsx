import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Mail } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { portfolioData } from '../data/portfolioData';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'WORK', href: '#work' },
    { name: 'ABOUT', href: '#about' },
    { name: 'TECHNOLOGY', href: '#technology' },
    { name: 'EXPERIENCE', href: '#experience' },
    { name: 'RECOGNITION', href: '#recognition' },
    { name: 'EDUCATION', href: '#education' },
    { name: 'CONTACT', href: '#contact' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F4F1EA]/90 backdrop-blur-md border-b border-[#D9C7A5]/60 shadow-[0_4px_24px_rgba(16,37,29,0.03)] py-3.5'
            : 'bg-transparent border-b border-[#D9C7A5]/30 py-5'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex items-center justify-between">
          {/* Logo / Monogram */}
          <a
            href="#"
            className="group flex items-center gap-2.5 text-[#10251D] focus:outline-none"
            aria-label="Sathwik Narayanan Portfolio Home"
          >
            <span className="font-serif-title text-xl md:text-2xl font-bold tracking-tight text-[#10251D] group-hover:text-[#C46A3A] transition-colors">
              SATHWIK<span className="text-[#C46A3A]">.</span>
            </span>
            <span className="hidden sm:inline-block text-[10px] uppercase font-mono-code tracking-[0.2em] text-[#68736D] border-l border-[#D9C7A5] pl-2.5">
              AI / SYSTEMS
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold tracking-[0.18em] text-[#18201C]">
            {navLinks.slice(0, 6).map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative py-1 text-[#18201C]/85 hover:text-[#C46A3A] transition-colors duration-200 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#C46A3A] hover:after:w-full after:transition-all after:duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action CTA */}
          <div className="hidden sm:flex items-center gap-4">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="group inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-[0.15em] uppercase text-[#F4F1EA] bg-[#10251D] hover:bg-[#C46A3A] border border-[#10251D] hover:border-[#C46A3A] rounded-sm transition-all duration-200 shadow-sm"
            >
              <span>LET'S TALK</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#10251D] hover:text-[#C46A3A] focus:outline-none"
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-[#10251D] text-[#F4F1EA] flex flex-col justify-between p-8 pt-24 lg:hidden"
          >
            {/* Close Button top-right */}
            <div className="absolute top-6 right-6">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-[#D9C7A5] hover:text-[#C46A3A]"
                aria-label="Close menu"
              >
                <X className="w-7 h-7" />
              </button>
            </div>

            {/* Menu Links */}
            <div className="flex flex-col gap-6 my-auto">
              <span className="text-xs font-mono-code text-[#D9C7A5]/60 tracking-[0.25em] uppercase">
                INDEX / NAVIGATION
              </span>
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="group flex items-center justify-between text-2xl sm:text-3xl font-serif-title tracking-wide text-[#F4F1EA] hover:text-[#C46A3A] transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-xs font-mono-code text-[#C46A3A]">0{idx + 1}</span>
                    {link.name}
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-[#D9C7A5] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </motion.a>
              ))}
            </div>

            {/* Mobile Footer Area */}
            <div className="pt-6 border-t border-[#D9C7A5]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#D9C7A5]/70 font-mono-code">SATHWIK NARAYANAN</p>
                <p className="text-xs text-[#D9C7A5]/50">Coimbatore, Tamil Nadu</p>
              </div>

              <div className="flex items-center gap-4">
                <a
                  href={portfolioData.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-[#D9C7A5] hover:text-[#C46A3A] transition-colors"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={portfolioData.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-[#D9C7A5] hover:text-[#C46A3A] transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={portfolioData.social.emailMailto}
                  className="p-2 text-[#D9C7A5] hover:text-[#C46A3A] transition-colors"
                  aria-label="Send Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
