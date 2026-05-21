import { motion } from 'motion/react';
import { Palette, Video, Layers, Code2, Sparkles, Terminal } from 'lucide-react';
import { JOURNEY } from '../data';

const iconMap: { [key: string]: any } = {
  Palette,
  Video,
  Layers,
  Code2,
  Sparkles,
};

export default function Timeline() {
  return (
    <section id="timeline" className="py-24 px-4 md:px-8 relative overflow-hidden bg-[#050505]/10">
      
      {/* Dynamic Background visual aids */}
      <div className="absolute left-[-10%] top-[30%] w-[350px] h-[350px] rounded-full bg-blue-500/[0.02] blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        
        {/* Section Heading */}
        <div className="mb-18 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-[10px] font-mono font-bold tracking-widest text-blue-400 uppercase">
              05 / CHRONICLE TIMELINE
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight uppercase">
            Creative Evolution<span className="text-blue-500 font-sans">.</span>
          </h2>
          <p className="text-slate-400 font-mono text-xs md:text-sm mt-3 max-w-xl mx-auto font-medium tracking-wide">
            A linear progression charting self-taught artistic expression merging into standard computer applications.
          </p>
        </div>

        {/* Timeline Path Architecture */}
        <div className="relative border-l border-white/10 md:ml-32 py-4 space-y-12">
          
          {JOURNEY.map((milestone, idx) => {
            const IconComponent = iconMap[milestone.icon] || Terminal;
            return (
              <motion.div
                key={milestone.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: idx * 0.05 }}
                className="relative pl-8 md:pl-12 group"
              >
                {/* Outlined Pointer Ring and Bubble */}
                <div className="absolute left-0 -translate-x-[50%] top-1.5 w-7 h-7 rounded-full bg-[#050505] border border-white/20 flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-115 text-blue-400">
                  <IconComponent className="w-3.5 h-3.5" />
                </div>

                {/* Sub-Header Column Offset for wide screens */}
                <div className="md:absolute md:left-[-150px] md:top-1.5 w-[120px] text-left md:text-right font-mono mb-2 md:mb-0">
                  <span className="text-base font-extrabold text-white tracking-tighter block">
                    {milestone.year}
                  </span>
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block mt-0.5">
                    INDEX_ID j{idx + 1}
                  </span>
                </div>

                {/* Narrative Description Card */}
                <div className="rounded-3xl bg-white/[0.03] border border-white/10 shadow-md group-hover:border-blue-500/30 p-6 md:p-8 backdrop-blur-md transition-all duration-300 relative overflow-hidden">
                  
                  {/* Neon Glow Light Highlight */}
                  <div className="absolute top-0 left-0 w-[2px] h-full bg-gradient-to-b from-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <h3 className="text-lg md:text-xl font-bold font-sans text-white tracking-tight">
                    {milestone.title}
                  </h3>
                  <span className="font-mono text-xs text-blue-400 font-semibold uppercase tracking-wider block mt-1.5 mb-3.5">
                    {milestone.subtitle}
                  </span>
                  <p className="text-xs md:text-sm text-slate-350 font-normal leading-relaxed">
                    {milestone.description}
                  </p>

                </div>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
