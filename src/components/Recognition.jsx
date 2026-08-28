import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { portfolioData } from '../data/portfolioData';
import { Award, FileCode2, Sparkles, BookOpen, ShieldAlert, CheckCircle2 } from 'lucide-react';

export const Recognition = () => {
  const [patent, ieee, hackathon] = portfolioData.recognition;

  return (
    <section id="recognition" className="py-24 md:py-36 border-b border-[#D9C7A5]/40 bg-[#F4F1EA] relative">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <SectionHeading
          number="05"
          category="ACADEMIC & INDUSTRY HONORS"
          title="Recognition & Research"
          subtitle="Intellectual property, peer-reviewed presentation, and technical competitive achievements."
        />

        <div className="space-y-8 mt-12">
          {/* ======================================================== */}
          {/* DOMINANT CARD: PATENT */}
          {/* ======================================================== */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 sm:p-12 bg-[#10251D] text-[#F4F1EA] rounded-sm border-2 border-[#D9C7A5]/40 relative overflow-hidden shadow-2xl group hover:border-[#C46A3A] transition-all duration-300"
          >
            {/* Background Blueprint Grid */}
            <div className="absolute inset-0 bg-blueprint-grid-dark opacity-40 pointer-events-none" />

            {/* Oversized background watermark */}
            <span className="absolute -bottom-8 -right-4 text-[7rem] sm:text-[10rem] font-serif-title font-bold text-[#D9C7A5]/5 pointer-events-none select-none">
              PATENT
            </span>

            <div className="relative z-10 space-y-6">
              {/* Header Badge */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 px-3.5 py-1 bg-[#C46A3A] text-white rounded-xs text-xs font-mono-code font-bold tracking-[0.2em] uppercase shadow-sm">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{patent.type}</span>
                </div>
                <span className="text-xs font-mono-code text-[#D9C7A5]/80 tracking-[0.15em] uppercase">
                  {patent.badge}
                </span>
              </div>

              {/* Patent Title */}
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif-title font-bold text-[#F4F1EA] max-w-4xl leading-tight">
                {patent.title}
              </h3>

              {/* Verified Summary */}
              <p className="text-sm sm:text-base text-[#D9C7A5]/85 font-sans max-w-3xl leading-relaxed">
                {patent.summary}
              </p>

              {/* Tags */}
              <div className="pt-4 border-t border-[#D9C7A5]/20 flex flex-wrap gap-2">
                {patent.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-white/10 text-[#D9C7A5] text-xs font-mono-code rounded-xs border border-[#D9C7A5]/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ======================================================== */}
          {/* TWO-COLUMN SECONDARY HONORS: IEEE PAPER & HACKATHON */}
          {/* ======================================================== */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* IEEE Paper Presentation */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="p-8 bg-white/80 border border-[#D9C7A5]/70 rounded-sm hover:border-[#C46A3A] transition-all duration-300 shadow-sm flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono-code text-[#C46A3A] tracking-[0.2em] font-bold uppercase">
                    {ieee.badge}
                  </span>
                  <BookOpen className="w-4 h-4 text-[#10251D]" />
                </div>

                <h4 className="text-xl sm:text-2xl font-serif-title font-bold text-[#10251D] leading-snug">
                  {ieee.title}
                </h4>

                <p className="text-xs font-mono-code text-[#68736D] uppercase tracking-wider font-semibold">
                  {ieee.subtitle}
                </p>

                <p className="text-xs sm:text-sm text-[#18201C]/80 font-sans leading-relaxed">
                  {ieee.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#D9C7A5]/40 flex flex-wrap gap-1.5">
                {ieee.tags.map((t) => (
                  <span key={t} className="px-2.5 py-0.5 bg-[#F4F1EA] text-[#10251D] text-[11px] font-mono-code rounded-xs border border-[#D9C7A5]/50">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Smart India Hackathon (SIH 2025) */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="p-8 bg-white/80 border border-[#D9C7A5]/70 rounded-sm hover:border-[#C46A3A] transition-all duration-300 shadow-sm flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono-code text-[#C46A3A] tracking-[0.2em] font-bold uppercase">
                    {hackathon.badge}
                  </span>
                  <Award className="w-4 h-4 text-[#10251D]" />
                </div>

                <h4 className="text-xl sm:text-2xl font-serif-title font-bold text-[#10251D] leading-snug">
                  {hackathon.title}
                </h4>

                <p className="text-xs font-mono-code text-[#68736D] uppercase tracking-wider font-semibold">
                  {hackathon.subtitle}
                </p>

                <p className="text-xs sm:text-sm text-[#18201C]/80 font-sans leading-relaxed">
                  {hackathon.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#D9C7A5]/40 flex flex-wrap gap-1.5">
                {hackathon.tags.map((t) => (
                  <span key={t} className="px-2.5 py-0.5 bg-[#F4F1EA] text-[#10251D] text-[11px] font-mono-code rounded-xs border border-[#D9C7A5]/50">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Recognition;
