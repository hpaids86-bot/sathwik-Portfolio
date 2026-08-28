import React from 'react';
import { motion } from 'framer-motion';

export const SectionHeading = ({
  number,
  category,
  title,
  subtitle,
  align = 'left',
  dark = false,
}) => {
  return (
    <div className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center mx-auto' : ''}`}>
      {/* Category / Number Tracker */}
      <div
        className={`flex items-center gap-3 mb-3 text-xs md:text-sm tracking-[0.25em] uppercase font-mono-code ${
          align === 'center' ? 'justify-center' : ''
        } ${dark ? 'text-[#D9C7A5]' : 'text-[#C46A3A]'}`}
      >
        {number && <span className="font-bold opacity-90">{number}</span>}
        {number && <span className="opacity-40">/</span>}
        <span className="font-medium tracking-[0.2em]">{category}</span>
        <span className={`inline-block w-8 h-[1px] ${dark ? 'bg-[#D9C7A5]/40' : 'bg-[#C46A3A]/40'}`} />
      </div>

      {/* Main Editorial Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif-title font-semibold tracking-tight leading-[1.1] ${
          dark ? 'text-[#F4F1EA]' : 'text-[#10251D]'
        }`}
      >
        {title}
      </motion.h2>

      {/* Subtitle / Narrative */}
      {subtitle && (
        <p
          className={`mt-4 text-base md:text-lg max-w-2xl font-sans leading-relaxed ${
            align === 'center' ? 'mx-auto' : ''
          } ${dark ? 'text-[#D9C7A5]/80' : 'text-[#68736D]'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
