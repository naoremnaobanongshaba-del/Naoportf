import { motion } from 'motion/react';
import { Palette, Award, Database, Code2, Sparkles, MapPin, Notebook, GraduationCap } from 'lucide-react';
import { AVATAR_URL } from '../data';

const STATS = [
  { label: 'PROJECTS COMPLETED', value: '50+', sub: 'Creative & Code' },
  { label: 'CLIENT SATISFACTION', value: '98%', sub: 'Digital Ratings' },
  { label: 'VIDEOS & MOTION EDITS', value: '120+', sub: 'Rendered Clips' },
  { label: 'GITHUB COMMITS', value: '450+', sub: 'Pristine Repos' },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-4 md:px-8 relative overflow-hidden">
      
      {/* Background Decorative Accent */}
      <div className="absolute right-[-10%] top-[40%] w-[350px] h-[350px] rounded-full bg-blue-500/[0.03] blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="mb-16 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-[10px] font-mono font-bold tracking-widest text-blue-400 uppercase">
              01 / PROFILE ARCHIVE
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight leading-[1.05] uppercase">
            About the Practitioner<span className="text-blue-500 font-sans">.</span>
          </h2>
          <p className="text-slate-400 font-mono text-xs md:text-sm mt-3 max-w-xl font-medium tracking-wide">
            Synthesizing structural computing architecture with dynamic digital art creation.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-stretch">
          
          {/* Card Left: Elegant Avatar Card HUD */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative group overflow-hidden rounded-3xl bg-white/[0.03] border border-white/10 shadow-xl shadow-black/20 backdrop-blur-md p-6 flex flex-col justify-between"
          >
            {/* HUD element with sleek border */}
            <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-blue-500/30 rounded-tr-3xl" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-blue-500/30 rounded-bl-3xl" />

            <div className="relative aspect-square w-full rounded-2xl overflow-hidden mb-6 bg-[#050505] border border-white/10 shadow-inner group">
              {/* Dynamic Overlay Grid */}
              <div className="absolute inset-0 bg-grid-pattern opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none" />
              <img
                src={AVATAR_URL}
                alt="Naoba Portrait"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale brightness-90 contrast-105 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
              
              {/* Profile Watermark */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div className="flex items-center gap-2 bg-[#050505]/95 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-lg">
                  <MapPin className="w-3.5 h-3.5 text-blue-400" />
                  <span className="text-[10px] font-mono text-slate-300 font-bold tracking-wider">INDIA</span>
                </div>
                <div className="flex items-center gap-1.5 bg-blue-500/10 backdrop-blur-md border border-blue-400/30 px-3 py-1.5 rounded-lg text-blue-400 font-mono text-[9px] font-bold tracking-widest uppercase">
                  ACTIVE PREVIEW
                </div>
              </div>
            </div>

            <div className="font-mono">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">SYSTEM SIGNATURE</span>
              <h3 className="text-2xl font-display font-extrabold text-white tracking-tight mt-1">
                Naoba N.
              </h3>
              <p className="text-xs text-slate-400 mt-2 flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-blue-400" />
                BTech Student <span className="text-slate-650">&bull;</span> Creative Digital Specialist
              </p>
              
              {/* Mini Social Badges */}
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-white/10">
                <span className="text-[9px] font-mono text-slate-500 font-bold tracking-widest uppercase">CORE:</span>
                <span className="text-[11px] text-blue-400 bg-blue-950/20 border border-blue-900/30 px-2.5 py-0.5 rounded font-bold">VFX</span>
                <span className="text-[11px] text-indigo-400 bg-indigo-950/20 border border-indigo-900/30 px-2.5 py-0.5 rounded font-bold">React</span>
                <span className="text-[11px] text-fuchsia-400 bg-fuchsia-950/20 border border-fuchsia-900/30 px-2.5 py-0.5 rounded font-bold">UI/UX</span>
              </div>
            </div>
          </motion.div>

          {/* Card Right: Comprehensive Narrative & Bio */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-7 flex flex-col justify-between gap-8"
          >
            {/* Biography Glass Card */}
            <div className="rounded-3xl bg-white/[0.03] border border-white/10 shadow-xl p-6 md:p-8 backdrop-blur-md relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-blue-500 via-indigo-500 to-fuchsia-500 opacity-30" />
              
              <h4 className="text-lg md:text-xl font-bold font-display text-blue-400 flex items-center gap-2 mb-4 uppercase tracking-tight">
                <Sparkles className="w-5 h-5 text-blue-400 animate-pulse" />
                The Intersect of Art and Engine
              </h4>
              
              <div className="space-y-4 text-slate-350 text-sm md:text-base leading-relaxed font-normal">
                <p>
                  As an ambitious <span className="text-white font-semibold">BTech technology student</span> and digital creative director, I thrive on bridging the gap between mechanical/software reliability and fluid visual design. I don&apos;t just code logic; I engineer visual narratives.
                </p>
                <p>
                  My toolkit ranges from raw, story-driven assets inside <span className="text-blue-400 font-semibold">After Effects</span> and <span className="text-indigo-450 font-bold">Premiere Pro Studio</span>, to elegant system wires in <span className="text-fuchsia-400 font-semibold font-bold">Figma</span>, and finally clean client lines running responsive <span className="text-white font-semibold underline decoration-blue-500 decoration-2">React frameworks</span>.
                </p>
                <p>
                  Whether defining premium architectural corporate brands, directing high-tempo video teasers, or publishing scalable user interfaces, my workflow is backed by precision, clean layouts, and cinematic aesthetic balance.
                </p>
              </div>

              {/* Floating capsules */}
              <div className="flex flex-wrap items-center gap-2 mt-6">
                {['Graphic Design', 'Video Editing', 'After Effects VFX', 'Figma Prototyping', 'React/TS', 'Brand Book Construction'].map((cap) => (
                  <span key={cap} className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[10px] md:text-xs font-mono font-medium text-slate-400 hover:text-white hover:border-white/20 transition-all duration-300">
                    #{cap}
                  </span>
                ))}
              </div>
            </div>

            {/* Metrics Counters Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * i }}
                  className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 backdrop-blur-md flex flex-col justify-between group hover:border-blue-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/5"
                >
                  <span className="text-[9px] font-mono text-slate-500 font-bold tracking-wider block mb-1">
                    {stat.label}
                  </span>
                  <div>
                    <span className="text-2xl md:text-3xl font-display font-extrabold text-white tracking-tight block group-hover:text-blue-400 transition-colors">
                      {stat.value}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 font-medium block uppercase tracking-wider">
                      {stat.sub}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

          </motion.div>
          
        </div>

      </div>
    </section>
  );
}
