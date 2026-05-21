/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useSpring } from 'motion/react';
import Navbar from './components/Navbar';
import BackgroundGrid from './components/BackgroundGrid';
import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Timeline from './components/Timeline';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen text-slate-100 font-sans selection:bg-cyan-500/25 selection:text-cyan-300 antialiased overflow-x-hidden">
      
      {/* Scroll Progress Indicator Bar at Very Top */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-cyan-400 via-indigo-500 to-fuchsia-500 z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Cybernetic Interactive Tracer Pointer */}
      <CustomCursor />

      {/* Futuristic Animated Visual Grid */}
      <BackgroundGrid />

      {/* Nav Panel bar */}
      <Navbar />

      {/* Main Structural Layout Sections Grid */}
      <main className="relative z-10 flex flex-col">
        {/* 1. Hero Landing Cover */}
        <Hero />

        {/* 2. Professional Profile Bento */}
        <About />

        {/* 3. Skill Matrices Percentage deck */}
        <Skills />

        {/* 4. Capabilities Range Panel */}
        <Services />

        {/* 5. Project Showcase Filtering Galleries */}
        <Portfolio />

        {/* 6. Creative Journey Chronicles Checklist */}
        <Timeline />

        {/* 7. Testimonials Collaborator Slide */}
        <Testimonials />

        {/* 8. Contact Cryptographic transmit terminal */}
        <Contact />
      </main>

      {/* 9. Minimal Footer */}
      <Footer />

    </div>
  );
}

