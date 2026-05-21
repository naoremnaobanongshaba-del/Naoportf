import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, Github, Linkedin, Send, Terminal, 
  Check, Globe, Briefcase, FileText, UserPlus 
} from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    details: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.details) {
      alert("Please fill in all security parameter lines.");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate high-tech encryption sequence
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 2000);
  };

  const handleResetForm = () => {
    setFormData({ name: '', email: '', details: '' });
    setIsSubmitted(false);
  };

  return (
    <section id="contact" className="py-24 px-4 md:px-8 relative overflow-hidden">
      
      {/* Decorative cyber bloom sphere */}
      <div className="absolute left-[20%] bottom-[10%] w-[380px] h-[380px] rounded-full bg-blue-600/[0.02] blur-[110px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        
        {/* Section Heading */}
        <div className="mb-16 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-[10px] font-mono font-bold tracking-widest text-blue-400 uppercase">
              07 / INITIATE TRADING
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight uppercase">
            Transmit Inquiry<span className="text-blue-500 font-sans">.</span>
          </h2>
          <p className="text-slate-400 font-mono text-xs md:text-sm mt-3 max-w-xl font-medium tracking-wide">
            Launch creative inquiries, project requests, or collaborative corporate assignments directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Column Left: Contact Grid Channels */}
          <div className="lg:col-span-10 xl:col-span-5 flex flex-col justify-between gap-6 md:gap-8">
            
            <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-6 md:p-8 backdrop-blur-md flex-1">
              <h3 className="text-lg md:text-xl font-bold font-sans text-white tracking-tight mb-4 flex items-center gap-2">
                <Globe className="w-5 h-5 text-blue-400" />
                Connection Grid
              </h3>
              <p className="text-xs md:text-sm text-slate-450 leading-relaxed font-normal mb-8 text-slate-300">
                Based out of modern India. Deployed for immediate freelance/remote creative contracts, post production video grading, responsive tech, or complex visual packages.
              </p>

              {/* Personal channels info list */}
              <div className="space-y-4 font-mono text-xs">
                
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-blue-500/30 transition-all group">
                  <div className="w-9 h-9 rounded-lg bg-[#050505] border border-white/10 flex items-center justify-center text-slate-400 group-hover:text-blue-400 transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-550 font-bold uppercase tracking-wider block text-slate-500">EMAIL CHANNEL</span>
                    <a href="mailto:naoba_n23@mtu.ac.in" className="text-white hover:text-blue-400 font-bold tracking-wide transition-colors">
                      naoba_n23@mtu.ac.in
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-blue-500/30 transition-all group">
                  <div className="w-9 h-9 rounded-lg bg-[#050505] border border-white/10 flex items-center justify-center text-slate-400 group-hover:text-blue-400 transition-colors">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-550 font-bold uppercase tracking-wider block text-slate-500">ASSIGNMENT DIRECTORY</span>
                    <span className="text-slate-300 font-bold tracking-wide">
                      Freelance & Contract Open
                    </span>
                  </div>
                </div>

              </div>

              {/* Social Channels Link Grid */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <span className="text-[9px] font-mono text-slate-500 font-bold uppercase tracking-widest block mb-4">
                  CRYPTOGRAPHIC PUBLIC DIRECTORIES
                </span>
                <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                  
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 border border-white/10 hover:border-blue-500/45 text-slate-450 hover:text-white transition-all duration-300 pointer-events-auto"
                  >
                    <Github className="w-4 h-4 text-slate-400" />
                    <span className="font-bold text-[10px] tracking-widest uppercase">GITHUB</span>
                  </a>

                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 border border-white/10 hover:border-blue-500/45 text-slate-455 hover:text-white transition-all duration-300 pointer-events-auto"
                  >
                    <Linkedin className="w-4 h-4 text-slate-400" />
                    <span className="font-bold text-[10px] tracking-widest uppercase">LINKEDIN</span>
                  </a>

                  <a
                    href="https://behance.net"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 border border-white/10 hover:border-blue-500/45 text-slate-455 hover:text-white transition-all duration-300 pointer-events-auto"
                  >
                    <Globe className="w-4 h-4 text-slate-400" />
                    <span className="font-bold text-[10px] tracking-widest uppercase">BEHANCE</span>
                  </a>

                  <a
                    href="https://dribbble.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 border border-white/10 hover:border-blue-500/45 text-slate-455 hover:text-white transition-all duration-300 pointer-events-auto"
                  >
                    <FileText className="w-4 h-4 text-slate-400" />
                    <span className="font-bold text-[10px] tracking-widest uppercase">DRIBBBLE</span>
                  </a>

                </div>
              </div>

            </div>

          </div>

          {/* Column Right: Interactive Holographic Form / Terminal Screen */}
          {/* Column Right: Interactive Holographic Form / Terminal Screen */}
          <div className="lg:col-span-12 xl:col-span-7">
            <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-6 md:p-8 backdrop-blur-md relative h-full flex flex-col justify-center min-h-[450px]">
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  /* Standard high contrast input form */
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono font-bold tracking-widest text-slate-500 uppercase flex items-center gap-1.5">
                        <Terminal className="w-3.5 h-3.5 text-blue-500" />
                        01 / SENDER_NAME INDEX:
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="i.e. Agent Vance"
                        className="w-full bg-[#050505] border border-white/10 focus:border-blue-500/40 rounded-xl px-4 py-3.5 text-xs text-white placeholder-slate-650 font-mono focus:outline-none transition-all"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono font-bold tracking-widest text-slate-500 uppercase flex items-center gap-1.5">
                        <Terminal className="w-3.5 h-3.5 text-blue-500" />
                        02 / SENDER_EMAIL CHANNELS:
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="i.e. sarah@vanguard.org"
                        className="w-full bg-[#050505] border border-white/10 focus:border-blue-500/40 rounded-xl px-4 py-3.5 text-xs text-white placeholder-slate-650 font-mono focus:outline-none transition-all"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono font-bold tracking-widest text-slate-500 uppercase flex items-center gap-1.5">
                        <Terminal className="w-3.5 h-3.5 text-blue-500" />
                        03 / ASSIGNMENT DETAILS SPECS:
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={formData.details}
                        onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                        placeholder="Outline the full cinematic visual or technical full-stack details..."
                        className="w-full bg-[#050505] border border-white/10 focus:border-blue-500/40 rounded-xl px-4 py-3.5 text-xs text-white placeholder-slate-650 font-mono focus:outline-none transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full relative group overflow-hidden bg-blue-600 hover:bg-blue-500 text-white font-bold font-mono text-xs tracking-widest uppercase py-4 rounded-full flex items-center justify-center gap-2 transition-all active:scale-98 cursor-pointer shadow-lg shadow-blue-500/20"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-400"></span>
                          </span>
                          <span>ESTABLISHING SECURE CRYPTOGRAPHIC NODE...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          <span>TRANSMIT SECURITY DETAILS</span>
                        </>
                      )}
                    </button>

                  </motion.form>
                ) : (
                  /* High tech futuristic terminal response */
                  <motion.div
                    key="receipt-terminal"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="font-mono text-xs text-blue-400 space-y-4 bg-[#050505] border border-blue-500/20 rounded-2xl p-6 shadow-2xl"
                  >
                    <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-2">
                      <div className="flex items-center gap-2">
                        <Terminal className="w-4 h-4 text-blue-400 animate-pulse" />
                        <span className="font-extrabold tracking-wider">NODE STATUS: ACTIVE</span>
                      </div>
                      <div className="w-2.5 h-2.5 rounded-full bg-blue-550 animate-ping" />
                    </div>

                    <p className="text-white font-semibold">
                      &gt;&gt; SECURE TRANSMISSION COMPLETED SUCCESSFULLY.
                    </p>

                    <div className="space-y-1.5 pl-4 border-l border-blue-550/30 text-slate-350">
                      <p><span className="text-blue-450 font-bold">METADATA_HEADER:</span> SECURE_ENVELOPE_Z7</p>
                      <p><span className="text-blue-450 font-bold">REGISTRY_NAME:</span> {formData.name}</p>
                      <p><span className="text-blue-450 font-bold">ROUTE_CHANNEL:</span> {formData.email}</p>
                      <p><span className="text-blue-450 font-bold">TIME_STAMPUTC:</span> {new Date().toISOString()}</p>
                    </div>

                    <div className="rounded bg-blue-950/20 border border-blue-900/40 p-4 font-sans text-slate-300 italic leading-relaxed">
                      &ldquo;The message has been securely relayed. I will inspect these parameters thoroughly and reconnect along your email channel within 24 hours.&rdquo;
                    </div>

                    <div className="pt-4 border-t border-white/10 flex gap-2">
                      <button
                        onClick={handleResetForm}
                        className="px-4 py-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/40 text-[10px] font-bold rounded-lg cursor-pointer transition-all active:scale-95 flex items-center gap-1.5"
                      >
                        <UserPlus className="w-3.5 h-3.5" />
                        <span>RE-OPEN NODE</span>
                      </button>
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
