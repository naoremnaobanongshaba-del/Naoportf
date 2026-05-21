import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Terminal, ArrowUpRight } from 'lucide-react';

interface NavLink {
  label: string;
  targetId: string;
}

const LINKS: NavLink[] = [
  { label: 'Home', targetId: 'home' },
  { label: 'About', targetId: 'about' },
  { label: 'Skills', targetId: 'skills' },
  { label: 'Services', targetId: 'services' },
  { label: 'Portfolio', targetId: 'portfolio' },
  { label: 'Journey', targetId: 'timeline' },
  { label: 'Testimonials', targetId: 'testimonials' },
  { label: 'Contact', targetId: 'contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Background blur trigger
      setIsScrolled(window.scrollY > 50);

      // Scroll spy logic
      const sections = LINKS.map(link => document.getElementById(link.targetId));
      let currentSection = 'home';
      
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const section of sections) {
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            currentSection = section.id;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of floating navbar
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
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 px-4 md:px-8 py-3 md:py-4 ${
          isScrolled 
            ? 'bg-slate-950/70 backdrop-blur-md border-b border-slate-900 shadow-lg shadow-black/25' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo Brand Branding */}
          <button 
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-2.5 group cursor-pointer focus:outline-none"
          >
            <div className="relative w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white font-display font-black text-lg overflow-hidden shadow-inner transition-transform duration-300 group-hover:scale-105">
              <span className="relative z-10 text-white font-extrabold">N</span>
              <div className="absolute inset-x-0 bottom-0 h-1 bg-blue-500" />
            </div>
            <div className="text-left font-display leading-none">
              <div className="text-white font-black tracking-tight text-sm flex items-center gap-1.5 font-display">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]"></span>
                NAOBA.DEV
              </div>
              <span className="text-[10px] text-slate-400 font-mono tracking-widest font-semibold uppercase">CREATIVE ENGINEER</span>
            </div>
          </button>

          {/* Desktop Navigation Links Container */}
          <nav className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md">
            {LINKS.map((link) => (
              <button
                key={link.targetId}
                onClick={() => scrollToSection(link.targetId)}
                className={`relative px-4 py-1.5 rounded-full font-mono text-xs font-bold tracking-widest transition-all duration-300 cursor-pointer uppercase ${
                  activeSection === link.targetId 
                    ? 'text-white' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span className="relative z-10">{link.label}</span>
                {activeSection === link.targetId && (
                  <motion.div
                    layoutId="activeNavBackground"
                    className="absolute inset-0 rounded-full bg-white/[0.05] border border-white/10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Hire Me CTA (Desktop) */}
          <div className="hidden lg:flex items-center">
            <button
              onClick={() => scrollToSection('contact')}
              className="relative overflow-hidden cursor-pointer bg-blue-600 hover:bg-blue-500 text-white font-display text-xs font-bold tracking-widest rounded-full px-5 py-2 flex items-center gap-2 group transition-all duration-300 shadow-[0_4px_15px_rgba(59,130,246,0.3)] hover:scale-102"
            >
              <span>HIRE ME</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </button>
          </div>

          {/* Mobile Hamburg Trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-350 hover:text-white hover:bg-slate-800/80 transition-all cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

        </div>
      </header>

      {/* Mobile Drawer Menu Layer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[68px] z-30 bg-[#050505]/95 border-b border-white/10 backdrop-blur-lg lg:hidden px-6 py-8 outline-none"
          >
            <div className="flex flex-col gap-4 font-mono">
              <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">DIRECTORY NAVIGATION</span>
              <div className="grid grid-cols-2 gap-3">
                {LINKS.map((link) => (
                  <button
                    key={link.targetId}
                    onClick={() => scrollToSection(link.targetId)}
                    className={`flex items-center justify-start px-4 py-3 rounded-lg border text-left transition-all cursor-pointer ${
                      activeSection === link.targetId
                        ? 'bg-blue-950/20 border-blue-500/30 text-blue-400 shadow-sm shadow-blue-500/5'
                        : 'bg-[#050505]/60 border-white/5 text-slate-400 hover:text-white hover:border-white/10'
                    }`}
                  >
                    <span className="text-xs font-semibold">{link.label}</span>
                  </button>
                ))}
              </div>
              
              <div className="border-t border-white/10 pt-4 mt-2">
                <button
                  onClick={() => scrollToSection('contact')}
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold font-mono py-3 rounded-lg flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 cursor-pointer"
                >
                  <span>REQUEST PROPOSAL</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
