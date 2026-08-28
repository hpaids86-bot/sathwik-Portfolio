import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, MessageSquare, MapPin, Send, CheckCircle2, AlertTriangle, Radio } from 'lucide-react';

export const ProjectIBPFM = () => {
  const [reportStatus, setReportStatus] = useState('resolved');
  const [chatMessage, setChatMessage] = useState('');
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hello citizen. Please specify the location and nature of the garbage clearance requirement.' },
    { sender: 'user', text: 'Sector 4 public square overflow near community park bins.' },
    { sender: 'bot', text: 'Report indexed. Geospatial tag pinned and routing ticket dispatched to local sanitary triage.' },
  ]);

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;
    const userMsg = chatMessage;
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: userMsg },
      { sender: 'bot', text: 'Telemetry updated. Environmental reporting agent has acknowledged the incident.' },
    ]);
    setChatMessage('');
  };

  return (
    <div className="bg-[#10251D] text-[#F4F1EA] rounded-sm border border-[#D9C7A5]/30 p-6 md:p-8 relative overflow-hidden shadow-2xl">
      {/* Background dot grid pattern */}
      <div className="absolute inset-0 bg-dot-pattern opacity-20 pointer-events-none" />

      {/* Header bar with Award Badge */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#D9C7A5]/20 pb-4 mb-6">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-mono-code tracking-[0.2em] uppercase font-bold text-[#F4F1EA]">
            IBPFM // CIVIC TELEMETRY ENGINE
          </span>
        </div>

        {/* Hackathon Prize Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#C46A3A]/20 border border-[#C46A3A]/40 text-[#C46A3A] rounded-xs text-xs font-mono-code font-bold">
          <Award className="w-3.5 h-3.5" />
          <span>SECOND PRIZE — SPARK-ATHON</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        {/* Left Column: Interactive Chatbot Interface */}
        <div className="lg:col-span-6 bg-[#18201C] border border-[#D9C7A5]/25 rounded-sm p-4 flex flex-col justify-between h-[340px]">
          <div className="flex items-center justify-between border-b border-[#D9C7A5]/15 pb-2 mb-3 text-[11px] font-mono-code text-[#D9C7A5]">
            <div className="flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-[#C46A3A]" />
              <span className="font-semibold">AI CIVIC CHATBOT AGENT</span>
            </div>
            <span className="text-[10px] text-emerald-400">ONLINE</span>
          </div>

          {/* Messages list */}
          <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 text-xs">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] p-2.5 rounded text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#C46A3A] text-white font-sans'
                      : 'bg-white/10 text-[#F4F1EA] border border-[#D9C7A5]/20 font-sans'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Chat Input */}
          <form onSubmit={handleSendChat} className="mt-3 pt-2 border-t border-[#D9C7A5]/15 flex gap-2">
            <input
              type="text"
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              placeholder="Test chatbot incident report..."
              className="flex-1 bg-black/40 border border-[#D9C7A5]/30 rounded px-3 py-1.5 text-xs text-[#F4F1EA] placeholder-[#D9C7A5]/40 focus:outline-none focus:border-[#C46A3A]"
            />
            <button
              type="submit"
              className="px-3 py-1.5 bg-[#C46A3A] text-white rounded hover:bg-[#C46A3A]/90 transition-colors"
              aria-label="Send message"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        {/* Right Column: Abstract Environmental Indicators & Geotag Matrix */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
          <div className="bg-[#18201C] border border-[#D9C7A5]/25 rounded-sm p-4">
            <div className="flex items-center justify-between text-[11px] font-mono-code text-[#D9C7A5] mb-3">
              <span className="font-semibold uppercase tracking-wider">CIVIC TRIAGE DISPATCH FLOW</span>
              <span className="text-[#C46A3A]">AUTOMATED</span>
            </div>

            {/* Environmental Steps */}
            <div className="space-y-2 text-xs font-mono-code">
              <div className="p-2 bg-white/5 rounded border border-white/5 flex items-center justify-between">
                <span className="text-[#D9C7A5]">1. Citizen Report Ingestion</span>
                <span className="text-emerald-400 font-bold">ACK</span>
              </div>
              <div className="p-2 bg-white/5 rounded border border-white/5 flex items-center justify-between">
                <span className="text-[#D9C7A5]">2. NLP Severity Extraction</span>
                <span className="text-emerald-400 font-bold">PARSED</span>
              </div>
              <div className="p-2 bg-white/5 rounded border border-white/5 flex items-center justify-between">
                <span className="text-[#D9C7A5]">3. Municipal Routing & Escalation</span>
                <span className="text-[#C46A3A] font-bold">ROUTED</span>
              </div>
            </div>
          </div>

          {/* Environmental Abstract Indicators */}
          <div className="p-4 bg-[#18201C] border border-[#D9C7A5]/25 rounded-sm flex items-center justify-between text-xs font-mono-code">
            <div className="flex items-center gap-2 text-[#D9C7A5]">
              <Radio className="w-4 h-4 text-[#C46A3A] animate-pulse" />
              <span>COLLECTION PROTOCOL: ACTIVE</span>
            </div>
            <div className="text-[10px] text-[#D9C7A5]/60">
              INTRA-COLLEGE WINNER
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectIBPFM;
