import { motion } from 'motion/react';
import { Sparkles, Terminal, ArrowDown, ChevronRight, Play } from 'lucide-react';

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 md:px-8 overflow-hidden"
    >
      {/* Decorative Blur Spheres specifically bound to Hero */}
      <div className="absolute top-[20%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full bg-indigo-500/[0.04] blur-[80px] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full flex flex-col items-center text-center relative z-10">
        
        {/* Animated Cyber Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md mb-6 md:mb-8"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
          </span>
          <span className="text-[10px] md:text-xs font-bold font-mono tracking-widest text-blue-400 uppercase flex items-center gap-1.5">
            BTECH STUDENT <span className="text-white opacity-40">&bull;</span> CREATIVE TECH ENGINEER
          </span>
        </motion.div>

        {/* Dynamic Massive Futuristic Title */}
        <div className="mb-4 md:mb-6 max-w-5xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-display font-black tracking-tighter text-white leading-[0.9] uppercase"
          >
            Creative <span className="text-outline-thick tracking-tight block sm:inline-block">Digital</span> <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400 filter drop-shadow-[0_2px_15px_rgba(59,130,246,0.25)]">
              Designer
            </span>
            <span className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-mono text-slate-300 mt-4 block font-normal tracking-tight lowercase">
              &amp; <span className="text-blue-500 font-bold">&lt;</span>full-stack developer<span className="text-blue-500 font-bold">/&gt;</span>
            </span>
          </motion.h1>
        </div>

        {/* Cinematic Premium Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-slate-400 text-sm sm:text-base md:text-lg font-medium tracking-wide max-w-2xl px-4 mb-10 md:mb-12 leading-relaxed"
        >
          Merging modern, high-end visual aesthetics with solid structural technologies to build immersive digital products, interfaces, and codebases.
        </motion.p>

        {/* Interactive CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full justify-center px-4"
        >
          
          <button
            onClick={() => handleScrollTo('portfolio')}
            className="w-full sm:w-auto relative group overflow-hidden bg-blue-600 hover:bg-blue-500 text-white font-bold font-display text-xs tracking-widest uppercase px-8 py-4 rounded-xl flex items-center justify-center gap-2.5 transition-all duration-300 shadow-xl shadow-blue-500/20 cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
          >
            <span className="relative z-10 flex items-center gap-2">
              VIEW PORTFOLIO
              <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </button>

          <button
            onClick={() => handleScrollTo('contact')}
            className="w-full sm:w-auto relative group bg-white/5 hover:bg-white/10 text-white font-bold font-display text-xs tracking-widest uppercase px-8 py-4 rounded-xl flex items-center justify-center gap-2.5 transition-all duration-300 border border-white/10 hover:border-white/20 cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
          >
            <span className="relative z-10 flex items-center gap-2">
              LET'S TALK
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
            </span>
          </button>

        </motion.div>

        {/* Scroll Indicator Prompt */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-6 md:bottom-10 left-50% -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
          onClick={() => handleScrollTo('about')}
        >
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold hover:text-slate-300 transition-colors">
            SCROLL FOR MORE
          </span>
          <motion.div
            animate={{
              y: [0, 8, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-5 h-8 rounded-full border border-white/10 flex justify-center pt-1.5 p-1 bg-white/[0.04]"
          >
            <motion.div className="w-1 h-2 bg-blue-500 rounded-full" />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
