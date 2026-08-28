import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { portfolioData } from '../data/portfolioData';
import { GraduationCap, Award, Calendar, BookCheck } from 'lucide-react';

export const Education = () => {
  return (
    <section id="education" className="py-24 md:py-36 border-b border-[#D9C7A5]/40 bg-[#F4F1EA] relative">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <SectionHeading
          number="07"
          category="ACADEMIC BACKGROUND"
          title="Education"
          subtitle="Foundational engineering studies in Artificial Intelligence, Data Science, and Computer Science."
        />

        {/* ======================================================== */}
        {/* Large Connected Timeline Header: 2023 START —— 2027 EXPECTED */}
        {/* ======================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 p-8 bg-[#10251D] text-[#F4F1EA] rounded-sm border border-[#D9C7A5]/30 relative overflow-hidden shadow-xl"
        >
          <div className="absolute inset-0 bg-blueprint-grid-dark opacity-30 pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            {/* Start Node */}
            <div className="space-y-1">
              <span className="text-xs font-mono-code uppercase tracking-[0.25em] text-[#C46A3A] font-bold">
                ENROLLMENT
              </span>
              <div className="text-4xl sm:text-5xl font-serif-title font-bold text-[#F4F1EA]">
                2023
              </div>
              <p className="text-xs font-mono-code text-[#D9C7A5]/80">START / B.TECH AI & DS</p>
            </div>

            {/* Connecting Horizontal Axis (Desktop) */}
            <div className="hidden md:flex flex-1 items-center px-8">
              <div className="w-full h-[1.5px] bg-dashed border-b border-[#D9C7A5]/30 relative flex items-center justify-center">
                <div className="px-4 py-1 bg-[#18201C] border border-[#D9C7A5]/40 text-[#D9C7A5] text-[10px] font-mono-code tracking-[0.2em] uppercase rounded-full">
                  4-YEAR DEGREE PROGRAM
                </div>
              </div>
            </div>

            {/* Expected Node */}
            <div className="space-y-1 md:text-right">
              <span className="text-xs font-mono-code uppercase tracking-[0.25em] text-[#C46A3A] font-bold">
                GRADUATION
              </span>
              <div className="text-4xl sm:text-5xl font-serif-title font-bold text-[#F4F1EA]">
                2027
              </div>
              <p className="text-xs font-mono-code text-[#D9C7A5]/80">EXPECTED / V.S.B COLLEGE</p>
            </div>
          </div>
        </motion.div>

        {/* ======================================================== */}
        {/* Education Details Grid */}
        {/* ======================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {portfolioData.education.map((item, idx) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="p-8 bg-white/80 border border-[#D9C7A5]/70 rounded-sm hover:border-[#C46A3A] transition-all duration-300 shadow-sm flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono-code uppercase tracking-[0.2em] text-[#C46A3A] font-bold">
                    {item.period}
                  </span>
                  <span className="px-2.5 py-0.5 bg-[#10251D] text-[#F4F1EA] text-[10px] font-mono-code font-bold rounded-xs">
                    {item.score}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-serif-title font-bold text-[#10251D] leading-snug">
                  {item.degree}
                </h3>

                <p className="text-sm font-medium text-[#68736D] flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-[#C46A3A]" />
                  {item.institution}
                </p>

                <p className="text-xs sm:text-sm text-[#18201C]/80 font-sans leading-relaxed pt-2 border-t border-[#D9C7A5]/40">
                  {item.details}
                </p>
              </div>

              <div className="text-[11px] font-mono-code text-[#68736D] uppercase tracking-wider flex items-center justify-between">
                <span>STATUS: {item.status}</span>
                <BookCheck className="w-4 h-4 text-emerald-700" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
