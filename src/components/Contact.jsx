import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { portfolioData } from '../data/portfolioData';
import { Mail, Phone, MapPin, ArrowUpRight, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { Github, Linkedin } from './Icons';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Construct valid mailto link with encoded subject & body
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Hello Sathwik,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}\n`
    );
    window.location.href = `mailto:${portfolioData.personal.email}?subject=${subject}&body=${body}`;

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 5000);
  };

  return (
    <section id="contact" className="py-24 md:py-36 border-b border-[#D9C7A5]/40 bg-[#F4F1EA] relative">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <SectionHeading
          number="09"
          category="GET IN TOUCH"
          title="Let's Build Something Intelligent."
          subtitle="Open to opportunities in software, AI, and data-driven roles. Ready to engineer high-impact solutions."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mt-8">
          {/* Left Column: Direct Contact Details & Links */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-8 bg-[#10251D] text-[#F4F1EA] rounded-sm border border-[#D9C7A5]/30 shadow-xl space-y-6">
              <span className="text-xs font-mono-code uppercase tracking-[0.25em] text-[#C46A3A] font-bold block">
                DIRECT CHANNELS
              </span>

              {/* Email */}
              <div className="space-y-1">
                <span className="text-[11px] font-mono-code text-[#D9C7A5]/70 block uppercase">
                  EMAIL INQUIRIES
                </span>
                <a
                  href={portfolioData.social.emailMailto}
                  className="text-base sm:text-lg font-serif-title font-medium text-[#F4F1EA] hover:text-[#C46A3A] transition-colors flex items-center gap-2"
                >
                  <Mail className="w-4 h-4 text-[#C46A3A]" />
                  <span>{portfolioData.personal.email}</span>
                </a>
              </div>

              {/* Phone */}
              <div className="space-y-1 pt-2 border-t border-[#D9C7A5]/20">
                <span className="text-[11px] font-mono-code text-[#D9C7A5]/70 block uppercase">
                  TELEPHONE / WHATSAPP
                </span>
                <a
                  href={portfolioData.social.phoneTel}
                  className="text-base sm:text-lg font-serif-title font-medium text-[#F4F1EA] hover:text-[#C46A3A] transition-colors flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#C46A3A]" />
                  <span>{portfolioData.personal.phone}</span>
                </a>
              </div>

              {/* Location */}
              <div className="space-y-1 pt-2 border-t border-[#D9C7A5]/20">
                <span className="text-[11px] font-mono-code text-[#D9C7A5]/70 block uppercase">
                  LOCATION
                </span>
                <div className="text-sm font-sans text-[#F4F1EA] flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#C46A3A]" />
                  <span>{portfolioData.personal.location}</span>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-[#D9C7A5]/20 flex items-center gap-3">
                <a
                  href={portfolioData.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 px-3 bg-white/10 hover:bg-[#C46A3A] text-xs font-mono-code rounded-xs text-[#F4F1EA] flex items-center justify-center gap-2 transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GITHUB</span>
                </a>
                <a
                  href={portfolioData.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 px-3 bg-white/10 hover:bg-[#C46A3A] text-xs font-mono-code rounded-xs text-[#F4F1EA] flex items-center justify-center gap-2 transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LINKEDIN</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 bg-white/80 border border-[#D9C7A5]/70 rounded-sm shadow-sm">
              <span className="text-xs font-mono-code uppercase tracking-[0.25em] text-[#C46A3A] font-bold block mb-2">
                SEND A MESSAGE
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif-title font-bold text-[#10251D] mb-6">
                Start a Conversation
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-mono-code uppercase tracking-wider text-[#10251D] font-semibold mb-2"
                  >
                    Your Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Eleanor Vance"
                    className="w-full bg-[#F4F1EA]/60 border border-[#D9C7A5]/80 rounded-xs px-4 py-3 text-sm text-[#18201C] placeholder-[#68736D]/50 focus:outline-none focus:border-[#C46A3A] focus:bg-white transition-all font-sans"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-mono-code uppercase tracking-wider text-[#10251D] font-semibold mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. eleanor@domain.com"
                    className="w-full bg-[#F4F1EA]/60 border border-[#D9C7A5]/80 rounded-xs px-4 py-3 text-sm text-[#18201C] placeholder-[#68736D]/50 focus:outline-none focus:border-[#C46A3A] focus:bg-white transition-all font-sans"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-mono-code uppercase tracking-wider text-[#10251D] font-semibold mb-2"
                  >
                    Message / Opportunity Details *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your project, team opportunity, or discussion topic..."
                    className="w-full bg-[#F4F1EA]/60 border border-[#D9C7A5]/80 rounded-xs px-4 py-3 text-sm text-[#18201C] placeholder-[#68736D]/50 focus:outline-none focus:border-[#C46A3A] focus:bg-white transition-all font-sans resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full group inline-flex items-center justify-center gap-3 px-6 py-4 bg-[#10251D] text-[#F4F1EA] hover:bg-[#C46A3A] text-xs font-semibold uppercase tracking-[0.2em] rounded-xs transition-all duration-200 shadow-md"
                >
                  <Send className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  <span>TRANSMIT MESSAGE (MAILTO)</span>
                </button>
              </form>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-4 bg-emerald-50 border border-emerald-300 text-emerald-800 rounded text-xs font-mono-code flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Mail client triggered with message payload. Thank you!</span>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
