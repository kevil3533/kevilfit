import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const items = [
  {
    id: 1,
    title: "PERFORMANCE",
    subtitle: "Apparel",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop", 
    colSpan: "md:col-span-2",
    link: "/apparel"
  },
  {
    id: 2,
    title: "ESSENTIALS",
    subtitle: "Gear",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070&auto=format&fit=crop",
    colSpan: "md:col-span-1",
    link: "/gear"
  },
  {
    id: 3,
    title: "SUPPLEMENTS",
    subtitle: "Fuel",
    image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?q=80&w=2070&auto=format&fit=crop",
    colSpan: "md:col-span-1",
    link: "/gear"
  },
  {
    id: 4,
    title: "PROGRAMS",
    subtitle: "Training",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
    colSpan: "md:col-span-2",
    link: "/training"
  }
];

const FeaturedSection = () => {
  return (
    <section className="bg-[#050505] py-32 px-4 md:px-8 relative z-20">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20 border-b border-white/10 pb-10"
        >
          <h2 className="text-6xl md:text-9xl font-black text-white italic tracking-tighter leading-none">
            THE ARSENAL
          </h2>
          <div className="flex items-center gap-4 mt-4">
            <div className="h-[1px] w-12 bg-stone-700" />
            <p className="text-stone-500 uppercase tracking-[0.3em] text-xs font-bold">
              Select your discipline
            </p>
          </div>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {items.map((item, index) => (
            <Link to={item.link} key={item.id} className={item.colSpan}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="group relative h-[400px] md:h-[550px] overflow-hidden rounded-[2.5rem] bg-neutral-900 cursor-pointer"
              >
                {/* Background Image with Zoom Effect */}
                <div className="absolute inset-0 w-full h-full overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-60 group-hover:opacity-40 grayscale group-hover:grayscale-0"
                  />
                </div>

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 p-10 w-full">
                  <div className="overflow-hidden">
                    <p className="text-stone-400 text-xs font-bold tracking-[0.3em] uppercase mb-3 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                      {item.subtitle}
                    </p>
                  </div>
                  <div className="flex items-end justify-between">
                    <h3 className="text-4xl md:text-6xl font-black text-white italic tracking-tighter leading-none">
                      {item.title}
                    </h3>
                    <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center opacity-0 -rotate-45 group-hover:opacity-100 group-hover:rotate-0 transition-all duration-500 shadow-xl">
                      <ArrowUpRight size={28} className="text-black" />
                    </div>
                  </div>
                </div>

                {/* Corner Border Decoration */}
                <div className="absolute top-8 right-8 w-12 h-12 border-t-2 border-r-2 border-white/0 group-hover:border-white/40 transition-all duration-500 rounded-tr-xl" />
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;