import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { portfolioData } from '../data/portfolioData';
import SkillMap from './SkillMap';
import { Sparkles, Terminal, Layers } from 'lucide-react';

export const Skills = () => {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  return (
    <section id="technology" className="py-24 md:py-32 border-b border-[#D9C7A5]/40 bg-[#F4F1EA] relative">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <SectionHeading
          number="02"
          category="TECHNICAL INVENTORY"
          title="Technology & Systems"
          subtitle="A focused stack grounded in data analytics, machine learning modeling, and systems engineering."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mt-8">
          {/* Left Column: Editorial Typography-Based Skill Wall */}
          <div className="lg:col-span-7 space-y-10">
            {portfolioData.skillsByCategory.map((categoryGroup, groupIdx) => (
              <motion.div
                key={categoryGroup.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: groupIdx * 0.1 }}
                className="border-b border-[#D9C7A5]/60 pb-8 last:border-b-0"
              >
                {/* Category Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono-code uppercase tracking-[0.25em] text-[#C46A3A] font-bold">
                    0{groupIdx + 1} // {categoryGroup.category}
                  </span>
                  <span className="text-[11px] text-[#68736D] font-mono-code hidden sm:inline-block">
                    {categoryGroup.description}
                  </span>
                </div>

                {/* Typography-Based Skills List */}
                <div className="flex flex-wrap gap-x-6 gap-y-4 items-baseline">
                  {categoryGroup.items.map((skill) => (
                    <button
                      key={skill}
                      type="button"
                      onMouseEnter={() => setHoveredSkill(skill)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      className="group relative text-2xl sm:text-3xl md:text-4xl font-serif-title font-semibold text-[#10251D] hover:text-[#C46A3A] transition-colors duration-200 text-left cursor-default focus:outline-none"
                    >
                      <span>{skill}</span>

                      {/* Copper Underline Animation on Hover */}
                      <span className="block h-[2.5px] bg-[#C46A3A] w-0 group-hover:w-full transition-all duration-300 rounded-full mt-1" />
                    </button>
                  ))}
                </div>
              </motion.div>
            ))}

            {/* Note on Verified Accuracy */}
            <div className="p-4 bg-white/70 border border-[#D9C7A5]/50 rounded-sm text-xs font-mono-code text-[#68736D] flex items-center gap-3">
              <Terminal className="w-4 h-4 text-[#C46A3A] shrink-0" />
              <span>
                All technologies are backed by academic projects, internships, and verified research.
              </span>
            </div>
          </div>

          {/* Right Column: Interactive System Map Visual */}
          <div className="lg:col-span-5">
            <SkillMap />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
