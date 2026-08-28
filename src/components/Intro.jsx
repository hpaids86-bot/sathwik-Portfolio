import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { LineChart, Cpu, BarChart3 } from 'lucide-react';

export const Intro = () => {
  const pillars = [
    {
      title: 'DATA ANALYTICS',
      icon: LineChart,
      desc: 'Exploratory data analysis, statistical regression, trend synthesis, and predictive modeling.',
    },
    {
      title: 'MACHINE LEARNING',
      icon: Cpu,
      desc: 'Feature engineering, decision trees, clustering algorithms, and vector semantic similarity.',
    },
    {
      title: 'DATA VISUALIZATION',
      icon: BarChart3,
      desc: 'Interactive Power BI dashboards, KPI tracking, and translating raw data into business intelligence.',
    },
  ];

  return (
    <section className="py-20 md:py-28 border-b border-[#D9C7A5]/40 bg-[#F4F1EA] relative overflow-hidden">
      {/* Background Accent Lines */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Vertical Label & Micro-Indicator */}
          <div className="lg:col-span-3 flex flex-col justify-between self-stretch border-l border-[#D9C7A5]/60 pl-6 space-y-6">
            <div>
              <span className="text-xs font-mono-code text-[#C46A3A] tracking-[0.25em] uppercase font-semibold block mb-2">
                PHILOSOPHY / 01
              </span>
              <p className="text-xs text-[#68736D] font-mono-code uppercase tracking-wider">
                CORE TECHNICAL POSTURE
              </p>
            </div>
            <div className="hidden lg:block text-xs font-mono-code text-[#68736D]/70">
              DISCIPLINE:
              <br />
              <span className="text-[#10251D] font-medium">B.TECH AI & DATA SCIENCE</span>
            </div>
          </div>

          {/* Right Core Editorial Statement & Pillar Cards */}
          <div className="lg:col-span-9 space-y-10">
            {/* Oversized Editorial Quote */}
            <motion.blockquote
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-serif-title font-semibold text-[#10251D] leading-[1.15] tracking-tight"
            >
              “Turning data into systems,
              <br />
              <span className="text-[#C46A3A] italic font-editorial-quote font-normal">
                systems into insight.”
              </span>
            </motion.blockquote>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-base sm:text-lg text-[#68736D] leading-relaxed max-w-3xl font-sans"
            >
              Specializing in the nexus between rigorous data exploration and automated artificial intelligence.
              With hands-on background in enterprise data analysis, machine learning algorithm implementations,
              and interactive visualization frameworks, every project is engineered for tangible clarity.
            </motion.p>

            {/* Three Core Competency Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              {pillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                    className="p-6 bg-white/70 border border-[#D9C7A5]/60 rounded-sm shadow-sm hover:border-[#C46A3A] hover:bg-white transition-all duration-200 group"
                  >
                    <div className="w-10 h-10 rounded bg-[#10251D] text-[#D9C7A5] flex items-center justify-center mb-4 group-hover:bg-[#C46A3A] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-mono-code font-bold text-[#10251D] tracking-[0.15em] mb-2 uppercase">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#68736D] leading-relaxed font-sans">
                      {pillar.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Intro;
