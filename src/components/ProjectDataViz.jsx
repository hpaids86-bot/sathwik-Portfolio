import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Filter, PieChart, Layers, Eye } from 'lucide-react';

export const ProjectDataViz = () => {
  const [selectedDimension, setSelectedDimension] = useState('funnel');

  return (
    <div className="bg-[#10251D] text-[#F4F1EA] rounded-sm border border-[#D9C7A5]/30 p-6 md:p-8 relative overflow-hidden shadow-2xl">
      {/* Background grid */}
      <div className="absolute inset-0 bg-blueprint-grid-dark opacity-50 pointer-events-none" />

      {/* Header Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#D9C7A5]/20 pb-4 mb-6">
        <div className="flex items-center gap-2.5">
          <BarChart3 className="w-4 h-4 text-[#C46A3A]" />
          <span className="text-xs font-mono-code tracking-[0.2em] uppercase font-bold text-[#F4F1EA]">
            POWER BI // MARKETING & SALES TELEMETRY
          </span>
        </div>

        {/* View Switcher */}
        <div className="flex items-center gap-2 text-xs font-mono-code">
          <button
            type="button"
            onClick={() => setSelectedDimension('funnel')}
            className={`px-3 py-1 rounded-xs transition-colors ${
              selectedDimension === 'funnel'
                ? 'bg-[#C46A3A] text-white font-semibold'
                : 'bg-white/10 text-[#D9C7A5] hover:bg-white/15'
            }`}
          >
            FUNNEL ATTRIBUTION
          </button>
          <button
            type="button"
            onClick={() => setSelectedDimension('trends')}
            className={`px-3 py-1 rounded-xs transition-colors ${
              selectedDimension === 'trends'
                ? 'bg-[#C46A3A] text-white font-semibold'
                : 'bg-white/10 text-[#D9C7A5] hover:bg-white/15'
            }`}
          >
            SALES VELOCITY
          </button>
        </div>
      </div>

      {/* Dashboard View */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Abstract Charting Architecture */}
        <div className="lg:col-span-8 bg-[#18201C] border border-[#D9C7A5]/25 rounded-sm p-5 space-y-6">
          <div className="flex items-center justify-between text-xs font-mono-code text-[#D9C7A5]">
            <span className="uppercase tracking-wider font-semibold">
              {selectedDimension === 'funnel' ? 'MULTI-STAGE CONVERSION DYNAMICS' : 'TEMPORAL SALES PATTERN ANALYSIS'}
            </span>
            <span className="text-[#C46A3A]">POWER BI ENGINE</span>
          </div>

          {/* Abstract Chart Graphic */}
          {selectedDimension === 'funnel' ? (
            <div className="space-y-3 pt-2">
              <div>
                <div className="flex justify-between text-[11px] font-mono-code text-[#D9C7A5]/80 mb-1">
                  <span>MARKETING IMPRESSIONS & CAMPAIGN REACH</span>
                  <span>INGESTION STAGE</span>
                </div>
                <div className="w-full h-5 bg-white/10 rounded-xs overflow-hidden">
                  <div className="h-full bg-[#D9C7A5] w-[95%] rounded-xs" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-mono-code text-[#D9C7A5]/80 mb-1">
                  <span>ENGAGEMENT & QUALIFIED LEADS</span>
                  <span>QUALIFICATION STAGE</span>
                </div>
                <div className="w-full h-5 bg-white/10 rounded-xs overflow-hidden">
                  <div className="h-full bg-[#C46A3A] w-[65%] rounded-xs" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-mono-code text-[#D9C7A5]/80 mb-1">
                  <span>COMMERCIAL OPPORTUNITY CREATION</span>
                  <span>EVALUATION STAGE</span>
                </div>
                <div className="w-full h-5 bg-white/10 rounded-xs overflow-hidden">
                  <div className="h-full bg-[#D9C7A5]/80 w-[42%] rounded-xs" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-mono-code text-[#D9C7A5]/80 mb-1">
                  <span>FINAL CONVERSION & RETENTION</span>
                  <span>INSIGHT SYNTHESIS</span>
                </div>
                <div className="w-full h-5 bg-white/10 rounded-xs overflow-hidden">
                  <div className="h-full bg-emerald-400 w-[24%] rounded-xs" />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4 pt-2">
              <div className="h-32 flex items-end justify-between gap-3 px-2 border-b border-[#D9C7A5]/20 pb-2">
                {[40, 65, 55, 80, 70, 90, 85, 95].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                    <div
                      style={{ height: `${h}%` }}
                      className={`w-full rounded-xs transition-all ${
                        i % 2 === 0 ? 'bg-[#C46A3A]' : 'bg-[#D9C7A5]'
                      }`}
                    />
                    <span className="text-[9px] font-mono-code text-[#D9C7A5]/60">Q{i + 1}</span>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-[#D9C7A5]/70 font-sans">
                Identified seasonal peaks and sales distribution patterns across enterprise product tiers.
              </p>
            </div>
          )}
        </div>

        {/* Right Column: Analytical Dimensions & Takeaways */}
        <div className="lg:col-span-4 bg-[#18201C] border border-[#D9C7A5]/25 rounded-sm p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-mono-code uppercase tracking-[0.2em] text-[#C46A3A] font-bold block mb-3">
              ANALYTIC OUTCOMES
            </span>
            <div className="space-y-2.5 text-xs text-[#D9C7A5]/90 font-sans">
              <p className="border-l-2 border-[#C46A3A] pl-2.5">
                Structured raw sales datasets into relational star schemas for high-speed Power BI queries.
              </p>
              <p className="border-l-2 border-[#D9C7A5] pl-2.5">
                Surfaced actionable channel attribution to guide marketing resource optimization.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-white/10 text-[11px] font-mono-code text-[#D9C7A5]/60 flex items-center justify-between">
            <span>TOOL: POWER BI DESKTOP</span>
            <span className="text-[#C46A3A] font-semibold">EDA & BI</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDataViz;
