import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Philosophy = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);

  const values = [
    {
      title: "PAIN IS FUEL",
      desc: "We don't run from discomfort. We embrace it. It is the forge where iron is tempered and character is built."
    },
    {
      title: "ZERO COMPROMISE",
      desc: "Mediocrity is a disease. We cure it with precision engineering, relentless discipline, and fabric that endures the hell you put it through."
    },
    {
      title: "EARN YOUR STRIPES",
      desc: "Respect isn't given. It's rented, and rent is due every single day. Put in the work when no one is watching."
    }
  ];

  return (
    <section ref={targetRef} className="relative bg-[#050505] text-white py-20">
      
      <div className="flex flex-col md:flex-row max-w-7xl mx-auto px-4 md:px-8">
        
        {/* LEFT: Sticky Image */}
        <div className="w-full md:w-1/2 h-[50vh] md:h-screen sticky top-0 flex items-center justify-center overflow-hidden rounded-3xl mb-10 md:mb-0">
          <div className="relative w-full h-[90%] rounded-3xl overflow-hidden border border-white/10">
            <motion.div 
               style={{ scale }}
               className="w-full h-full"
            >
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/40 z-10" />
                
                <img 
                  src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop" 
                  alt="Athlete Focus"
                  className="w-full h-full object-cover grayscale contrast-125"
                />
            </motion.div>
            
            {/* Floating Label */}
            <div className="absolute bottom-6 left-6 z-20 border border-white/30 backdrop-blur-md px-4 py-2 rounded-full">
               <span className="text-xs font-mono font-bold tracking-widest text-stone-300">FIG 01. THE MINDSET</span>
            </div>
          </div>
        </div>

        {/* RIGHT: Scrolling Text */}
        <div className="w-full md:w-1/2 flex flex-col justify-center px-0 md:px-20 gap-32 md:gap-60 py-20 md:py-40">
          {values.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-4xl md:text-6xl font-black italic tracking-tighter mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-stone-600">
                {item.title}
              </h3>
              <p className="text-stone-400 text-lg md:text-xl leading-relaxed border-l-2 border-stone-800 pl-6">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Philosophy;