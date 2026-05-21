import { ArrowUp, Terminal, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="relative pt-12 pb-16 px-4 md:px-8 border-t border-white/10 overflow-hidden bg-[#050505]">
      
      {/* Animated glowing decorative line across the footer top */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-blue-500/30 to-transparent animate-pulse" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Info stamp block */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1">
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 font-display text-sm font-bold text-white mb-1 group cursor-pointer focus:outline-none uppercase tracking-wide"
          >
            <div className="w-6 h-6 rounded bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-sans font-black">
              N
            </div>
            <span>NAOBA DIGITAL<span className="text-blue-500">.</span></span>
          </button>
          <span className="text-[10px] font-mono text-slate-500 font-bold tracking-widest uppercase">
            DESIGNED &amp; DEVELOPED FOR MODERN DIGITAL CLIENTS &bull; EST 2026
          </span>
        </div>

        {/* Copyright branding details */}
        <div className="text-[11px] font-mono text-slate-400 font-bold tracking-widest uppercase flex items-center gap-1.5 justify-center">
          <span>&copy; {new Date().getFullYear()} NAOBA. PORTFOLIO DATA ENCRYPTED &amp; SECURED.</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 animate-pulse" />
        </div>

        {/* Smooth scroll prompt button */}
        <div>
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 font-mono text-[10px] tracking-widest font-bold text-slate-400 hover:text-white px-5 py-2.5 bg-white/5 hover:bg-[#050505] border border-white/10 hover:border-blue-500 rounded-full transition-all cursor-pointer shadow-inner active:scale-95"
            title="Scroll To Top Core"
          >
            <span>SCROLL TO TOP</span>
            <motion.div
              animate={{
                y: [0, -3, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </motion.div>
          </button>
        </div>

      </div>
    </footer>
  );
}
