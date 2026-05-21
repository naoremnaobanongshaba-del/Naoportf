import { motion } from 'motion/react';
import { 
  Palette, Video, Film, Sparkles, Zap, Fingerprint, 
  Layers, MonitorSmartphone, Database, Check, Tv 
} from 'lucide-react';
import { SERVICES } from '../data';

const iconMap: { [key: string]: any } = {
  Palette,
  Video,
  Film,
  Sparkles,
  Zap,
  Fingerprint,
  Layers,
  MonitorSmartphone,
  Database,
  Tv,
};

export default function Services() {
  return (
    <section id="services" className="py-24 px-4 md:px-8 relative overflow-hidden bg-[#050505]/10">
      
      {/* Background glowing gradients */}
      <div className="absolute right-[-15%] bottom-[15%] w-[400px] h-[400px] rounded-full bg-blue-500/[0.02] blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-[10px] font-mono font-bold tracking-widest text-blue-400 uppercase">
              03 / CAPABILITIES RANGE
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight uppercase">
            Comprehensive Offerings<span className="text-blue-500 font-sans">.</span>
          </h2>
          <p className="text-slate-400 font-mono text-xs md:text-sm mt-3 max-w-xl mx-auto font-medium tracking-wide">
            High-tier artistic creation combined with robust software systems to empower modern businesses.
          </p>
        </div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {SERVICES.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Sparkles;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="relative group rounded-3xl bg-white/[0.03] border border-white/10 hover:border-blue-500/35 p-6 backdrop-blur-md transition-all duration-500 flex flex-col justify-between overflow-hidden hover:shadow-xl hover:shadow-blue-500/[0.02]"
              >
                {/* Visual Glass Edge Light Highlight */}
                <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Service Header */}
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#050505] border border-white/10 flex items-center justify-center text-slate-300 group-hover:text-blue-400 group-hover:scale-105 transition-all duration-300 mb-5 shadow-inner">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  
                  <h3 className="text-xl font-bold font-sans text-white tracking-tight mb-3 group-hover:text-blue-300 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-xs md:text-sm text-slate-400 font-normal leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Specific features deliverables list */}
                <div className="border-t border-white/10 pt-5 mt-auto">
                  <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider block mb-3">
                    DELIVERABLES INCLUDE
                  </span>
                  <ul className="space-y-2.5">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                        <Check className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
