import React from 'react';
import { motion } from 'framer-motion';

const Marquee = () => {
  // The text that repeats infinitely
  const text = "ENGINEERED FOR PAIN  •  WORLDWIDE SHIPPING  •  LIMITED DROPS  •  JOIN THE CULT  •  NO EXCUSES  •  ";
  
  // Duplicating the content enough times to ensure smooth looping
  const marqueeContent = Array(4).fill(text).join("");

  return (
    <div className="bg-red-600 py-3 overflow-hidden flex relative z-30 border-y border-red-500">
      {/* Texture Overlay */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20" />
      
      <motion.div 
        className="flex whitespace-nowrap"
        initial={{ x: 0 }}
        animate={{ x: "-50%" }}
        transition={{ 
          repeat: Infinity, 
          ease: "linear", 
          duration: 30 // Adjust speed here (higher = slower)
        }}
      >
        <span className="text-black font-black italic text-lg md:text-xl tracking-widest uppercase px-4">
            {marqueeContent}
        </span>
      </motion.div>
    </div>
  );
};

export default Marquee;