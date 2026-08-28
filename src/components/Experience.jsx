import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { portfolioData } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin, CheckCircle2, ArrowDown, Terminal, Laptop, Database, Cpu } from 'lucide-react';

export const Experience = () => {
  return (
    <section id="experience" className="py-24 md:py-36 border-b border-[#D9C7A5]/40 bg-[#F4F1EA] relative">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <SectionHeading
          number="04"
          category="CAREER TRAJECTORY"
          title="Professional Experience"
          subtitle="Applied internships bridging computational hardware diagnostics, exploratory data analytics, and machine learning."
        />

        {/* ======================================================== */}
        {/* Progression Stepper Banner: Systems -> Analytics -> AI */}
        {/* ======================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 p-6 bg-[#10251D] text-[#F4F1EA] rounded-sm border border-[#D9C7A5]/30 shadow-lg relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-blueprint-grid-dark opacity-30 pointer-events-none" />
          
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <span className="text-[10px] font-mono-code uppercase tracking-[0.25em] text-[#C46A3A] font-bold">
                PROGRESSION TIMELINE
              </span>
              <h4 className="text-xl font-serif-title font-semibold text-[#F4F1EA]">
                Systems Diagnostics to AI Systems Architecture
              </h4>
            </div>

            {/* Stepper Nodes */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono-code">
              {portfolioData.careerProgression.map((item, idx) => (
                <div key={item.year} className="flex items-center gap-3">
                  <div className="flex flex-col items-start bg-white/5 border border-[#D9C7A5]/30 px-3.5 py-2 rounded-xs">
                    <span className="text-[10px] text-[#C46A3A] font-bold">{item.year}</span>
                    <span className="font-semibold text-[#F4F1EA]">{item.milestone}</span>
                    <span className="text-[10px] text-[#D9C7A5]/60">{item.subtitle}</span>
                  </div>
                  {idx < portfolioData.careerProgression.length - 1 && (
                    <span className="text-[#D9C7A5]/40 font-bold hidden sm:inline">→</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ======================================================== */}
        {/* Vertical Editorial Timeline */}
        {/* ======================================================== */}
        <div className="space-y-12 relative before:absolute before:inset-0 before:left-4 md:before:left-1/2 before:-translate-x-1/2 before:w-[1px] before:bg-[#D9C7A5]/60">
          {portfolioData.experience.map((exp, idx) => {
            const isFirst = idx === 0;

            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className={`relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-start ${
                  isFirst ? '' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Center Node */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#10251D] border-2 border-[#D9C7A5] flex items-center justify-center text-[#C46A3A] z-10 shadow-md">
                  {isFirst ? <Database className="w-3.5 h-3.5" /> : <Laptop className="w-3.5 h-3.5" />}
                </div>

                {/* Left Card: Metadata & Role Scope */}
                <div className={`pl-12 md:pl-0 ${isFirst ? 'md:text-right md:pr-12' : 'md:order-2 md:pl-12'}`}>
                  <span className="text-xs font-mono-code uppercase tracking-[0.25em] text-[#C46A3A] font-bold block mb-1">
                    {exp.period}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif-title font-bold text-[#10251D]">
                    {exp.company}
                  </h3>
                  <p className="text-base font-serif-title italic text-[#68736D] mt-0.5">
                    {exp.role}
                  </p>
                  <div className={`flex items-center gap-1.5 text-xs text-[#68736D] font-mono-code mt-2 ${isFirst ? 'md:justify-end' : ''}`}>
                    <MapPin className="w-3.5 h-3.5 text-[#C46A3A]" />
                    <span>{exp.location}</span>
                  </div>

                  {/* Skills tags */}
                  <div className={`flex flex-wrap gap-1.5 mt-4 ${isFirst ? 'md:justify-end' : ''}`}>
                    {exp.skillsUsed.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-0.5 bg-white border border-[#D9C7A5]/60 text-[#10251D] text-[11px] font-mono-code rounded-xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Card: Bullet Details & Verified Highlights */}
                <div className={`pl-12 md:pl-0 ${isFirst ? 'md:pl-12' : 'md:order-1 md:pr-12'}`}>
                  <div className="p-6 bg-white/80 border border-[#D9C7A5]/60 rounded-sm shadow-sm hover:border-[#C46A3A] transition-colors">
                    <span className="text-[11px] font-mono-code uppercase tracking-[0.2em] text-[#10251D] font-bold block mb-3 border-b border-[#D9C7A5]/30 pb-2">
                      KEY DELIVERABLES & IMPACT
                    </span>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-[#18201C]/80 font-sans leading-relaxed">
                      {exp.highlights.map((h, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C46A3A] mt-1.5 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
