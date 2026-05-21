import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-play slideshow interval config
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 7000); // 7s auto shift
    return () => clearInterval(slideTimer);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="py-24 px-4 md:px-8 relative overflow-hidden">
      
      {/* Glow Ambient Ring */}
      <div className="absolute right-[5%] top-[10%] w-[320px] h-[320px] rounded-full bg-blue-500/[0.03] blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        
        {/* Section Heading */}
        <div className="mb-14 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-[10px] font-mono font-bold tracking-widest text-blue-400 uppercase">
              06 / CLIENT VERDICTS
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight uppercase">
            Collaborator Reviews<span className="text-blue-500 font-sans">.</span>
          </h2>
          <p className="text-slate-400 font-mono text-xs md:text-sm mt-3 max-w-xl mx-auto font-medium tracking-wide">
            Feedback received from direct contracts, agency leads, and core technological businesses.
          </p>
        </div>

        {/* Carousel Container Frame */}
        <div className="relative">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.45, ease: 'easeInOut' }}
              className="rounded-3xl bg-white/[0.03] border border-white/10 shadow-2xl p-6 md:p-12 backdrop-blur-md relative overflow-hidden flex flex-col md:flex-row items-center gap-6 md:gap-10 min-h-[300px]"
            >
              
              {/* Abs Floating Quote Graphic */}
              <Quote className="absolute top-6 right-6 w-16 h-16 text-white/5 -z-10" />

              {/* Left Column Person Avatar Info */}
              <div className="flex flex-col items-center text-center shrink-0 w-full md:w-auto">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full p-1 border border-white/10 overflow-hidden shadow-lg mb-4 bg-[#050505]">
                  <img
                    src={TESTIMONIALS[activeIndex].avatar}
                    alt={TESTIMONIALS[activeIndex].name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <h4 className="text-base font-bold font-sans text-white tracking-tight">
                  {TESTIMONIALS[activeIndex].name}
                </h4>
                <span className="text-[10px] font-mono font-bold text-blue-400 mt-1 uppercase tracking-widest">
                  {TESTIMONIALS[activeIndex].role}
                </span>
                <span className="text-[10px] font-mono text-slate-500 font-semibold uppercase block mt-0.5">
                  @{TESTIMONIALS[activeIndex].company}
                </span>
              </div>

              {/* Right Column Body Review */}
              <div className="flex-1 text-center md:text-left">
                {/* 5 Stars Rating line */}
                <div className="flex items-center justify-center md:justify-start gap-1 mb-4">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-slate-300 text-sm md:text-lg italic font-normal leading-relaxed">
                  &ldquo;{TESTIMONIALS[activeIndex].feedback}&rdquo;
                </p>
              </div>

            </motion.div>
          </AnimatePresence>

          {/* Side arrow buttons */}
          <div className="flex items-center justify-end gap-2.5 mt-6">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full bg-white/5 hover:bg-[#050505] border border-white/10 hover:border-blue-500 text-slate-400 hover:text-white transition-all duration-300 cursor-pointer hover:scale-105 active:scale-95"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 rounded-full bg-white/5 hover:bg-[#050505] border border-white/10 hover:border-blue-500 text-slate-400 hover:text-white transition-all duration-300 cursor-pointer hover:scale-105 active:scale-95"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
