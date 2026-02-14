import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, Check, Play, Smartphone, Zap, 
  ChevronRight, X, Apple, PlayCircle, Filter, 
  ArrowLeft 
} from 'lucide-react';
import { Link, useLocation, useParams } from 'react-router-dom';

// --- MOCK DATA ---
export const PROGRAMS = [
  {
    id: 'hypertrophy',
    title: 'Hypertrophy 101',
    category: 'Bodybuilding',
    level: 'Intermediate',
    duration: '12 Weeks',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070&auto=format&fit=crop',
    price: 49.99,
    features: ['4-Day Split', 'Video Library', 'Log Book'],
    description: 'A scientifically backed 12-week protocol designed to maximize muscle protein synthesis.',
    equipment: 'Full Commercial Gym',
    access: 'Lifetime App Access',
    syllabus: [
      { day: 'Day 1', focus: 'Upper Body (Push Bias)' },
      { day: 'Day 2', focus: 'Lower Body (Quad Bias)' },
      { day: 'Day 3', focus: 'Rest / Active Recovery' },
      { day: 'Day 4', focus: 'Upper Body (Pull Bias)' },
      { day: 'Day 5', focus: 'Lower Body (Posterior Chain)' },
      { day: 'Day 6 & 7', focus: 'Rest' },
    ]
  },
  {
    id: 'strength',
    title: 'Strength Blocks',
    category: 'Powerlifting',
    level: 'Advanced',
    duration: '16 Weeks',
    image: 'https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?q=80&w=2070&auto=format&fit=crop',
    price: 59.99,
    features: ['Peaking Block', 'RPE Guide', 'Form Check'],
    description: 'Periodized to perfection. This 16-week cycle takes you through volume accumulation and intensity phases.',
    equipment: 'Barbell, Rack, Plates, Bench',
    access: 'Lifetime App Access',
    syllabus: [
      { day: 'Day 1', focus: 'Squat Heavy / Bench Volume' },
      { day: 'Day 2', focus: 'Deadlift Heavy / Accessories' },
      { day: 'Day 4', focus: 'Bench Heavy / Squat Volume' },
    ]
  },
  {
    id: 'nutrition',
    title: 'Nutrition Guides',
    category: 'Nutrition',
    level: 'All Levels',
    duration: 'Lifetime',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop',
    price: 29.99,
    features: ['Macro Calc', 'Meal Prep', 'Supplement Guide'],
    description: 'Stop guessing your macros. Comprehensive guide for performance versus aesthetics.',
    equipment: 'Kitchen Scale, Tupperware',
    access: 'PDF & Sheets Download',
    syllabus: [
      { day: 'Phase 1', focus: 'Establishing Maintenance' },
      { day: 'Phase 2', focus: 'The Hypertrophy Surplus' },
    ]
  }
];

// --- MODAL COMPONENT ---
const Modal = ({ isOpen, onClose, children, title }) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />
        <motion.div 
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative bg-[#0f0f0f] border border-white/10 w-full max-w-lg rounded-[2rem] overflow-hidden shadow-2xl"
        >
          <div className="p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-black italic uppercase tracking-tighter text-white">{title}</h3>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X size={20} className="text-stone-400" />
              </button>
            </div>
            {children}
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

const TrainingPage = () => {
  const [isAppModalOpen, setAppModalOpen] = useState(false);
  const [isDemoModalOpen, setDemoModalOpen] = useState(false);
  const { pathname } = useLocation();
  const { categoryId } = useParams(); // Get category from URL if it exists

  // Filter logic
  const displayPrograms = categoryId 
    ? PROGRAMS.filter(p => p.category.toLowerCase() === categoryId.toLowerCase())
    : PROGRAMS;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname, categoryId]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-[#050505] min-h-screen text-white pt-32 pb-20 px-4"
    >
      {/* 1. HERO SECTION */}
      <section className="max-w-7xl mx-auto mb-24 text-center">
        <motion.span 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="inline-block px-3 py-1 border border-stone-800 rounded-full text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-6"
        >
          {categoryId ? `Category: ${categoryId}` : "Scientifically Backed"}
        </motion.span>
        <motion.h1 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-6xl md:text-9xl font-black italic uppercase tracking-tighter text-white mb-6"
        >
          {categoryId ? categoryId : "The Protocol"}
        </motion.h1>
        <motion.p 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto text-stone-400 text-lg md:text-xl font-medium"
        >
          {categoryId 
            ? `Specialized ${categoryId} programming designed for specific metabolic and physical adaptations.`
            : "No gimmicks. No shortcuts. Just pure, evidence-based programming designed to reconstruct your physique."
          }
        </motion.p>
      </section>

      {/* 2. PROGRAM GRID */}
      <section className="max-w-7xl mx-auto mb-32">
        <div className="flex items-center justify-between mb-12 border-b border-white/10 pb-4">
          <div className="flex items-center gap-4">
            {categoryId && (
              <Link to="/training" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
                <ArrowLeft size={18} className="text-white" />
              </Link>
            )}
            <h2 className="text-3xl font-black italic uppercase tracking-tighter">
              {categoryId ? `${categoryId} Plans` : "Select Your Path"}
            </h2>
          </div>
          <span className="text-xs font-bold text-stone-500 uppercase tracking-widest hidden md:block">
            {displayPrograms.length} Results Found
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayPrograms.map((program, i) => (
            <Link key={program.id} to={`/training/${program.id}`}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative bg-[#0f0f0f] border border-white/5 rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-300 h-full flex flex-col cursor-pointer"
              >
                <div className="h-64 overflow-hidden relative shrink-0">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] to-transparent z-10" />
                  <img 
                    src={program.image} 
                    alt={program.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute top-4 left-4 z-20">
                    <span className="bg-white text-black text-[10px] font-bold uppercase px-2 py-1 rounded-sm tracking-widest shadow-lg">
                      {program.category}
                    </span>
                  </div>
                </div>

                <div className="p-8 relative z-20 -mt-12 flex flex-col flex-grow">
                  <h3 className="text-3xl font-black italic uppercase tracking-tighter mb-2">{program.title}</h3>
                  <div className="flex items-center gap-4 text-xs font-bold text-stone-500 uppercase tracking-widest mb-6">
                    <span>{program.level}</span>
                    <span className="w-1 h-1 bg-stone-700 rounded-full" />
                    <span>{program.duration}</span>
                  </div>

                  <ul className="space-y-3 mb-8 flex-grow">
                    {program.features.map(feat => (
                      <li key={feat} className="flex items-center gap-3 text-stone-300 text-sm">
                        <Check size={14} className="text-white" />
                        {feat}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/5">
                    <span className="text-2xl font-bold italic text-white">${program.price}</span>
                    <div className="flex items-center gap-2 px-6 py-3 bg-white text-black font-bold uppercase tracking-widest group-hover:bg-stone-200 transition-colors rounded-full text-xs">
                      View Protocol <ArrowRight size={14} />
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>

        {displayPrograms.length === 0 && (
          <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
            <p className="text-stone-500 uppercase tracking-widest font-bold text-sm">No protocols found in this category.</p>
            <Link to="/training" className="text-white underline text-xs mt-4 block">View All Programs</Link>
          </div>
        )}
      </section>

      {/* 3. COACHING APP SHOWCASE */}
      <section className="max-w-7xl mx-auto relative rounded-[3rem] overflow-hidden bg-neutral-900 border border-white/10">
        <div className="absolute inset-0 opacity-20" 
              style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
        />
        
        <div className="flex flex-col md:flex-row items-center relative z-10">
          <div className="w-full md:w-1/2 p-12 md:p-24">
            <div className="flex items-center gap-2 text-stone-400 mb-6">
              <Smartphone size={20} />
              <span className="text-xs font-bold uppercase tracking-widest">Mobile Companion</span>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter mb-6 leading-[0.9]">
              Pocket <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-stone-600">Coach</span>
            </h2>
            
            <p className="text-stone-400 text-lg mb-8 leading-relaxed">
              Track your lifts, visualize your progress, and access your program anywhere. The KEVILFIT App syncs your nutrition and training.
            </p>

            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => setAppModalOpen(true)}
                className="flex items-center gap-2 px-8 py-4 bg-white text-black font-black uppercase tracking-widest hover:bg-stone-200 transition-all rounded-full text-sm"
              >
                  Get The App
              </button>
              <button 
                onClick={() => setDemoModalOpen(true)}
                className="flex items-center gap-2 px-8 py-4 border border-white/20 text-white font-black uppercase tracking-widest hover:bg-white/5 transition-all rounded-full text-sm"
              >
                  <Play size={16} fill="white" /> Demo
              </button>
            </div>
          </div>

          <div className="w-full md:w-1/2 h-[500px] md:h-[700px] relative flex items-center justify-center bg-gradient-to-b from-transparent to-black/50">
            <motion.div 
                initial={{ y: 100, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="w-[280px] h-[580px] bg-black border-[8px] border-stone-800 rounded-[3rem] shadow-2xl relative overflow-hidden"
            >
                <img 
                  src="https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=2069&auto=format&fit=crop" 
                  alt="App Interface" 
                  className="w-full h-full object-cover opacity-80"
                />
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- MODALS --- */}
      
      <Modal 
        isOpen={isAppModalOpen} 
        onClose={() => setAppModalOpen(false)} 
        title="Download Protocol"
      >
        <p className="text-stone-400 mb-8 font-medium">Available on all major platforms. Sync your training data across devices.</p>
        <div className="space-y-4">
          <button className="w-full flex items-center justify-center gap-4 bg-white text-black p-4 rounded-2xl font-bold uppercase tracking-widest hover:bg-stone-200 transition-all">
            <Apple size={24} /> App Store
          </button>
          <button className="w-full flex items-center justify-center gap-4 bg-[#111] border border-stone-800 text-white p-4 rounded-2xl font-bold uppercase tracking-widest hover:bg-white/5 transition-all">
            <PlayCircle size={24} /> Google Play
          </button>
        </div>
      </Modal>

      <Modal 
        isOpen={isDemoModalOpen} 
        onClose={() => setDemoModalOpen(false)} 
        title="App Walkthrough"
      >
        <div className="aspect-video bg-stone-900 rounded-2xl mb-6 flex items-center justify-center border border-white/5 overflow-hidden group cursor-pointer relative">
          <img 
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop" 
            className="absolute inset-0 w-full h-full object-cover opacity-40"
            alt="Video Preview"
          />
          <Play size={48} className="text-white relative z-10 group-hover:scale-110 transition-transform" fill="white" />
        </div>
        <div className="space-y-4">
          <h4 className="text-white font-bold uppercase tracking-widest text-xs">Features Highlighted:</h4>
          {[ 'Real-time Velocity Tracking', 'Macro Scanning AI', 'Interactive Logbook' ].map((item) => (
            <div key={item} className="flex items-center gap-3 text-stone-400 text-sm">
              <div className="w-1.5 h-1.5 bg-white rounded-full" /> {item}
            </div>
          ))}
        </div>
      </Modal>

      {/* 4. NEWSLETTER */}
      <section className="max-w-7xl mx-auto mt-32 text-center border-t border-white/10 pt-20">
         <h2 className="text-4xl font-black italic uppercase tracking-tighter mb-4">Daily Drops</h2>
         <p className="text-stone-500 mb-8 font-medium">Join 50,000+ athletes receiving daily tips.</p>
         <div className="flex max-w-md mx-auto relative">
            <input 
              type="email" 
              placeholder="ENTER YOUR EMAIL" 
              className="w-full bg-[#111] border border-stone-800 text-white px-6 py-4 rounded-full focus:outline-none focus:border-white transition-colors text-xs font-bold tracking-widest uppercase"
            />
            <button className="absolute right-2 top-2 bottom-2 w-12 h-10 bg-white text-black rounded-full flex items-center justify-center hover:bg-stone-200 transition-colors">
               <ChevronRight size={18} />
            </button>
         </div>
      </section>
    </motion.div>
  );
};

export default TrainingPage;