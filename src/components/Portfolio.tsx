import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github, Eye, X, Terminal, Sparkles, Code, Play } from 'lucide-react';
import { PROJECTS } from '../data';
import { Project } from '../types';

const FILTERS = [
  'All',
  'Graphic Designs',
  'Video Projects',
  'Motion Graphics',
  'Websites',
  'Branding Projects',
  'UI/UX Concepts',
] as const;

export default function Portfolio() {
  const [selectedFilter, setSelectedFilter] = useState<typeof FILTERS[number]>('All');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const [modalFeedback, setModalFeedback] = useState<string | null>(null);

  // Filter project array based on selected tab category mapping
  const filteredProjects = PROJECTS.filter((project) => {
    if (selectedFilter === 'All') return true;
    if (selectedFilter === 'Graphic Designs' && project.category === 'Graphic Design') return true;
    if (selectedFilter === 'Video Projects' && project.category === 'Video Projects') return true;
    if (selectedFilter === 'Motion Graphics' && project.category === 'Motion Graphics') return true;
    if (selectedFilter === 'Websites' && project.category === 'Websites') return true;
    if (selectedFilter === 'Branding Projects' && project.category === 'Branding Projects') return true;
    if (selectedFilter === 'UI/UX Concepts' && project.category === 'UI/UX Concepts') return true;
    return false;
  });

  return (
    <section id="portfolio" className="py-24 px-4 md:px-8 relative overflow-hidden">
      
      {/* Aesthetic Light Blobs */}
      <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] rounded-full bg-blue-600/[0.02] blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="mb-14 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-[10px] font-mono font-bold tracking-widest text-blue-400 uppercase">
              04 / WORKS GALLERIES
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight uppercase">
            Creative Showcase<span className="text-blue-500 font-sans">.</span>
          </h2>
          <p className="text-slate-400 font-mono text-xs md:text-sm mt-3 max-w-xl mx-auto font-medium tracking-wide">
            Filtering bespoke vector graphics, post production teasers, responsive interactive wires, and production apps.
          </p>
        </div>

        {/* Filter Navigation Bar */}
        <div className="flex justify-center items-center gap-2 mb-12 overflow-x-auto pb-4 scrollbar-none max-w-full px-2">
          <div className="flex items-center gap-2 bg-white/[0.03] border border-white/10 p-1.5 rounded-full backdrop-blur-md shrink-0">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`relative px-4 py-2 rounded-full font-mono text-[10px] md:text-xs font-bold tracking-widest uppercase transition-all duration-350 cursor-pointer shrink-0 ${
                  selectedFilter === filter 
                    ? 'text-white' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span className="relative z-10">{filter}</span>
                {selectedFilter === filter && (
                  <motion.div
                    layoutId="activeFilterTab"
                    className="absolute inset-0 rounded-full bg-white/[0.05] border border-white/20 shadow-inner"
                    transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Works Grid deck */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 justify-items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.45 }}
                className="group rounded-3xl bg-white/[0.03] border border-white/10 hover:border-blue-500/30 p-4 backdrop-blur-md hover:scale-[1.01] transition-all duration-500 overflow-hidden flex flex-col justify-between"
              >
                
                {/* Embedded Cinematic Thumbnail */}
                <div className="relative aspect-video w-full rounded-2xl overflow-hidden mb-5 bg-[#050505] border border-white/10">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-700 object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 pointer-events-none" />
                  
                  {/* Absolute Badge Category */}
                  <div className="absolute top-3 left-3 flex gap-1.5 items-center bg-[#050505]/95 backdrop-blur-md border border-white/10 px-2.5 py-1 rounded-lg text-slate-350 font-mono text-[9px] font-bold uppercase tracking-wider">
                    {project.category === 'Motion Graphics' ? 'VFX & MOTION' : project.category}
                  </div>

                  {/* Absolute hover interactive HUD overlay */}
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-3">
                    <button
                      onClick={() => setActiveModalProject(project)}
                      className="w-11 h-11 rounded-full bg-blue-600 hover:bg-blue-550 text-white flex items-center justify-center hover:scale-110 active:scale-95 transition-transform cursor-pointer shadow-lg shadow-black/40"
                      title="Inspect Specifications"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Information Header Block */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold font-sans text-white tracking-tight group-hover:text-blue-400 transition-colors mb-2">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-400 font-normal leading-relaxed line-clamp-2 mb-4">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    {/* Technology Badge Pills */}
                    <div className="flex flex-wrap items-center gap-1.5 mb-5 pb-4 border-b border-white/10 mt-auto">
                      {project.techs.slice(0, 3).map((tech) => (
                        <span 
                          key={tech} 
                          className="px-2.5 py-0.5 rounded bg-[#050505] border border-white/5 text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techs.length > 3 && (
                        <span className="text-[10px] font-mono text-slate-500 font-semibold tracking-wide">
                          +{project.techs.length - 3} more
                        </span>
                      )}
                    </div>

                    {/* Footer live trigger button */}
                    <button
                      onClick={() => {
                        setModalFeedback(null);
                        setActiveModalProject(project);
                      }}
                      className="w-full flex items-center justify-center gap-2 font-mono text-xs font-bold py-2.5 rounded-full border border-white/10 hover:border-blue-400 hover:bg-blue-600 text-slate-300 hover:text-white transition-all duration-300 cursor-pointer active:scale-98"
                    >
                      <span>INSPECT SPECS</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Cinematic Modal HUD overlay window */}
      <AnimatePresence>
        {activeModalProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Modal Backdrop overlay blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setActiveModalProject(null);
                setModalFeedback(null);
              }}
              className="absolute inset-0 bg-black/90 backdrop-blur-md cursor-pointer pointer-events-auto"
            />

            {/* Modal Body Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 25 }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              className="relative w-full max-w-2xl rounded-3xl bg-[#050505] border border-white/10 shadow-2xl p-5 md:p-8 overflow-hidden z-10 max-h-[90vh] overflow-y-auto"
            >
              {/* Glowing Corner lines */}
              <div className="absolute top-0 right-0 w-12 h-12 border-t border-r border-blue-500/30 rounded-tr-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-12 h-12 border-b border-l border-indigo-500/30 rounded-bl-3xl pointer-events-none" />

              {/* Close Button */}
              <button
                onClick={() => {
                  setActiveModalProject(null);
                  setModalFeedback(null);
                }}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-400 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Project Header Tag */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-[10px] font-mono text-slate-300 uppercase tracking-widest font-bold">
                  PROJECT SPECIFICATIONS INDEX
                </span>
              </div>

              {/* Spectacular visual image preview */}
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden mb-6 border border-white/10 bg-[#050505]">
                <img
                  src={activeModalProject.thumbnail}
                  alt={activeModalProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
              </div>

              {/* Title & Classification */}
              <div className="mb-4">
                <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight font-display uppercase">
                  {activeModalProject.title}
                </h3>
                <span className="font-mono text-xs text-blue-400 font-bold tracking-widest uppercase block mt-1.5">
                  CLASSIFICATION // {activeModalProject.category}
                </span>
              </div>

              {/* Core Description block */}
              <p className="text-slate-300 text-xs md:text-sm leading-relaxed mb-6 font-normal">
                {activeModalProject.description}
              </p>

              {/* Integrated Tech stack */}
              <div className="mb-8">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold block mb-2.5">
                  DEPLOYED TECHNOLOGIES & TOOLS
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {activeModalProject.techs.map((tech) => (
                    <span 
                      key={tech} 
                      className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[10px] font-mono font-bold text-slate-300 uppercase tracking-wider"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Dynamic feedback banner under the action triggers instead of raw window.alert */}
              {modalFeedback && (
                <div className="mb-6 p-4 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-300 font-mono text-xs text-center animate-fadeIn">
                  {modalFeedback}
                </div>
              )}

              {/* Actions Footer */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-5 border-t border-white/10">
                <button
                  onClick={() => setModalFeedback(`Launching live preview instance for "${activeModalProject.title}" sandbox...`)}
                  className="w-full sm:w-auto relative group overflow-hidden bg-blue-600 hover:bg-blue-500 text-white font-bold font-display text-xs tracking-widest uppercase px-6 py-3.5 rounded-full flex items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer shadow-lg shadow-blue-500/20"
                >
                  <Eye className="w-4 h-4" />
                  <span>LAUNCH INSTANT PREVIEW</span>
                </button>
                <button
                  onClick={() => setModalFeedback(`Opening repository package database for "${activeModalProject.title}"...`)}
                  className="w-full sm:w-auto font-bold font-display text-slate-300 hover:text-white bg-white/5 border border-white/10 hover:bg-white/10 text-xs tracking-widest uppercase px-6 py-3.5 rounded-full flex items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer"
                >
                  <Github className="w-4 h-4 text-slate-450" />
                  <span>VIEW REPOSITORY</span>
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
