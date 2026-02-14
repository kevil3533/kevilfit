import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, Zap, Crosshair, Activity, X, CheckCircle2, ChevronRight } from 'lucide-react';

// --- SUB-COMPONENT: TRIAL MODAL ---
const TrialModal = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // Auto-close after 2 seconds on success
    setTimeout(() => {
      onClose();
      setSubmitted(false);
    }, 2500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-md"
          />
          
          {/* Modal Content */}
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-md bg-stone-900 border border-white/10 p-8 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)]"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-stone-500 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>

            {!submitted ? (
              <>
                <div className="text-center">
                  <div className="inline-block px-3 py-1 bg-red-600/10 border border-red-600/20 rounded-full mb-4">
                    <span className="text-red-500 text-[10px] font-black tracking-widest uppercase">Unauthorized Access Detected</span>
                  </div>
                  <h3 className="text-3xl font-black text-white italic mb-2 tracking-tighter uppercase">Initiate Protocol</h3>
                  <p className="text-stone-400 text-sm mb-8">Deploying your 7-day elite training environment.</p>
                </div>

                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div>
                    <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-1 ml-1">Assigned Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="E.G. BRUCE WAYNE"
                      className="w-full bg-stone-800/50 border border-stone-700 p-4 text-white focus:outline-none focus:border-red-600 transition-colors placeholder:text-stone-600 font-mono text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-1 ml-1">Secure Email</label>
                    <input 
                      required
                      type="email" 
                      placeholder="OPERATIVE@PROTOCOL.COM"
                      className="w-full bg-stone-800/50 border border-stone-700 p-4 text-white focus:outline-none focus:border-red-600 transition-colors placeholder:text-stone-600 font-mono text-sm"
                    />
                  </div>

                  <div className="pt-4">
                    <button 
                      type="submit"
                      className="group w-full bg-white text-black font-black uppercase tracking-widest py-4 hover:bg-red-600 hover:text-white transition-all duration-300 flex items-center justify-center gap-2 skew-x-[-6deg]"
                    >
                      <span className="skew-x-[6deg] flex items-center gap-2">
                        Deploy System <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                      </span>
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }} 
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center"
              >
                <div className="w-20 h-20 bg-green-500/20 border border-green-500/50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="text-green-500" size={40} />
                </div>
                <h3 className="text-2xl font-black text-white italic mb-2 tracking-tighter">ACCESS GRANTED</h3>
                <p className="text-stone-400 text-sm">Welcome to the Protocol. Check your secure inbox.</p>
              </motion.div>
            )}

            <p className="mt-8 text-center text-[9px] text-stone-600 uppercase tracking-[0.2em] font-bold">
              Secure Connection Established // 256-bit Encryption
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

// --- MAIN COMPONENT: TRAINING SECTION ---
const TrainingSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const features = [
    {
      icon: <Zap size={20} />,
      title: "HYPERTROPHY",
      desc: "Science-based volume cycles."
    },
    {
      icon: <Crosshair size={20} />,
      title: "PRECISION MACROS",
      desc: "Fuel your engine, don't just fill it."
    },
    {
      icon: <Activity size={20} />,
      title: "DAILY METRICS",
      desc: "Track every rep, every set, every failure."
    }
  ];

  return (
    <section className="bg-[#050505] py-24 relative overflow-hidden border-t border-white/5 font-sans">
      
      {/* Background Grid Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-16 md:gap-24">
        
        {/* LEFT: Content */}
        <div className="w-full md:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
                    <span className="text-red-500 font-mono text-xs font-bold tracking-[0.3em]">SYSTEM ONLINE</span>
                </div>

                <h2 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter mb-6">
                    THE <span className="text-stone-600">PROTOCOL</span>
                </h2>
                
                <p className="text-stone-400 text-lg leading-relaxed mb-10 border-l-2 border-stone-800 pl-6 max-w-lg">
                    Gear is just the armor. The Protocol is the weapon. Access 500+ elite workouts, custom nutrition plans, and a community that refuses to quit.
                </p>

                <div className="grid gap-6 mb-10">
                    {features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-4 group cursor-default">
                            <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all duration-300">
                                {feature.icon}
                            </div>
                            <div>
                                <h4 className="text-white font-bold tracking-wider text-sm">{feature.title}</h4>
                                <p className="text-stone-500 text-xs uppercase tracking-widest">{feature.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="bg-white text-black font-black uppercase tracking-widest px-10 py-5 hover:bg-red-600 hover:text-white transition-all duration-300 skew-x-[-10deg] shadow-[0_0_20px_rgba(255,255,255,0.1)] active:scale-95"
                >
                    <span className="skew-x-[10deg] inline-block">Start 7-Day Trial</span>
                </button>
            </motion.div>
        </div>

        {/* RIGHT: Visual / Phone Mockup */}
        <div className="w-full md:w-1/2 relative h-[600px] flex items-center justify-center">
             <div className="absolute w-[400px] h-[400px] bg-red-900/10 blur-[100px] rounded-full" />
             
             <motion.div 
               initial={{ opacity: 0, scale: 0.8 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className="relative z-10 w-[300px] h-[580px] bg-neutral-900 rounded-[3rem] border-[10px] border-neutral-800 shadow-2xl overflow-hidden"
             >
                <div className="relative w-full h-full">
                    <img 
                        src="https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=2069&auto=format&fit=crop" 
                        alt="App Interface" 
                        className="w-full h-full object-cover grayscale opacity-40"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                    
                    <div className="absolute bottom-8 left-6 right-6">
                        <div className="bg-white/5 backdrop-blur-xl p-4 rounded-2xl border border-white/10 mb-4">
                            <div className="flex justify-between items-end mb-2">
                                <span className="text-stone-400 text-[10px] font-bold uppercase tracking-widest">Intensity Index</span>
                                <span className="text-white text-2xl font-black italic">164 <span className="text-[10px] text-red-500 not-italic font-bold ml-1">BPM</span></span>
                            </div>
                            <div className="w-full h-1 bg-stone-800 rounded-full overflow-hidden">
                                <motion.div 
                                  initial={{ width: 0 }}
                                  whileInView={{ width: '80%' }}
                                  transition={{ duration: 2, delay: 0.5 }}
                                  className="h-full bg-red-600" 
                                />
                            </div>
                        </div>
                        
                        <div className="flex gap-2">
                            <div className="bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex-1 text-center">
                                <div className="text-stone-500 text-[10px] font-bold uppercase mb-1">Cals Burned</div>
                                <div className="text-white font-black tracking-tight">420.8</div>
                            </div>
                            <div className="bg-white text-black p-4 rounded-2xl flex-1 text-center">
                                <div className="text-black/60 text-[10px] font-bold uppercase mb-1">Time</div>
                                <div className="text-black font-black">45:00</div>
                            </div>
                        </div>
                    </div>
                </div>
             </motion.div>

             {/* Animated Badges */}
             <motion.div 
               animate={{ y: [0, -15, 0] }}
               transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
               className="absolute top-20 -right-4 bg-stone-900/90 backdrop-blur border border-stone-700 p-4 rounded-xl shadow-2xl z-20"
             >
                 <Smartphone className="text-red-500 mb-2" size={20} />
                 <p className="text-white text-[10px] font-black uppercase tracking-widest">Protocol Sync</p>
                 <p className="text-stone-500 text-[9px] font-mono">ENCRYPTED</p>
             </motion.div>

             <motion.div 
               animate={{ y: [0, 15, 0] }}
               transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
               className="absolute bottom-40 -left-6 bg-stone-900/90 backdrop-blur border border-stone-700 p-4 rounded-xl shadow-2xl z-20"
             >
                 <div className="flex items-center gap-2 mb-1">
                     <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                     <p className="text-white text-[10px] font-black uppercase tracking-widest">Live Link</p>
                 </div>
                 <p className="text-stone-400 text-[9px] font-mono tracking-tighter">1,204 OPS ACTIVE</p>
             </motion.div>
        </div>

      </div>

      <TrialModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};

export default TrainingSection;