import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download, Mail, MapPin, CheckCircle2, FileText } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { portfolioData } from '../data/portfolioData';
import HeroVisual from './HeroVisual';

export const Hero = () => {
  const [resumeDownloaded, setResumeDownloaded] = useState(false);

  const handleResumeClick = (e) => {
    // Attempt download, provide friendly confirmation
    setResumeDownloaded(true);
    setTimeout(() => setResumeDownloaded(false), 4000);
  };

  const scrollToWork = (e) => {
    e.preventDefault();
    const workElem = document.querySelector('#work');
    if (workElem) {
      workElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[750px] lg:min-h-[850px] pt-32 pb-16 md:pt-40 md:pb-24 flex flex-col justify-center border-b border-[#D9C7A5]/40 overflow-hidden">
      {/* Subtle Background Blueprint Grid */}
      <div className="absolute inset-0 bg-blueprint-grid opacity-60 pointer-events-none" />

      {/* Decorative Editorial Border Accents */}
      <div className="absolute top-0 right-1/4 w-[1px] h-full bg-[#D9C7A5]/20 hidden lg:block" />
      <div className="absolute top-0 left-12 w-[1px] h-full bg-[#D9C7A5]/15 hidden xl:block" />

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 relative z-10 w-full">
        {/* Top Tagline & Discipline Label */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center gap-3 md:gap-4 mb-6 text-xs md:text-sm font-mono-code text-[#C46A3A] tracking-[0.25em] uppercase font-semibold"
        >
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C46A3A]" />
            {portfolioData.personal.domain}
          </span>
          <span className="text-[#D9C7A5]">/</span>
          <span className="text-[#68736D] tracking-[0.15em] font-normal">
            B.TECH AI & DATA SCIENCE (2023–2027)
          </span>
        </motion.div>

        {/* Asymmetric 2-Column Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Oversized Typography & Callouts */}
          <div className="lg:col-span-7 space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.2rem] font-serif-title font-bold text-[#10251D] leading-[0.95] tracking-tight"
            >
              SATHWIK
              <br />
              <span className="text-[#10251D] italic font-normal font-editorial-quote">
                NARAYANAN
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4 max-w-xl"
            >
              <p className="text-xl sm:text-2xl font-serif-title font-medium text-[#10251D] leading-snug">
                "{portfolioData.personal.tagline}"
              </p>
              <p className="text-base sm:text-lg text-[#68736D] leading-relaxed font-sans">
                {portfolioData.personal.subTagline}
              </p>
            </motion.div>

            {/* Buttons & Actions */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              {/* Explore Work */}
              <a
                href="#work"
                onClick={scrollToWork}
                className="group inline-flex items-center gap-3 px-6 py-3.5 bg-[#10251D] text-[#F4F1EA] hover:bg-[#C46A3A] text-xs font-semibold uppercase tracking-[0.18em] rounded-sm transition-all duration-200 shadow-md hover:shadow-lg"
              >
                <span>EXPLORE WORK</span>
                <ArrowDown className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-1" />
              </a>

              {/* Download Resume */}
              <a
                href={portfolioData.personal.resumePath}
                download="Sathwik_Narayanan_Resume.pdf"
                onClick={handleResumeClick}
                className="group inline-flex items-center gap-3 px-6 py-3.5 bg-transparent border border-[#10251D] text-[#10251D] hover:border-[#C46A3A] hover:text-[#C46A3A] hover:bg-[#10251D]/5 text-xs font-semibold uppercase tracking-[0.18em] rounded-sm transition-all duration-200"
              >
                <Download className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
                <span>DOWNLOAD RESUME</span>
              </a>
            </motion.div>

            {/* Resume Toast Feedback if clicked */}
            {resumeDownloaded && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="inline-flex items-center gap-2 text-xs font-mono-code text-[#10251D] bg-[#D9C7A5]/30 border border-[#D9C7A5] px-3 py-1.5 rounded"
              >
                <FileText className="w-3.5 h-3.5 text-[#C46A3A]" />
                <span>Downloading resume from /public/resume.pdf...</span>
              </motion.div>
            )}

            {/* Editorial Social & Location Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-6 border-t border-[#D9C7A5]/50 flex flex-wrap items-center justify-between gap-4 max-w-xl text-xs text-[#68736D] font-mono-code"
            >
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#C46A3A]" />
                <span>{portfolioData.personal.location}</span>
              </div>

              <div className="flex items-center gap-5">
                <a
                  href={portfolioData.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#C46A3A] transition-colors text-[#18201C]"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub ↗</span>
                </a>
                <a
                  href={portfolioData.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#C46A3A] transition-colors text-[#18201C]"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn ↗</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Abstract AI Systems Engineering Blueprint Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
