import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export const Stats = () => {
  return (
    <section className="py-12 md:py-16 bg-[#10251D] text-[#F4F1EA] border-b border-[#D9C7A5]/30 relative overflow-hidden">
      {/* Subtle blueprint grid overlay */}
      <div className="absolute inset-0 bg-blueprint-grid-dark opacity-40 pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 divide-y lg:divide-y-0 lg:divide-x divide-[#D9C7A5]/20">
          {portfolioData.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`flex flex-col justify-between ${idx !== 0 ? 'pt-6 lg:pt-0 lg:pl-8' : ''}`}
            >
              {/* Stat Category Tracker */}
              <span className="text-[10px] font-mono-code uppercase tracking-[0.25em] text-[#C46A3A] font-semibold mb-2">
                METRIC // 0{idx + 1}
              </span>

              {/* Numerical Display */}
              <div className="text-4xl sm:text-5xl md:text-6xl font-serif-title font-bold text-[#F4F1EA] tracking-tight mb-2">
                {stat.value}
              </div>

              {/* Label & Context */}
              <div>
                <h4 className="text-xs sm:text-sm font-mono-code tracking-[0.18em] uppercase font-semibold text-[#D9C7A5]">
                  {stat.label}
                </h4>
                <p className="text-[11px] text-[#D9C7A5]/60 mt-0.5 font-sans">
                  {stat.context}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
