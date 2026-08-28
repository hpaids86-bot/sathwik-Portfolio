import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { portfolioData } from '../data/portfolioData';
import { Code, Database, Brain, Sparkles, GraduationCap, MapPin } from 'lucide-react';

export const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 border-b border-[#D9C7A5]/40 bg-[#F4F1EA] relative">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <SectionHeading
          number="01"
          category="BACKGROUND"
          title="About Sathwik"
          subtitle="Engineering robust intelligence from raw telemetry, structured datasets, and mathematical foundations."
        />

        {/* Asymmetric 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mt-8">
          {/* Left Column: Large Editorial Quote & Core Focus Card */}
          <div className="lg:col-span-6 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 sm:p-10 bg-[#10251D] text-[#F4F1EA] rounded-sm border border-[#D9C7A5]/30 relative overflow-hidden shadow-xl"
            >
              {/* Background watermark */}
              <span className="absolute -bottom-10 -right-6 text-[8rem] font-serif-title font-bold text-[#D9C7A5]/5 pointer-events-none select-none">
                AI
              </span>

              <span className="text-xs font-mono-code uppercase tracking-[0.25em] text-[#C46A3A] font-semibold block mb-4">
                CORE ETHOS
              </span>

              <blockquote className="text-2xl sm:text-3xl font-serif-title font-medium leading-snug text-[#F4F1EA] mb-6">
                "{portfolioData.personal.aboutQuote}"
              </blockquote>

              <p className="text-sm sm:text-base text-[#D9C7A5]/80 font-sans leading-relaxed">
                Operating at the crossroads of academic rigor and hands-on system building, Sathwik tackles challenges
                ranging from real-time alert deduplication (AIOps) to macroeconomic AI budget optimization and
                computer vision inference.
              </p>

              {/* Badges / Micro Tags */}
              <div className="pt-6 mt-6 border-t border-[#D9C7A5]/20 flex flex-wrap gap-2 text-[11px] font-mono-code">
                <span className="px-3 py-1 bg-white/10 text-[#D9C7A5] rounded-xs border border-[#D9C7A5]/20">
                  B.Tech AI & DS
                </span>
                <span className="px-3 py-1 bg-[#C46A3A]/20 text-[#C46A3A] rounded-xs border border-[#C46A3A]/30">
                  CGPA: 7.50
                </span>
                <span className="px-3 py-1 bg-white/10 text-[#D9C7A5] rounded-xs border border-[#D9C7A5]/20">
                  Coimbatore, India
                </span>
              </div>
            </motion.div>

            {/* Academic & Professional Trajectory Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-6 bg-white/80 border border-[#D9C7A5]/60 rounded-sm space-y-4"
            >
              <h4 className="text-xs font-mono-code uppercase tracking-[0.2em] font-bold text-[#10251D] flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#C46A3A]" />
                ACADEMIC & INTERNSHIP FOOTPRINT
              </h4>
              <p className="text-xs sm:text-sm text-[#68736D] leading-relaxed">
                Currently pursuing B.Tech in Artificial Intelligence and Data Science at V.S.B College of Engineering (2023–2027),
                complemented by enterprise data analytics internship experience at Nandha Infotech and technical diagnostics at Spire Computers.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Detailed Narrative & 4 Structural Pillars */}
          <div className="lg:col-span-6 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="space-y-6"
            >
              <h3 className="text-2xl sm:text-3xl font-serif-title font-semibold text-[#10251D]">
                Data-Driven Precision, Engineered from First Principles.
              </h3>
              
              <div className="space-y-4 text-base text-[#18201C]/80 leading-relaxed font-sans">
                <p>
                  {portfolioData.personal.aboutBio}
                </p>
                <p>
                  His approach emphasizes clear methodological thinking: understanding the raw data signals,
                  applying statistical and machine learning algorithms intentionally, and delivering intuitive
                  visualizations and actionable system insights.
                </p>
              </div>
            </motion.div>

            {/* 4 Focused Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-white/70 border border-[#D9C7A5]/50 rounded-sm">
                <div className="flex items-center gap-2 text-xs font-mono-code font-bold text-[#10251D] uppercase mb-1">
                  <Brain className="w-3.5 h-3.5 text-[#C46A3A]" />
                  Machine Learning
                </div>
                <p className="text-xs text-[#68736D]">
                  Supervised & unsupervised models, clustering, regression, and decision trees.
                </p>
              </div>

              <div className="p-4 bg-white/70 border border-[#D9C7A5]/50 rounded-sm">
                <div className="flex items-center gap-2 text-xs font-mono-code font-bold text-[#10251D] uppercase mb-1">
                  <Database className="w-3.5 h-3.5 text-[#C46A3A]" />
                  Data Analytics & SQL
                </div>
                <p className="text-xs text-[#68736D]">
                  Exploratory analysis, relational queries, schema design, and pattern extraction.
                </p>
              </div>

              <div className="p-4 bg-white/70 border border-[#D9C7A5]/50 rounded-sm">
                <div className="flex items-center gap-2 text-xs font-mono-code font-bold text-[#10251D] uppercase mb-1">
                  <Code className="w-3.5 h-3.5 text-[#C46A3A]" />
                  Programming
                </div>
                <p className="text-xs text-[#68736D]">
                  Python and Java for algorithmic computations, pipelines, and backends.
                </p>
              </div>

              <div className="p-4 bg-white/70 border border-[#D9C7A5]/50 rounded-sm">
                <div className="flex items-center gap-2 text-xs font-mono-code font-bold text-[#10251D] uppercase mb-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#C46A3A]" />
                  Data Visualization
                </div>
                <p className="text-xs text-[#68736D]">
                  Power BI dashboard architecture and intuitive visual telemetry reporting.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
