import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, 
  Users, 
  MessageCircle, 
  ArrowUpRight, 
  ShieldCheck, 
  Heart, 
  X, 
  Calendar, 
  HelpCircle, 
  Mail 
} from 'lucide-react';
import { Link } from 'react-router-dom';

// --- MOCK DATA ---
export const events = [
  {
    id: 'winter-classic',
    title: 'Winter Barbell Classic',
    date: 'DEC 12',
    location: 'Austin, TX',
    image: 'https://images.unsplash.com/photo-1521804906057-1df8fdb718b7?q=80&w=2070&auto=format&fit=crop',
    status: 'Open',
    description: 'Join us for our annual Winter Barbell Classic.',
    schedule: ['08:00 AM - Weigh-ins', '10:00 AM - Squats', '01:00 PM - Bench Press', '04:00 PM - Deadlifts & Awards']
  },
  {
    id: 'ny-popup',
    title: 'New York Pop-Up',
    date: 'JAN 05',
    location: 'Brooklyn, NY',
    image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=2069&auto=format&fit=crop',
    status: 'Sold Out',
    description: 'An exclusive look at our upcoming Season 4 collection.',
    schedule: ['10:00 AM - VIP Entry', '12:00 PM - General Admission', '03:00 PM - Athlete Q&A', '06:00 PM - Store Closes']
  },
  {
    id: 'london-lift',
    title: 'London Lift Off',
    date: 'FEB 20',
    location: 'London, UK',
    image: 'https://images.unsplash.com/photo-1534367610401-9f5ed68180aa?q=80&w=2070&auto=format&fit=crop',
    status: 'Coming Soon',
    description: 'We are bringing the cult across the pond.',
    schedule: ['TBA']
  }
];

const ambassadors = [
  { name: 'Sarah J.', role: 'Elite Powerlifter', img: 'https://images.unsplash.com/photo-1611558709798-e009c8fd7706?q=80&w=1976&auto=format&fit=crop' },
  { name: 'Marcus T.', role: 'Hybrid Athlete', img: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070&auto=format&fit=crop' },
  { name: 'Elena R.', role: 'CrossFit Pro', img: 'https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=2069&auto=format&fit=crop' }
];

const CommunityPage = () => {
  // State to control all the pop-ups
  const [isDiscordModalOpen, setIsDiscordModalOpen] = useState(false);
  const [isAmbassadorModalOpen, setIsAmbassadorModalOpen] = useState(false);
  const [isCalendarModalOpen, setIsCalendarModalOpen] = useState(false);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false); // New state for Apply Now

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="bg-[#050505] min-h-screen text-white pt-32 pb-20 px-4"
      >
        {/* 1. HERO HEADER */}
        <section className="max-w-7xl mx-auto mb-24 text-center">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 border border-white/10 rounded-full bg-white/5 backdrop-blur-sm mb-8"
          >
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-stone-300">12,402 Members Online</span>
          </motion.div>

          <h1 className="text-6xl md:text-[10rem] font-black italic uppercase tracking-tighter leading-none mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white to-stone-600">
            The Cult
          </h1>
          
          <p className="max-w-2xl mx-auto text-stone-400 text-lg font-medium">
            More than a brand. A global collective of individuals dedicated to the pursuit of strength. Welcome home.
          </p>

          <div className="flex justify-center gap-4 mt-10 flex-col sm:flex-row">
            <button 
              onClick={() => setIsDiscordModalOpen(true)}
              className="bg-white text-black px-8 py-4 font-black uppercase tracking-widest rounded-full hover:bg-stone-200 transition-colors flex items-center justify-center gap-2"
            >
              <MessageCircle size={18} /> Join Discord
            </button>
            
            <button 
              onClick={() => setIsAmbassadorModalOpen(true)}
              className="border border-white/20 text-white px-8 py-4 font-black uppercase tracking-widest rounded-full hover:bg-white/5 transition-colors flex items-center justify-center"
            >
              Ambassador Portal
            </button>
          </div>
        </section>

        {/* 2. EVENTS CALENDAR */}
        <section className="max-w-7xl mx-auto mb-32">
          <div className="flex items-end justify-between mb-12 border-b border-white/10 pb-4">
            <div>
              <h2 className="text-4xl font-black italic uppercase tracking-tighter mb-2">World Tour</h2>
              <p className="text-stone-500 text-sm">Upcoming meetups and pop-up shops.</p>
            </div>
            
            <button 
              onClick={() => setIsCalendarModalOpen(true)}
              className="text-xs font-bold uppercase tracking-widest border-b border-white pb-1 hover:text-stone-400 hover:border-stone-400 transition-all hidden md:block"
            >
              View Full Calendar
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events.map((event, i) => (
              <Link key={event.id} to={`/community/event/${event.id}`}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group relative h-[400px] overflow-hidden rounded-2xl border border-white/5 cursor-pointer block bg-black"
                >
                  <img 
                    src={event.image} 
                    alt={event.title} 
                    className="absolute inset-0 w-full h-full object-cover transition-all duration-700 grayscale group-hover:grayscale-0 scale-105 group-hover:scale-110 opacity-60 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent group-hover:from-black/60 transition-colors duration-500" />
                  
                  <div className="absolute top-6 left-6 flex justify-between w-[85%]">
                    <span className="bg-white text-black text-[10px] font-bold uppercase px-2 py-1 rounded-sm tracking-widest shadow-md">
                      {event.date}
                    </span>
                    <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-sm tracking-widest shadow-md ${event.status === 'Sold Out' ? 'bg-red-600 text-white' : 'bg-stone-800 text-stone-300'}`}>
                      {event.status}
                    </span>
                  </div>

                  <div className="absolute bottom-8 left-8 pr-8">
                    <div className="flex items-center gap-2 text-stone-400 mb-2 text-xs font-bold uppercase tracking-widest">
                      <MapPin size={14} /> {event.location}
                    </div>
                    <h3 className="text-2xl font-black italic uppercase tracking-tighter text-white group-hover:underline decoration-2 underline-offset-4">
                      {event.title}
                    </h3>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </section>

        {/* 3. AMBASSADORS / JOIN */}
        <section className="max-w-7xl mx-auto mb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-[#0f0f0f] rounded-[3rem] p-8 md:p-16 border border-white/5">
            <div>
              <span className="text-stone-500 font-bold uppercase tracking-widest text-xs mb-4 block">
                Represent The Brand
              </span>
              <h2 className="text-5xl md:text-6xl font-black italic uppercase tracking-tighter mb-6">
                Become An <br/><span className="text-stone-600">Ambassador</span>
              </h2>
              <p className="text-stone-400 mb-8 leading-relaxed max-w-md">
                Join an elite team of athletes. Get early access to drops and private community access.
              </p>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-sm font-bold text-white">
                  <ShieldCheck size={18} className="text-stone-500" /> Exclusive Gear Packages
                </li>
                <li className="flex items-center gap-3 text-sm font-bold text-white">
                  <Users size={18} className="text-stone-500" /> Private Community Access
                </li>
                <li className="flex items-center gap-3 text-sm font-bold text-white">
                  <Heart size={18} className="text-stone-500" /> Sponsorship Opportunities
                </li>
              </ul>

              <button 
                onClick={() => setIsApplyModalOpen(true)}
                className="inline-flex items-center gap-2 text-white border-b border-white pb-1 hover:opacity-70 transition-opacity font-bold uppercase tracking-widest text-sm"
              >
                Apply Now <ArrowUpRight size={16} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {ambassadors.map((person, i) => (
                 <motion.div 
                   key={i} 
                   initial={{ opacity: 0, scale: 0.9 }}
                   whileInView={{ opacity: 1, scale: 1 }}
                   transition={{ delay: i * 0.1 }}
                   className={`group rounded-2xl overflow-hidden relative bg-black ${i === 2 ? 'col-span-2 aspect-[2/1]' : 'aspect-square'}`}
                 >
                   <img 
                      src={person.img} 
                      alt={person.name} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
                   />
                   <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors" />
                   <div className="absolute bottom-4 left-4">
                     <p className="text-white font-black italic uppercase text-lg leading-none">{person.name}</p>
                     <p className="text-stone-300 text-[10px] font-bold uppercase tracking-widest">{person.role}</p>
                   </div>
                 </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. SUPPORT SECTION */}
        <section className="max-w-4xl mx-auto text-center border border-white/10 bg-[#0a0a0a] rounded-2xl p-12 mb-12">
          <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-4">Need Assistance?</h2>
          <p className="text-stone-500 mb-8">
            Our support team operates 24/7. Whether it's order tracking or training advice, we've got you covered.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <button 
               onClick={() => setIsHelpModalOpen(true)}
               className="bg-stone-800 hover:bg-stone-700 text-white px-8 py-3 rounded-lg text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
             >
               Visit Help Center
             </button>
             
             <button 
               onClick={() => setIsEmailModalOpen(true)}
               className="bg-transparent border border-white/10 hover:bg-white/5 text-white px-8 py-3 rounded-lg text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
             >
               Email Support
             </button>
          </div>
        </section>
      </motion.div>

      {/* ================= MODALS ================= */}

      {/* --- DISCORD POP-UP MODAL --- */}
      <AnimatePresence>
        {isDiscordModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsDiscordModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()} 
              className="bg-[#0f0f0f] border border-white/10 rounded-2xl p-8 max-w-sm w-full shadow-2xl relative text-white"
            >
              <button
                onClick={() => setIsDiscordModalOpen(false)}
                className="absolute top-4 right-4 text-stone-500 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>

              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center border border-white/10 shadow-inner">
                  <MessageCircle size={32} className="text-white" />
                </div>
              </div>

              <h3 className="text-2xl font-black italic uppercase tracking-tighter text-center mb-2">
                Join The Cult
              </h3>
              <p className="text-stone-400 text-center text-sm mb-8 leading-relaxed">
                Connect with 12,000+ athletes. Discuss training routines, get early drop updates, and access exclusive channels.
              </p>

              <div className="flex flex-col gap-3">
                <button 
                  className="w-full text-center bg-white text-black py-3 rounded-lg font-black uppercase tracking-widest text-xs hover:bg-stone-200 transition-colors"
                  onClick={() => setIsDiscordModalOpen(false)}
                >
                  Accept Invite
                </button>
                <button
                  onClick={() => setIsDiscordModalOpen(false)}
                  className="w-full text-center bg-transparent border border-white/10 text-stone-400 py-3 rounded-lg font-bold uppercase tracking-widest text-xs hover:text-white hover:bg-white/5 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- AMBASSADOR POP-UP MODAL --- */}
      <AnimatePresence>
        {isAmbassadorModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsAmbassadorModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()} 
              className="bg-[#0f0f0f] border border-white/10 rounded-2xl p-8 max-w-sm w-full shadow-2xl relative text-white"
            >
              <button
                onClick={() => setIsAmbassadorModalOpen(false)}
                className="absolute top-4 right-4 text-stone-500 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>

              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center border border-white/10 shadow-inner">
                  <ShieldCheck size={32} className="text-white" />
                </div>
              </div>

              <h3 className="text-2xl font-black italic uppercase tracking-tighter text-center mb-2">
                Ambassador Portal
              </h3>
              <p className="text-stone-400 text-center text-sm mb-6 leading-relaxed">
                Access your dashboard, track referrals, and get early access to upcoming drops.
              </p>

              <div className="flex flex-col gap-3 mb-6">
                <input 
                  type="text" 
                  placeholder="Ambassador ID / Email" 
                  className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-white/30 transition-colors"
                />
                <input 
                  type="password" 
                  placeholder="Password" 
                  className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-white/30 transition-colors"
                />
              </div>

              <div className="flex flex-col gap-3">
                <button 
                  className="w-full text-center bg-white text-black py-3 rounded-lg font-black uppercase tracking-widest text-xs hover:bg-stone-200 transition-colors"
                  onClick={() => setIsAmbassadorModalOpen(false)}
                >
                  Login Securely
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- APPLY NOW POP-UP MODAL --- */}
      <AnimatePresence>
        {isApplyModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsApplyModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()} 
              className="bg-[#0f0f0f] border border-white/10 rounded-2xl p-8 max-w-sm w-full shadow-2xl relative text-white"
            >
              <button
                onClick={() => setIsApplyModalOpen(false)}
                className="absolute top-4 right-4 text-stone-500 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
                <ArrowUpRight size={24} className="text-stone-400" />
                <h3 className="text-2xl font-black italic uppercase tracking-tighter">
                  Apply Now
                </h3>
              </div>

              <form className="flex flex-col gap-3 mb-6" onSubmit={(e) => { e.preventDefault(); setIsApplyModalOpen(false); }}>
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  required
                  className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-white/30 transition-colors"
                />
                <input 
                  type="text" 
                  placeholder="Instagram / TikTok Handle" 
                  required
                  className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-white/30 transition-colors"
                />
                <textarea 
                  placeholder="Why do you want to join The Cult?" 
                  rows="3"
                  required
                  className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-white/30 transition-colors resize-none"
                ></textarea>
                
                <button 
                  type="submit"
                  className="w-full mt-2 text-center bg-white text-black py-3 rounded-lg font-black uppercase tracking-widest text-xs hover:bg-stone-200 transition-colors"
                >
                  Submit Application
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- CALENDAR POP-UP MODAL --- */}
      <AnimatePresence>
        {isCalendarModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsCalendarModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()} 
              className="bg-[#0f0f0f] border border-white/10 rounded-2xl p-8 max-w-md w-full shadow-2xl relative text-white"
            >
              <button
                onClick={() => setIsCalendarModalOpen(false)}
                className="absolute top-4 right-4 text-stone-500 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
                <Calendar size={24} className="text-stone-400" />
                <h3 className="text-2xl font-black italic uppercase tracking-tighter">
                  Full Schedule
                </h3>
              </div>

              <div className="space-y-4 mb-8 max-h-[40vh] overflow-y-auto pr-2">
                {events.map((event, i) => (
                  <div key={i} className="bg-black border border-white/5 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold uppercase tracking-wider text-sm">{event.title}</h4>
                      <span className="text-xs bg-white/10 px-2 py-1 rounded text-stone-300">{event.date}</span>
                    </div>
                    <p className="text-xs text-stone-500 flex items-center gap-1 mb-3">
                      <MapPin size={12} /> {event.location}
                    </p>
                    <div className="space-y-1">
                      {event.schedule.map((slot, index) => (
                        <p key={index} className="text-[10px] text-stone-400 tracking-wider">
                          • {slot}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <button 
                className="w-full text-center bg-white text-black py-3 rounded-lg font-black uppercase tracking-widest text-xs hover:bg-stone-200 transition-colors"
                onClick={() => setIsCalendarModalOpen(false)}
              >
                Close Calendar
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- HELP CENTER POP-UP MODAL --- */}
      <AnimatePresence>
        {isHelpModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsHelpModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()} 
              className="bg-[#0f0f0f] border border-white/10 rounded-2xl p-8 max-w-sm w-full shadow-2xl relative text-white"
            >
              <button
                onClick={() => setIsHelpModalOpen(false)}
                className="absolute top-4 right-4 text-stone-500 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>

              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center border border-white/10 shadow-inner">
                  <HelpCircle size={32} className="text-white" />
                </div>
              </div>

              <h3 className="text-2xl font-black italic uppercase tracking-tighter text-center mb-6">
                Help Center
              </h3>

              <div className="mb-6">
                <input 
                  type="text" 
                  placeholder="Search articles, shipping info..." 
                  className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-white/30 transition-colors mb-4"
                />
                <div className="space-y-2">
                  <p className="text-xs text-stone-500 uppercase tracking-widest font-bold mb-2">Popular Topics</p>
                  {['Track My Order', 'Returns & Exchanges', 'Sizing Guide'].map((topic, i) => (
                    <button key={i} className="block w-full text-left text-sm text-stone-300 hover:text-white hover:bg-white/5 px-3 py-2 rounded transition-colors">
                      {topic}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                className="w-full text-center bg-transparent border border-white/10 text-stone-400 py-3 rounded-lg font-bold uppercase tracking-widest text-xs hover:text-white hover:bg-white/5 transition-colors"
                onClick={() => setIsHelpModalOpen(false)}
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- EMAIL SUPPORT POP-UP MODAL --- */}
      <AnimatePresence>
        {isEmailModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsEmailModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()} 
              className="bg-[#0f0f0f] border border-white/10 rounded-2xl p-8 max-w-sm w-full shadow-2xl relative text-white"
            >
              <button
                onClick={() => setIsEmailModalOpen(false)}
                className="absolute top-4 right-4 text-stone-500 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
                <Mail size={24} className="text-stone-400" />
                <h3 className="text-2xl font-black italic uppercase tracking-tighter">
                  Contact Us
                </h3>
              </div>

              <form className="flex flex-col gap-3 mb-6" onSubmit={(e) => { e.preventDefault(); setIsEmailModalOpen(false); }}>
                <input 
                  type="text" 
                  placeholder="Order Number (Optional)" 
                  className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-white/30 transition-colors"
                />
                <select className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-sm text-stone-400 focus:outline-none focus:border-white/30 transition-colors appearance-none">
                  <option value="" disabled selected>Select a Topic</option>
                  <option value="shipping">Shipping Issue</option>
                  <option value="product">Product Question</option>
                  <option value="other">Other</option>
                </select>
                <textarea 
                  placeholder="How can we help?" 
                  rows="4"
                  className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-white/30 transition-colors resize-none"
                ></textarea>
                
                <button 
                  type="submit"
                  className="w-full mt-2 text-center bg-white text-black py-3 rounded-lg font-black uppercase tracking-widest text-xs hover:bg-stone-200 transition-colors"
                >
                  Send Message
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CommunityPage;

