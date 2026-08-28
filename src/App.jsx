import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Intro from './components/Intro';
import Stats from './components/Stats';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Recognition from './components/Recognition';
import Certifications from './components/Certifications';
import Education from './components/Education';
import DataFlow from './components/DataFlow';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

export function App() {
  return (
    <div className="relative min-h-screen bg-[#F4F1EA] text-[#18201C] selection:bg-[#C46A3A] selection:text-white antialiased overflow-x-hidden">
      {/* Precision Custom Cursor */}
      <CustomCursor />

      {/* Primary Fixed Navigation Bar */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        {/* 01: Hero Section */}
        <Hero />

        {/* 02: Introduction & Philosophy Pillars */}
        <Intro />

        {/* 03: Profile Stats Bar */}
        <Stats />

        {/* 04: About Section */}
        <About />

        {/* 05: Technology & Interactive Skill System Map */}
        <Skills />

        {/* 06: Selected Projects (Denoise, IBPFM, Data Visualization) */}
        <Projects />

        {/* 07: Professional Experience & Career Progression */}
        <Experience />

        {/* 08: Recognition, Patent, IEEE Presentation & SIH Hackathon */}
        <Recognition />

        {/* 09: Certifications */}
        <Certifications />

        {/* 10: Education Timeline */}
        <Education />

        {/* 11: From Data To Intelligence Lifecycle */}
        <DataFlow />

        {/* 12: Contact & Inquiry Form */}
        <Contact />
      </main>

      {/* 13: Footer & Colophon */}
      <Footer />
    </div>
  );
}

export default App;
