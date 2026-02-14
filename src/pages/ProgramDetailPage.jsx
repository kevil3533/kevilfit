import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Check, X, BookOpen, Activity, Calendar, Dumbbell } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for Tailwind class merging
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// --- EXPANDED MOCK DATA ---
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
    description: 'A scientifically backed 12-week protocol designed to maximize muscle protein synthesis. This is not about lifting heavy for ego; it is about controlled eccentrics, time under tension, and strategic progressive overload to force adaptation.',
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
    description: 'Periodized to perfection. This 16-week cycle takes you through volume accumulation, intensity phases, and a final peaking block designed to add pounds to your Big 3 total safely and systematically.',
    equipment: 'Barbell, Rack, Plates, Bench',
    access: 'Lifetime App Access',
    syllabus: [
      { day: 'Day 1', focus: 'Squat Heavy / Bench Volume' },
      { day: 'Day 2', focus: 'Deadlift Heavy / Accessories' },
      { day: 'Day 3', focus: 'Rest' },
      { day: 'Day 4', focus: 'Bench Heavy / Squat Volume' },
      { day: 'Day 5', focus: 'Weak Point Hypertrophy' },
      { day: 'Day 6 & 7', focus: 'Rest' },
    ]
  },
  {
    id: 'nutrition',
    title: 'Nutrition Guides',
    category: 'Diet & Fuel',
    level: 'All Levels',
    duration: 'Lifetime',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop',
    price: 29.99,
    features: ['Macro Calc', 'Meal Prep', 'Supplement Guide'],
    description: 'Stop guessing your macros. This comprehensive guide breaks down fueling for performance versus aesthetics, including auto-calculating spreadsheets and meal prep templates used by our elite roster.',
    equipment: 'Kitchen Scale, Tupperware',
    access: 'PDF & Sheets Download',
    syllabus: [
      { day: 'Phase 1', focus: 'Establishing Maintenance Calories' },
      { day: 'Phase 2', focus: 'The Hypertrophy Surplus' },
      { day: 'Phase 3', focus: 'Aggressive Mini-Cuts' },
      { day: 'Phase 4', focus: 'Nutrient Timing & Supplements' },
    ]
  }
];

const ProgramDetailPage = () => {
  const { programId } = useParams();
  const navigate = useNavigate();
  const [isSyllabusOpen, setIsSyllabusOpen] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const program = PROGRAMS.find((p) => p.id === programId);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [programId]);

  const handlePurchase = () => {
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  if (!program) {
    return (
      <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center">
        <h2 className="text-4xl font-black italic uppercase tracking-tighter mb-4">Protocol Not Found</h2>
        <button onClick={() => navigate('/training')} className="text-stone-400 hover:text-white underline underline-offset-4 transition-colors font-bold uppercase tracking-widest text-xs">
          Return to Training
        </button>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#050505] text-white pt-32 pb-20 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)}
          className="group flex items-center gap-2 text-stone-400 hover:text-white transition-colors mb-12 text-sm font-bold uppercase tracking-widest"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> 
          Back to Programs
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-start">
          
          {/* Program Image Section - UPDATED FOR CLARITY */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden bg-stone-900 md:sticky md:top-32 border border-white/10"
          >
            {/* Removed the heavy black gradient overlay to keep image clear */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10" />
            
            <div className="absolute top-6 left-6 z-20 px-4 py-2 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-sm shadow-2xl">
              {program.category}
            </div>

            <img 
              src={program.image} 
              alt={program.title} 
              className="w-full h-full object-cover transition-all duration-700 hover:scale-105" 
              /* Grayscale removed, hover scale kept for feel */
            />

            {/* Floating Stat Overlay */}
            <div className="absolute bottom-6 left-6 right-6 z-20 flex justify-between items-end">
                <div className="flex gap-4">
                  <div className="bg-black/80 backdrop-blur-md border border-white/20 p-4 rounded-2xl flex flex-col gap-1">
                     <Calendar size={18} className="text-white mb-1" />
                     <span className="text-[10px] font-bold text-stone-300 uppercase tracking-widest">Duration</span>
                     <span className="text-sm font-black text-white">{program.duration}</span>
                  </div>
                  <div className="bg-black/80 backdrop-blur-md border border-white/20 p-4 rounded-2xl flex flex-col gap-1 hidden sm:flex">
                     <Activity size={18} className="text-white mb-1" />
                     <span className="text-[10px] font-bold text-stone-300 uppercase tracking-widest">Level</span>
                     <span className="text-sm font-black text-white">{program.level}</span>
                  </div>
                </div>
            </div>
          </motion.div>

          {/* Program Info Section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col"
          >
            <div>
              <p className="text-stone-500 text-xs font-bold uppercase tracking-[0.4em] mb-4">
                {program.category} Protocol
              </p>
              <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-[0.9] mb-6">
                {program.title}
              </h1>
              <p className="text-4xl font-black italic text-white mb-8">
                ${program.price}
              </p>
              <p className="text-stone-400 text-lg leading-relaxed max-w-lg mb-8">
                {program.description}
              </p>

              <ul className="space-y-3 mb-10 border-l-2 border-stone-800 pl-4">
                {program.features.map(feat => (
                  <li key={feat} className="flex items-center gap-3 text-stone-300 text-sm font-bold uppercase tracking-widest">
                    <Check size={16} className="text-white" /> {feat}
                  </li>
                ))}
              </ul>
            </div>

            <div className="h-[1px] w-full bg-stone-800 my-8" />

            <div className="mb-10">
              <div className="flex justify-between items-end mb-6">
                <span className="text-xs font-bold uppercase tracking-widest text-stone-500">Curriculum Details</span>
                <button 
                  onClick={() => setIsSyllabusOpen(true)}
                  className="flex items-center gap-2 text-xs font-bold text-stone-400 hover:text-white transition-colors border-b border-stone-700 hover:border-white pb-1"
                >
                  <BookOpen size={14} /> View Program Split
                </button>
              </div>
              
              <button 
                onClick={handlePurchase}
                disabled={isAdded}
                className={cn(
                  "w-full py-6 rounded-2xl font-black text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-4 transition-all duration-500 shadow-xl",
                  isAdded 
                    ? "bg-green-500 text-white" 
                    : "bg-white text-black hover:bg-stone-200 hover:scale-[1.02] active:scale-[0.98]"
                )}
              >
                {isAdded ? (
                  <><Check size={20} /> Access Granted</>
                ) : (
                  <><Dumbbell size={20} /> Get Full Access — ${program.price}</>
                )}
              </button>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-1">
              {[
                { label: 'Required Equipment', value: program.equipment },
                { label: 'Delivery Method', value: program.access },
                { label: 'Experience Level', value: program.level },
                { label: 'Updates', value: 'Included Lifetime' }
              ].map((spec) => (
                <div key={spec.label} className="flex justify-between items-center py-4 border-b border-stone-800/50">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500">{spec.label}</span>
                  <span className="text-sm font-bold text-stone-200 text-right max-w-[60%]">{spec.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Syllabus Modal */}
      <AnimatePresence>
        {isSyllabusOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSyllabusOpen(false)}
              className="fixed inset-0 bg-black/90 backdrop-blur-md z-[100] cursor-zoom-out"
            />
            <motion.div 
              initial={{ opacity: 0, y: 100, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.95 }}
              className="fixed inset-x-6 bottom-6 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-2xl bg-[#0f0f0f] border border-white/10 p-8 md:p-12 rounded-[2.5rem] z-[101] shadow-2xl overflow-hidden"
            >
              <button 
                onClick={() => setIsSyllabusOpen(false)}
                className="absolute top-8 right-8 text-stone-500 hover:text-white transition-colors bg-black/50 p-2 rounded-full border border-white/10"
              >
                <X size={20} />
              </button>

              <div className="mb-8">
                <p className="text-stone-500 text-[10px] font-bold uppercase tracking-[0.4em] mb-2">Protocol Outline</p>
                <h3 className="text-3xl font-black italic uppercase tracking-tighter text-white">Weekly Split</h3>
              </div>
              
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-black">
                <table className="w-full text-left text-sm">
                  <thead className="bg-white/5 text-stone-400 uppercase text-[10px] tracking-widest border-b border-white/10">
                    <tr>
                      <th className="px-6 py-4 font-bold">Schedule</th>
                      <th className="px-6 py-4 font-bold">Primary Focus</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-stone-300">
                    {program.syllabus.map((row, idx) => (
                      <tr key={idx} className="hover:bg-white/[0.02] transition-colors group">
                        <td className="px-6 py-4 font-black uppercase text-xs tracking-widest text-stone-400 group-hover:text-white transition-colors">{row.day}</td>
                        <td className="px-6 py-4 font-bold text-sm">{row.focus}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="mt-8 flex items-start gap-3 bg-white/5 p-4 rounded-xl border border-white/5">
                 <Activity size={16} className="text-stone-400 shrink-0 mt-0.5" />
                 <p className="text-stone-400 text-xs leading-relaxed font-medium">
                    This split represents a standard training week. The KEVILFIT app will auto-regulate volume and intensity based on your daily readiness.
                 </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ProgramDetailPage;