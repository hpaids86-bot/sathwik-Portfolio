import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Database, Network, ShieldCheck, Activity, Terminal } from 'lucide-react';

export const HeroVisual = () => {
  return (
    <div className="relative w-full h-[450px] sm:h-[500px] lg:h-[540px] rounded-lg overflow-hidden bg-[#10251D] border border-[#D9C7A5]/30 shadow-2xl p-6 flex flex-col justify-between select-none">
      {/* Background Blueprint Grid */}
      <div className="absolute inset-0 bg-blueprint-grid-dark opacity-70 pointer-events-none" />

      {/* Top Telemetry Header Bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#D9C7A5]/20 pb-3 text-[11px] font-mono-code text-[#D9C7A5]/80">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-[#C46A3A] animate-ping" />
          <span className="tracking-[0.2em] uppercase font-semibold text-[#F4F1EA]">SYS.AI // TOPOLOGY</span>
        </div>
        <div className="flex items-center gap-4 text-[#D9C7A5]/60">
          <span className="hidden sm:inline">STATE: ACTIVE</span>
          <span>LATENCY: 0.12ms</span>
          <span className="text-[#C46A3A]">V.2.7</span>
        </div>
      </div>

      {/* Center Abstract Engineering Blueprint Visual */}
      <div className="relative flex-1 flex items-center justify-center my-4">
        {/* Outer Rotating Dashed Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
          className="absolute w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full border border-dashed border-[#D9C7A5]/25"
        />

        {/* Counter Rotating Ring with Orbiting Nodes */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute w-48 h-48 sm:w-60 sm:h-60 md:w-72 md:h-72 rounded-full border border-[#D9C7A5]/20"
        >
          {/* Orbital Satellite Node 1 */}
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#10251D] border border-[#C46A3A] flex items-center justify-center shadow-[0_0_12px_#C46A3A]">
            <div className="w-1.5 h-1.5 rounded-full bg-[#C46A3A]" />
          </div>
          {/* Orbital Satellite Node 2 */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#10251D] border border-[#D9C7A5] flex items-center justify-center">
            <div className="w-1 h-1 rounded-full bg-[#D9C7A5]" />
          </div>
        </motion.div>

        {/* Precision Crosshair Coordinate Axes */}
        <div className="absolute w-full h-[1px] bg-[#D9C7A5]/15" />
        <div className="absolute h-full w-[1px] bg-[#D9C7A5]/15" />
        
        {/* Subtle Diagonal Ray Lines */}
        <div className="absolute w-64 h-[1px] bg-[#D9C7A5]/10 rotate-45" />
        <div className="absolute w-64 h-[1px] bg-[#D9C7A5]/10 -rotate-45" />

        {/* Central Hexagon / Circle Core */}
        <div className="relative z-20 w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[#10251D] border-2 border-[#D9C7A5]/50 flex flex-col items-center justify-center p-4 shadow-[0_0_35px_rgba(0,0,0,0.6)] backdrop-blur-md">
          {/* Subtle inner pulse glow */}
          <div className="absolute inset-2 rounded-full border border-[#C46A3A]/40 animate-pulse-subtle" />
          
          <div className="text-center z-10">
            <span className="block text-[10px] font-mono-code text-[#C46A3A] tracking-[0.25em] mb-1 font-semibold">
              ENGINEERING
            </span>
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-sm font-serif-title font-bold text-[#F4F1EA] tracking-wider">AI</span>
              <span className="text-xs font-mono-code text-[#D9C7A5]/80">×</span>
              <span className="text-sm font-serif-title font-bold text-[#F4F1EA] tracking-wider">DATA</span>
              <span className="text-xs font-mono-code text-[#D9C7A5]/80">×</span>
              <span className="text-sm font-serif-title font-bold text-[#F4F1EA] tracking-wider">SYSTEMS</span>
            </div>
          </div>
        </div>

        {/* Floating Semantic Data Cards */}
        {/* Top Left: Ingestion Engine */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="absolute top-4 left-4 sm:left-6 z-20 bg-[#18201C]/90 border border-[#D9C7A5]/25 rounded px-3 py-2 text-[10px] font-mono-code backdrop-blur-sm shadow-md"
        >
          <div className="flex items-center gap-1.5 text-[#D9C7A5]">
            <Database className="w-3 h-3 text-[#C46A3A]" />
            <span className="font-semibold tracking-wider">DATA PIPELINES</span>
          </div>
          <p className="text-[#D9C7A5]/60 text-[9px] mt-0.5">Pandas • MySQL • ETL</p>
        </motion.div>

        {/* Top Right: Vector / ML Model */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="absolute top-4 right-4 sm:right-6 z-20 bg-[#18201C]/90 border border-[#D9C7A5]/25 rounded px-3 py-2 text-[10px] font-mono-code backdrop-blur-sm shadow-md text-right"
        >
          <div className="flex items-center justify-end gap-1.5 text-[#D9C7A5]">
            <span className="font-semibold tracking-wider">ML ARCHITECTURE</span>
            <Cpu className="w-3 h-3 text-[#C46A3A]" />
          </div>
          <p className="text-[#D9C7A5]/60 text-[9px] mt-0.5">Scikit-learn • Clustering • NLP</p>
        </motion.div>

        {/* Bottom Left: Analytics & BI */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="absolute bottom-4 left-4 sm:left-6 z-20 bg-[#18201C]/90 border border-[#D9C7A5]/25 rounded px-3 py-2 text-[10px] font-mono-code backdrop-blur-sm shadow-md"
        >
          <div className="flex items-center gap-1.5 text-[#D9C7A5]">
            <Activity className="w-3 h-3 text-[#C46A3A]" />
            <span className="font-semibold tracking-wider">INTELLIGENCE</span>
          </div>
          <p className="text-[#D9C7A5]/60 text-[9px] mt-0.5">Power BI • EDA • Insights</p>
        </motion.div>

        {/* Bottom Right: AIOps / System */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="absolute bottom-4 right-4 sm:right-6 z-20 bg-[#18201C]/90 border border-[#D9C7A5]/25 rounded px-3 py-2 text-[10px] font-mono-code backdrop-blur-sm shadow-md text-right"
        >
          <div className="flex items-center justify-end gap-1.5 text-[#D9C7A5]">
            <span className="font-semibold tracking-wider">AIOPS & ALERTS</span>
            <Network className="w-3 h-3 text-[#C46A3A]" />
          </div>
          <p className="text-[#D9C7A5]/60 text-[9px] mt-0.5">Cosine Sim • Root Cause Triage</p>
        </motion.div>
      </div>

      {/* Bottom Status Bar */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#D9C7A5]/20 pt-3 text-[10px] font-mono-code text-[#D9C7A5]/70">
        <div className="flex items-center gap-3">
          <Terminal className="w-3 h-3 text-[#C46A3A]" />
          <span>SCHEMATIC: SATHWIK_CORE_AI</span>
        </div>
        <div>
          <span className="text-[#C46A3A]">●</span> 100% OPERATIONAL
        </div>
      </div>
    </div>
  );
};

export default HeroVisual;
