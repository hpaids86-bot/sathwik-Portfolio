import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { portfolioData } from '../data/portfolioData';
import { CheckCircle2, ShieldCheck, ExternalLink } from 'lucide-react';

export const Certifications = () => {
  return (
    <section className="py-20 md:py-28 border-b border-[#D9C7A5]/40 bg-[#F4F1EA] relative">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <SectionHeading
          number="06"
          category="CREDENTIALS"
          title="Certifications & Accreditations"
          subtitle="Specialized domain certifications across cloud computing infrastructure, machine learning, and natural language processing."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {portfolioData.certifications.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 sm:p-7 bg-white/80 border border-[#D9C7A5]/70 rounded-sm hover:border-[#C46A3A] transition-all duration-200 shadow-sm flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono-code uppercase tracking-[0.25em] text-[#68736D] font-semibold">
                    ISSUED BY // {cert.issuer}
                  </span>
                  <span className="px-2.5 py-0.5 bg-[#10251D] text-[#F4F1EA] text-[10px] font-mono-code font-bold rounded-xs tracking-wider">
                    {cert.badge}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-serif-title font-bold text-[#10251D] group-hover:text-[#C46A3A] transition-colors leading-snug">
                  {cert.title}
                </h3>

                <p className="text-xs text-[#68736D] font-sans leading-relaxed">
                  {cert.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#D9C7A5]/40 flex items-center justify-between text-[11px] font-mono-code text-[#10251D]">
                <span className="flex items-center gap-1.5 text-emerald-700 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  VERIFIED CREDENTIAL
                </span>
                <span className="text-[#C46A3A] font-bold">0{idx + 1}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
