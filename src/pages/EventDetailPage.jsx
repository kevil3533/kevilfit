import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, MapPin, Calendar, Clock, Ticket, X, CheckCircle2, Loader2 } from 'lucide-react';
import { events } from './CommunityPage'; 

const EventDetailPage = () => {
  const { eventId } = useParams();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const event = events.find((e) => e.id === eventId);

  if (!event) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center text-white">
        <h1 className="text-4xl font-black italic uppercase tracking-tighter mb-4">Event Not Found</h1>
        <Link to="/community" className="text-stone-400 hover:text-white underline">Return to Community</Link>
      </div>
    );
  }

  const handleReserve = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API Call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsConfirmed(true);
    }, 2000);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setIsConfirmed(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-[#050505] min-h-screen text-white pt-24 pb-20 px-4"
    >
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <Link to="/community" className="inline-flex items-center gap-2 text-stone-400 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest mb-8">
          <ArrowLeft size={16} /> Back to Events
        </Link>

        {/* Hero Image */}
        <div className="w-full h-[40vh] md:h-[60vh] rounded-[2rem] overflow-hidden relative mb-12 border border-white/10">
          <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
          
          <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12">
            <span className={`inline-block mb-4 text-xs font-bold uppercase px-3 py-1.5 rounded-sm tracking-widest shadow-md ${event.status === 'Sold Out' ? 'bg-red-600 text-white' : 'bg-white text-black'}`}>
              {event.status}
            </span>
            <h1 className="text-5xl md:text-8xl font-black italic uppercase tracking-tighter leading-none">
              {event.title}
            </h1>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Main Info */}
          <div className="md:col-span-2">
            <h2 className="text-2xl font-black italic uppercase tracking-tighter mb-4">About The Event</h2>
            <p className="text-stone-400 leading-relaxed mb-12">
              {event.description}
            </p>

            <h2 className="text-2xl font-black italic uppercase tracking-tighter mb-6">Schedule</h2>
            <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 space-y-4">
              {event.schedule.map((item, index) => (
                <div key={index} className="flex items-center gap-4 text-stone-300 font-medium pb-4 border-b border-white/5 last:border-0 last:pb-0">
                  <Clock size={18} className="text-stone-500" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Sticky Sidebar */}
          <div className="md:col-span-1">
            <div className="sticky top-32 bg-[#0a0a0a] border border-white/5 rounded-2xl p-8">
              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <Calendar className="text-white mt-1" size={20} />
                  <div>
                    <p className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-1">Date</p>
                    <p className="font-bold">{event.date}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <MapPin className="text-white mt-1" size={20} />
                  <div>
                    <p className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-1">Location</p>
                    <p className="font-bold">{event.location}</p>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setIsModalOpen(true)}
                disabled={event.status === 'Sold Out'}
                className={`w-full py-4 rounded-full font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-transform active:scale-95 ${
                  event.status === 'Sold Out' 
                    ? 'bg-stone-800 text-stone-500 cursor-not-allowed' 
                    : 'bg-white text-black hover:bg-stone-200'
                }`}
              >
                <Ticket size={18} />
                {event.status === 'Sold Out' ? 'Sold Out' : 'Reserve Spot'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* --- POPUP MODAL --- */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            
            {/* Modal Content */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-lg bg-[#111] border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-2xl overflow-hidden"
            >
              <button onClick={closeModal} className="absolute top-6 right-6 text-stone-500 hover:text-white transition-colors">
                <X size={24} />
              </button>

              {!isConfirmed ? (
                <div className="relative z-10">
                  <h3 className="text-3xl font-black italic uppercase tracking-tighter mb-2">Secure Your Spot</h3>
                  <p className="text-stone-400 mb-8 text-sm uppercase tracking-widest">{event.title}</p>
                  
                  <form onSubmit={handleReserve} className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-[0.2em] mb-2">Full Name</label>
                      <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:outline-none focus:border-white transition-colors text-white" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-[0.2em] mb-2">Email Address</label>
                      <input required type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:outline-none focus:border-white transition-colors text-white" placeholder="john@example.com" />
                    </div>
                    
                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-white text-black font-black uppercase tracking-widest py-5 rounded-full mt-4 flex items-center justify-center gap-2 hover:bg-stone-200 transition-colors disabled:bg-stone-700"
                    >
                      {isSubmitting ? <Loader2 className="animate-spin" /> : 'Confirm Reservation'}
                    </button>
                  </form>
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <div className="flex justify-center mb-6">
                    <CheckCircle2 size={80} className="text-green-500" />
                  </div>
                  <h3 className="text-4xl font-black italic uppercase tracking-tighter mb-2">You're In!</h3>
                  <p className="text-stone-400 mb-8">We've sent the digital ticket to your email. See you at {event.location}.</p>
                  <button 
                    onClick={closeModal}
                    className="px-8 py-3 bg-white text-black font-black uppercase tracking-widest rounded-full hover:bg-stone-200 transition-colors"
                  >
                    Got it
                  </button>
                </motion.div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default EventDetailPage;