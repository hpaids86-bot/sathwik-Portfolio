import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { portfolioData } from '../data/portfolioData';
import ProjectDenoise from './ProjectDenoise';
import ProjectIBPFM from './ProjectIBPFM';
import ProjectDataViz from './ProjectDataViz';
import { ArrowUpRight, ChevronLeft, ChevronRight, Sparkles, Layers, Award } from 'lucide-react';

export const Projects = () => {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);

  const projects = portfolioData.projects;

  const nextProject = () => {
    setActiveProjectIndex((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setActiveProjectIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <section id="work" className="py-24 md:py-36 border-b border-[#D9C7A5]/40 bg-[#F4F1EA] relative">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Section Header with Navigation Tracker */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <SectionHeading
            number="03"
            category="SELECTED WORK"
            title="Featured Projects"
            subtitle="Deep-dive engineering initiatives across AIOps telemetry, civic AI reporting, and data analytics."
          />

          {/* Quick Jump & Project Counter Controls */}
          <div className="flex items-center gap-4 border border-[#D9C7A5]/60 bg-white/70 px-4 py-2 rounded-sm self-start md:self-auto shadow-sm">
            <span className="text-xs font-mono-code font-bold text-[#10251D] tracking-widest">
              0{activeProjectIndex + 1} / 0{projects.length}
            </span>
            <div className="flex items-center gap-1 border-l border-[#D9C7A5]/60 pl-3">
              <button
                type="button"
                onClick={prevProject}
                className="p-1.5 text-[#10251D] hover:text-[#C46A3A] transition-colors focus:outline-none"
                aria-label="Previous project"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextProject}
                className="p-1.5 text-[#10251D] hover:text-[#C46A3A] transition-colors focus:outline-none"
                aria-label="Next project"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Stacked Full-Width Editorial Project Cards */}
        <div className="space-y-32">
          {/* ======================================================== */}
          {/* PROJECT 01: DENOISE */}
          {/* ======================================================== */}
          <motion.div
            id="project-01"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="pt-8 border-t border-[#D9C7A5]/60 relative"
          >
            {/* Editorial Number & Metadata Header */}
            <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-4 mb-8">
              <div className="flex items-baseline gap-6">
                <span className="text-6xl sm:text-7xl md:text-8xl font-serif-title font-bold text-[#D9C7A5]/70 leading-none select-none">
                  01
                </span>
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono-code text-[#C46A3A] uppercase tracking-[0.2em] font-bold mb-1">
                    <span className="w-2 h-2 rounded-full bg-[#C46A3A]" />
                    {projects[0].highlight}
                  </div>
                  <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif-title font-bold text-[#10251D]">
                    {projects[0].title}
                  </h3>
                  <p className="text-base sm:text-lg font-serif-title italic text-[#68736D] mt-1">
                    {projects[0].subtitle}
                  </p>
                </div>
              </div>

              {/* Verified Architecture Concepts */}
              <div className="flex flex-wrap gap-2 text-xs font-mono-code max-w-md lg:justify-end">
                {projects[0].concepts.map((concept) => (
                  <span
                    key={concept}
                    className="px-3 py-1 bg-white/80 border border-[#D9C7A5]/60 text-[#10251D] rounded-xs font-medium"
                  >
                    {concept}
                  </span>
                ))}
              </div>
            </div>

            {/* Project Narrative */}
            <p className="text-base sm:text-lg text-[#18201C]/80 leading-relaxed font-sans max-w-4xl mb-8">
              "{projects[0].description}"
            </p>

            {/* Interactive Denoise Visualizer */}
            <ProjectDenoise />
          </motion.div>

          {/* ======================================================== */}
          {/* PROJECT 02: IBPFM */}
          {/* ======================================================== */}
          <motion.div
            id="project-02"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="pt-8 border-t border-[#D9C7A5]/60 relative"
          >
            <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-4 mb-8">
              <div className="flex items-baseline gap-6">
                <span className="text-6xl sm:text-7xl md:text-8xl font-serif-title font-bold text-[#D9C7A5]/70 leading-none select-none">
                  02
                </span>
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono-code text-[#C46A3A] uppercase tracking-[0.2em] font-bold mb-1">
                    <Award className="w-3.5 h-3.5" />
                    {projects[1].highlight}
                  </div>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif-title font-bold text-[#10251D]">
                    {projects[1].title}
                  </h3>
                  <p className="text-base sm:text-lg font-serif-title italic text-[#68736D] mt-1">
                    {projects[1].subtitle}
                  </p>
                </div>
              </div>

              {/* Award context */}
              <div className="flex flex-wrap gap-2 text-xs font-mono-code max-w-md lg:justify-end">
                <span className="px-3 py-1 bg-[#10251D] text-[#F4F1EA] rounded-xs font-semibold">
                  SPARK-ATHON WINNER
                </span>
                <span className="px-3 py-1 bg-white/80 border border-[#D9C7A5]/60 text-[#10251D] rounded-xs">
                  {projects[1].awardContext}
                </span>
              </div>
            </div>

            <p className="text-base sm:text-lg text-[#18201C]/80 leading-relaxed font-sans max-w-4xl mb-8">
              "{projects[1].description}"
            </p>

            {/* Interactive IBPFM Visualizer */}
            <ProjectIBPFM />
          </motion.div>

          {/* ======================================================== */}
          {/* PROJECT 03: DATA VISUALIZATION */}
          {/* ======================================================== */}
          <motion.div
            id="project-03"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="pt-8 border-t border-[#D9C7A5]/60 relative"
          >
            <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-4 mb-8">
              <div className="flex items-baseline gap-6">
                <span className="text-6xl sm:text-7xl md:text-8xl font-serif-title font-bold text-[#D9C7A5]/70 leading-none select-none">
                  03
                </span>
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono-code text-[#C46A3A] uppercase tracking-[0.2em] font-bold mb-1">
                    <span className="w-2 h-2 rounded-full bg-[#C46A3A]" />
                    {projects[2].highlight}
                  </div>
                  <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif-title font-bold text-[#10251D]">
                    {projects[2].title}
                  </h3>
                  <p className="text-base sm:text-lg font-serif-title italic text-[#68736D] mt-1">
                    {projects[2].subtitle}
                  </p>
                </div>
              </div>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 text-xs font-mono-code max-w-md lg:justify-end">
                <span className="px-3 py-1 bg-white/80 border border-[#D9C7A5]/60 text-[#10251D] rounded-xs font-semibold">
                  Power BI
                </span>
                <span className="px-3 py-1 bg-white/80 border border-[#D9C7A5]/60 text-[#10251D] rounded-xs">
                  Exploratory Data Analysis
                </span>
                <span className="px-3 py-1 bg-white/80 border border-[#D9C7A5]/60 text-[#10251D] rounded-xs">
                  Sales Analytics
                </span>
              </div>
            </div>

            <p className="text-base sm:text-lg text-[#18201C]/80 leading-relaxed font-sans max-w-4xl mb-8">
              "{projects[2].description}"
            </p>

            {/* Interactive Data Visualization Component */}
            <ProjectDataViz />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
