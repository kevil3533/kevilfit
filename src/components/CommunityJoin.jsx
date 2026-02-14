import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';

const Marquee = ({ text }) => {
  return (
    <div className="flex overflow-hidden whitespace-nowrap py-4 bg-white text-black select-none">
      <motion.div 
        initial={{ x: 0 }}
        animate={{ x: "-50%" }}
        transition={{ 
          repeat: Infinity, 
          ease: "linear", 
          duration: 10 
        }}
        className="flex gap-10"
      >
        {[...Array(4)].map((_, i) => (
          <span key={i} className="text-8xl md:text-[10rem] font-black italic tracking-tighter">
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

const CommunityJoin = () => {
  return (
    <section className="relative py-20 bg-[#050505] overflow-hidden">
      
      {/* 1. Background Gradient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-stone-800/30 blur-[120px] rounded-full pointer-events-none" />

      {/* 2. Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
        >
            <Mail className="w-12 h-12 text-white mx-auto mb-6" strokeWidth={1} />
            <h2 className="text-4xl md:text-7xl font-black text-white italic tracking-tighter mb-6">
              JOIN THE <span className="text-stone-500">CULT</span>
            </h2>
            <p className="text-stone-400 text-lg mb-10 max-w-lg mx-auto leading-relaxed">
              Unlock early access to drops, exclusive training programs, and community events. No spam, just gains.
            </p>

            {/* Input Field */}
            <form className="flex flex-col md:flex-row items-center gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="ENTER YOUR EMAIL" 
                className="w-full bg-transparent border-b border-stone-700 py-3 text-center md:text-left text-white placeholder-stone-600 focus:outline-none focus:border-white transition-colors uppercase tracking-widest font-bold text-sm"
              />
              <button className="w-full md:w-auto bg-white text-black px-8 py-3 rounded-full font-black italic uppercase tracking-tighter hover:bg-stone-300 transition-colors flex items-center justify-center gap-2">
                Join <ArrowRight size={16} />
              </button>
            </form>
        </motion.div>
      </div>

      {/* 3. The Infinite Marquee */}
<div className="mt-20 -rotate-2 scale-110 opacity-80 mix-blend-soft-light pointer-events-none">
  <Marquee text=" • NO EXCUSES • DOMINATE • EVOLVE " />
</div>
      
    </section>
  );
};

export default CommunityJoin; 