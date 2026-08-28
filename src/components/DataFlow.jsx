import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { portfolioData } from '../data/portfolioData';
import { Database, Search, Cpu, BarChart3, Lightbulb, ArrowRight } from 'lucide-react';

export const DataFlow = () => {
  const [activeStep, setActiveStep] = useState(0);

  const icons = [Database, Search, Cpu, BarChart3, Lightbulb];

  return (
    <section className="py-24 md:py-36 border-b border-[#D9C7A5]/40 bg-[#10251D] text-[#F4F1EA] relative overflow-hidden">
      {/* Background Blueprint Grid */}
      <div className="absolute inset-0 bg-blueprint-grid-dark opacity-40 pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 relative z-10">
        <SectionHeading
          number="08"
          category="METHODOLOGY"
          title="From Data to Intelligence"
          subtitle="The systematic lifecycle transforming raw entropy into operational clarity and automated systems."
          dark={true}
        />

        {/* ======================================================== */}
        {/* Five-Stage Connected Pipeline Visual */}
        {/* ======================================================== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-12">
          {portfolioData.dataPhilosophy.map((stage, idx) => {
            const Icon = icons[idx];
            const isSelected = activeStep === idx;

            return (
              <motion.div
                key={stage.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onClick={() => setActiveStep(idx)}
                className={`p-6 rounded-sm border transition-all duration-300 cursor-pointer flex flex-col justify-between h-[230px] group ${
                  isSelected
                    ? 'bg-[#18201C] border-[#C46A3A] shadow-[0_0_20px_rgba(196,106,58,0.25)]'
                    : 'bg-white/5 border-[#D9C7A5]/20 hover:border-[#D9C7A5]/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono-code font-bold text-[#C46A3A]">
                      STEP {stage.step}
                    </span>
                    {idx < 4 && (
                      <ArrowRight className="w-3.5 h-3.5 text-[#D9C7A5]/30 group-hover:text-[#C46A3A] transition-colors hidden lg:block" />
                    )}
                  </div>

                  <div className="w-9 h-9 rounded bg-white/10 flex items-center justify-center text-[#D9C7A5] mb-3 group-hover:bg-[#C46A3A] group-hover:text-white transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>

                  <h3 className="text-lg font-serif-title font-bold text-[#F4F1EA] tracking-wide mb-2">
                    {stage.name}
                  </h3>
                </div>

                <p className="text-[11px] text-[#D9C7A5]/70 font-sans leading-relaxed">
                  {stage.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Focus Banner */}
        <div className="mt-8 p-4 bg-[#18201C] border border-[#D9C7A5]/20 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono-code text-[#D9C7A5]/80">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C46A3A] animate-ping" />
            <span>ACTIVE STAGE FOCUS:</span>
            <span className="text-[#F4F1EA] font-bold tracking-wider">
              {portfolioData.dataPhilosophy[activeStep].name} — STEP {portfolioData.dataPhilosophy[activeStep].step}
            </span>
          </div>
          <span className="text-[11px] text-[#D9C7A5]/50">
            CLICK ANY STEP TO FOCUS
          </span>
        </div>
      </div>
    </section>
  );
};

export default DataFlow;
