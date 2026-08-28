import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, ShieldAlert, Cpu, ArrowRight, Layers, Sparkles, Terminal, CheckCircle } from 'lucide-react';

export const ProjectDenoise = () => {
  const [activeTab, setActiveTab] = useState('pipeline');
  const [simulatedStep, setSimulatedStep] = useState(0);

  const pipelineSteps = [
    { name: 'RAW ALERTS', desc: 'Ingesting noisy multi-service telemetry logs' },
    { name: 'REGEX SCRUBBING', desc: 'Stripping UUIDs, timestamps & dynamic IP addresses' },
    { name: 'VECTOR EMBEDDINGS', desc: 'Converting scrubbed logs into semantic vector space' },
    { name: 'COSINE SIMILARITY', desc: 'Computing angular similarity against active clusters' },
    { name: 'INCIDENT GROUPING', desc: 'Clustering related co-occurring alerts into single incidents' },
    { name: 'ROOT CAUSE LABELING', desc: 'LLM agent analyzes cluster to synthesize root cause' },
  ];

  const sampleAlerts = [
    { id: 'ALT-8821', service: 'auth-gateway', error: 'ConnectionPoolTimeoutException: Timeout waiting for connection from pool: [10.0.4.12:5432]' },
    { id: 'ALT-8822', service: 'user-service', error: 'DatabaseQueryFailure: Failed to retrieve user session context [GUID-9f82-a1]' },
    { id: 'ALT-8823', service: 'billing-api', error: 'TransactionAbort: Downstream DB read pool exhausted' },
  ];

  return (
    <div className="bg-[#10251D] text-[#F4F1EA] rounded-sm border border-[#D9C7A5]/30 p-6 md:p-8 relative overflow-hidden shadow-2xl">
      {/* Background blueprint grid */}
      <div className="absolute inset-0 bg-blueprint-grid-dark opacity-50 pointer-events-none" />

      {/* Visual Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#D9C7A5]/20 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#C46A3A] animate-pulse" />
          <span className="text-xs font-mono-code tracking-[0.2em] uppercase font-bold text-[#F4F1EA]">
            DENOISE // ARCHITECTURE SIMULATOR
          </span>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-2 text-xs font-mono-code">
          <button
            type="button"
            onClick={() => setActiveTab('pipeline')}
            className={`px-3 py-1.5 rounded-xs transition-colors ${
              activeTab === 'pipeline'
                ? 'bg-[#C46A3A] text-white font-semibold'
                : 'bg-white/10 text-[#D9C7A5] hover:bg-white/15'
            }`}
          >
            PIPELINE FLOW
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('triage')}
            className={`px-3 py-1.5 rounded-xs transition-colors ${
              activeTab === 'triage'
                ? 'bg-[#C46A3A] text-white font-semibold'
                : 'bg-white/10 text-[#D9C7A5] hover:bg-white/15'
            }`}
          >
            INCIDENT TRIAGE
          </button>
        </div>
      </div>

      {/* Interactive Main Body */}
      {activeTab === 'pipeline' ? (
        <div className="relative z-10 space-y-6">
          <div className="text-xs font-mono-code text-[#D9C7A5]/70 flex items-center justify-between">
            <span>AIOps Deduplication Pipeline Steps</span>
            <span className="text-[#C46A3A]">Click any step to inspect</span>
          </div>

          {/* Sequential Pipeline Visual Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {pipelineSteps.map((step, idx) => {
              const isSelected = simulatedStep === idx;
              return (
                <div
                  key={step.name}
                  onClick={() => setSimulatedStep(idx)}
                  className={`p-4 rounded border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#18201C] border-[#C46A3A] shadow-[0_0_15px_rgba(196,106,58,0.2)]'
                      : 'bg-white/5 border-[#D9C7A5]/20 hover:border-[#D9C7A5]/50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono-code text-[#C46A3A] font-bold">
                      STAGE 0{idx + 1}
                    </span>
                    {idx < 5 && <ArrowRight className="w-3.5 h-3.5 text-[#D9C7A5]/40" />}
                  </div>
                  <h4 className="text-xs font-mono-code font-bold text-[#F4F1EA] tracking-wide mb-1">
                    {step.name}
                  </h4>
                  <p className="text-[11px] text-[#D9C7A5]/70 font-sans leading-snug">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Stage Details Inspection Card */}
          <div className="p-4 bg-[#18201C]/90 border border-[#D9C7A5]/30 rounded text-xs font-mono-code">
            <div className="flex items-center gap-2 text-[#C46A3A] mb-2 font-semibold">
              <Terminal className="w-3.5 h-3.5" />
              <span>INSPECTING: {pipelineSteps[simulatedStep].name}</span>
            </div>
            <p className="text-[#D9C7A5]/80 font-sans text-xs">
              {simulatedStep === 0 && 'High-velocity unformatted alerts arrive concurrently from distributed services and network endpoints.'}
              {simulatedStep === 1 && 'Dynamic variables, timestamps, IP addresses, and request IDs are sanitized via regex to reveal structural error patterns.'}
              {simulatedStep === 2 && 'Scrubbed log strings are embedded into high-dimensional vector representations capturing semantic intent.'}
              {simulatedStep === 3 && 'Cosine similarity computes the angular distance between vectors to detect semantic equivalence.'}
              {simulatedStep === 4 && 'Correlated alerts are aggregated into a single high-priority incident entity, eliminating on-call alert flooding.'}
              {simulatedStep === 5 && 'An LLM agent evaluates the aggregated incident cluster to generate a human-readable root cause summary.'}
            </p>
          </div>
        </div>
      ) : (
        <div className="relative z-10 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Incoming Alert Stream */}
            <div className="p-4 bg-[#18201C] border border-[#D9C7A5]/25 rounded space-y-3">
              <span className="text-[10px] font-mono-code uppercase tracking-[0.2em] text-[#C46A3A] font-bold block">
                INCOMING STREAM (3 CO-OCCURRING ALERTS)
              </span>
              {sampleAlerts.map((alt) => (
                <div key={alt.id} className="p-2.5 bg-white/5 rounded border border-white/5 text-[11px] font-mono-code">
                  <div className="flex items-center justify-between text-[#D9C7A5] mb-1">
                    <span className="font-bold text-[#C46A3A]">{alt.id}</span>
                    <span className="text-[10px] opacity-60">{alt.service}</span>
                  </div>
                  <p className="text-[#D9C7A5]/70 text-[10px] truncate">{alt.error}</p>
                </div>
              ))}
            </div>

            {/* Grouped Incident & Synthesized Root Cause */}
            <div className="p-4 bg-[#18201C] border border-[#C46A3A]/50 rounded flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono-code uppercase tracking-[0.2em] text-[#D9C7A5] font-bold">
                    SYNTHESIZED INCIDENT #INC-402
                  </span>
                  <span className="px-2 py-0.5 bg-[#C46A3A]/20 text-[#C46A3A] text-[9px] font-mono-code rounded font-bold">
                    SEMANTIC MATCH
                  </span>
                </div>
                <div className="p-3 bg-white/5 rounded border border-[#D9C7A5]/20 text-xs">
                  <div className="text-[11px] font-mono-code text-[#D9C7A5] font-semibold mb-1 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#C46A3A]" />
                    LLM ROOT CAUSE AGENT OUTPUT:
                  </div>
                  <p className="text-[12px] text-[#F4F1EA] font-sans">
                    "PostgreSQL Primary connection pool saturation causing cascading downstream timeouts across Auth, User, and Billing services."
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono-code text-[#D9C7A5]/70">
                <span>REDUCTION: MULTI-ALERT → SINGLE INCIDENT</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" /> TRIAGED
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectDenoise;
