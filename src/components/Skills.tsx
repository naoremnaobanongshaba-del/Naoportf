import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Palette, Video, Film, Sparkles, Zap, Fingerprint, 
  Layout, Layers, Code2, Cpu, MonitorSmartphone, Database 
} from 'lucide-react';
import { SKILLS } from '../data';
import { Skill } from '../types';

// Anchor mapper for Lucide Icons
const iconMap: { [key: string]: any } = {
  Palette,
  Video,
  Film,
  Sparkles,
  Zap,
  Fingerprint,
  Layout,
  Layers,
  Code2,
  Cpu,
  MonitorSmartphone,
  Database,
};

export default function Skills() {
  const [selectedFilter, setSelectedFilter] = useState<'All' | 'Design & VFX' | 'UI/UX & Web'>('All');

  const filteredSkills = SKILLS.filter(
    (skill) => selectedFilter === 'All' || skill.category === selectedFilter
  );

  return (
    <section id="skills" className="py-24 px-4 md:px-8 relative overflow-hidden">
      
      {/* Decorative Lights */}
      <div className="absolute left-[5%] bottom-[10%] w-[300px] h-[300px] rounded-full bg-blue-600/[0.03] blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="mb-14 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-[10px] font-mono font-bold tracking-widest text-blue-400 uppercase">
              02 / TECHNICAL ARSENAL
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight uppercase">
            Specialized Toolkit<span className="text-blue-500 font-sans">.</span>
          </h2>
          <p className="text-slate-400 font-mono text-xs md:text-sm mt-3 max-w-xl mx-auto font-medium tracking-wide">
            Dynamic proficiencies across visual production packages and highly performant web runtime stacks.
          </p>
        </div>

        {/* Filter Switcher Tabs */}
        <div className="flex justify-center items-center gap-2.5 mb-12 flex-wrap">
          {(['All', 'Design & VFX', 'UI/UX & Web'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`relative px-5 py-2.5 rounded-full font-mono text-xs font-bold tracking-widest uppercase transition-all duration-305 cursor-pointer ${
                selectedFilter === filter
                  ? 'text-white'
                  : 'text-slate-400 hover:text-white hover:border-white/20'
              } bg-white/[0.03] border border-white/10 backdrop-blur-md`}
            >
              <span className="relative z-10">{filter}</span>
              {selectedFilter === filter && (
                <motion.div
                  layoutId="activeSkillsTab"
                  className="absolute inset-0 rounded-full bg-white/[0.05] border border-white/20 shadow-inner"
                  transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Interactive Skills Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => {
              const IconComponent = iconMap[skill.icon] || Code2;
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.02 }}
                  className="rounded-2xl bg-white/[0.03] border border-white/10 shadow-md p-5 backdrop-blur-md relative group hover:border-blue-500/30 hover:scale-[1.01] transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  {/* Hover Accent Glow */}
                  <div className="absolute -top-10 -right-10 w-24 h-24 bg-gradient-to-tr from-blue-500/5 to-transparent rounded-full blur-xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

                  <div className="flex items-center justify-between mb-4 relative z-10">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#050505] border border-white/10 flex items-center justify-center text-slate-300 group-hover:text-blue-400 transition-colors duration-300">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-sans font-bold text-white tracking-tight">
                          {skill.name}
                        </h4>
                        <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest font-semibold block">
                          {skill.category}
                        </span>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-bold text-blue-400">
                      {skill.level}%
                    </span>
                  </div>

                  {/* High Quality Glow Progress Bar */}
                  <div className="relative w-full h-1.5 bg-[#050505] overflow-hidden rounded-full mb-1 border border-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      style={{
                        background: 'linear-gradient(90deg, #3B82F6, #6366F1)'
                      }}
                      className="absolute top-0 left-0 bottom-0 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.3)]"
                    />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
