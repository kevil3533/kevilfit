import React, { useEffect, useState, useRef } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Link,
  useNavigate,
  useParams
} from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { 
  ArrowUp, 
  MessageSquare, 
  X, 
  Send, 
  Sparkles, 
  Loader2, 
  CreditCard, 
  Truck, 
  Lock, 
  ChevronLeft, 
  CheckCircle2,
  ArrowRight
} from "lucide-react";

// --- CONTEXT ---
import { CartProvider, useCart } from "./context/CartContext";

// --- COMPONENTS ---
import Header from "./components/Header";
import Marquee from "./components/Marquee";
import FeaturedSection from "./components/FeaturedSection";
import Philosophy from "./components/Philosophy";
import TrainingSection from "./components/TrainingSection";
import CommunityJoin from "./components/CommunityJoin";

// --- PAGES ---
import ApparelPage from "./pages/ApparelPage";
import ProductDetailPage from "./pages/ProductDetailPage"; 
import GearPage from "./pages/GearPage";
import GearDetailPage from "./pages/GearDetailPage"; 
import TrainingPage from "./pages/TrainingPage";
import ProgramDetailPage from "./pages/ProgramDetailPage"; 
import CommunityPage from "./pages/CommunityPage";
import EventDetailPage from "./pages/EventDetailPage"; // <-- ADDED
import Login from "./pages/Login"; 
import CartPage from "./pages/CartPage";

// Helper for Tailwind Class Merging
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// ==============================
// 1. PAYMENT / CHECKOUT PAGE
// ==============================
const CheckoutPage = () => {
  const { cartItems } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal >= 150 ? 0 : 15;
  const total = subtotal + shipping;

  const handlePayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      alert("Order Placed Successfully!");
      navigate('/');
    }, 3000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-[#050505] text-white pt-32 pb-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 space-y-8">
          <Link to="/cart" className="flex items-center gap-2 text-stone-500 hover:text-white transition-colors mb-8 group">
            <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-bold uppercase tracking-widest">Back to Cart</span>
          </Link>

          <section>
            <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-6 flex items-center gap-3">
              <Truck size={24} /> Shipping
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <input placeholder="First Name" className="col-span-1 bg-[#0a0a0a] border border-white/10 rounded-xl p-4 focus:border-white/30 outline-none transition-all" />
              <input placeholder="Last Name" className="col-span-1 bg-[#0a0a0a] border border-white/10 rounded-xl p-4 focus:border-white/30 outline-none transition-all" />
              <input placeholder="Address" className="col-span-2 bg-[#0a0a0a] border border-white/10 rounded-xl p-4 focus:border-white/30 outline-none transition-all" />
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-6 flex items-center gap-3">
              <CreditCard size={24} /> Payment
            </h2>
            <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 space-y-4">
              <div className="relative">
                <input placeholder="Card Number" className="w-full bg-black border border-white/10 rounded-xl p-4 pr-12 focus:border-white/30 outline-none transition-all" />
                <Lock size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-600" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input placeholder="MM / YY" className="bg-black border border-white/10 rounded-xl p-4 focus:border-white/30 outline-none transition-all" />
                <input placeholder="CVC" className="bg-black border border-white/10 rounded-xl p-4 focus:border-white/30 outline-none transition-all" />
              </div>
            </div>
          </section>

          <button onClick={handlePayment} disabled={isProcessing} className="w-full bg-white text-black font-black uppercase tracking-[0.2em] py-5 rounded-2xl hover:bg-stone-200 transition-all flex items-center justify-center gap-3">
            {isProcessing ? <Loader2 className="animate-spin" /> : <>Pay ${total.toFixed(2)} <CheckCircle2 size={20} /></>}
          </button>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-8 sticky top-32">
            <h3 className="text-xl font-black italic uppercase mb-6">Summary</h3>
            {cartItems.map((item) => (
              <div key={item.cartItemId} className="flex gap-4 mb-4">
                <div className="w-12 h-12 bg-zinc-900 rounded overflow-hidden grayscale">
                   <img src={item.image} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow text-xs">
                  <p className="font-bold uppercase">{item.name}</p>
                  <p className="text-stone-500">Qty: {item.quantity}</p>
                </div>
                <p className="text-xs font-bold">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
            <div className="border-t border-white/10 pt-4 mt-4 flex justify-between font-black text-xl uppercase">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ==============================
// 2. AI CHAT COMPONENT
// ==============================
const AIChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [chatHistory, setChatHistory] = useState([
    { role: 'bot', content: "KEVIL-AI online. System ready for optimization. How can I assist your training today?" }
  ]);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatHistory, isTyping]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const userMsg = { role: 'user', content: message };
    setChatHistory(prev => [...prev, userMsg]);
    setMessage("");
    setIsTyping(true);

    setTimeout(() => {
      const lower = message.toLowerCase();
      let response = "Understood. Analyzing data. For specific gear specs or training protocols, please refer to our main modules.";
      
      if (lower.includes("shipping")) response = "Logistics Update: Domestic shipping takes 3-5 business days. International: 7-12 days.";
      if (lower.includes("size")) response = "System Note: Our apparel features athletic compression. Size up for a relaxed fit.";
      if (lower.includes("restock")) response = "Intel: Next drop is scheduled for the first of next month.";
      if (lower.includes("hello") || lower.includes("hi")) response = "Greeting received. Ready to dominate?";

      setChatHistory(prev => [...prev, { role: 'bot', content: response }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="fixed bottom-8 left-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20, transformOrigin: 'bottom left' }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="absolute bottom-20 left-0 w-[320px] md:w-[380px] bg-[#0a0a0a] border border-white/10 rounded-[2rem] shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="p-5 border-b border-white/5 bg-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-lg"><Sparkles size={16} className="text-black" /></div>
                <div>
                  <h3 className="text-[10px] font-black uppercase tracking-widest text-white leading-none">KEVIL-AI</h3>
                  <span className="text-[8px] text-green-500 font-bold uppercase">System Active</span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-stone-500 hover:text-white transition-colors"><X size={18} /></button>
            </div>

            <div ref={scrollRef} className="h-[350px] overflow-y-auto p-5 space-y-4 scrollbar-hide">
              {chatHistory.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl text-[12px] leading-relaxed ${
                    msg.role === 'user' ? 'bg-white text-black font-bold rounded-tr-none' : 'bg-stone-900 text-stone-300 border border-white/5 rounded-tl-none'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-stone-900 p-3 rounded-2xl rounded-tl-none"><Loader2 size={14} className="animate-spin text-stone-500" /></div>
                </div>
              )}
            </div>

            <form onSubmit={handleSendMessage} className="p-4 bg-black border-t border-white/5 flex gap-2">
              <input 
                type="text" value={message} onChange={(e) => setMessage(e.target.value)}
                placeholder="Request Intel..." 
                className="flex-grow bg-white/5 border border-white/10 rounded-full px-4 py-2 text-xs focus:outline-none focus:border-white transition-colors"
              />
              <button type="submit" className="bg-white text-black p-2 rounded-full hover:bg-stone-200 transition-colors">
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button onClick={() => setIsOpen(!isOpen)} className="w-14 h-14 bg-black border border-white/10 rounded-full flex items-center justify-center hover:border-white transition-all shadow-xl group">
        <MessageSquare className="text-white group-hover:scale-110 transition-transform" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-white text-black text-[9px] font-black flex items-center justify-center rounded-full border-2 border-black">1</span>
      </button>
    </div>
  );
};

// ==============================
// 3. UTILITIES (BackToTop & Scroll)
// ==============================
const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 500) setIsVisible(true);
      else setIsVisible(false);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 right-8 z-[99] bg-white text-black p-4 rounded-full shadow-2xl hover:bg-stone-200 border border-black group"
        >
          <ArrowUp size={24} className="group-hover:-translate-y-1 transition-transform" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

// ==============================
// 4. HOME PAGE COMPONENT
// ==============================
const Home = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <section className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0 bg-neutral-900">
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#050505] via-[#050505]/20 to-black/60" />
        <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
             alt="" className="w-full h-full object-cover opacity-60 grayscale contrast-125" />
      </div>
      <div className="relative z-20 h-full flex items-center justify-center flex-col text-center px-4">
        <motion.h1 initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-7xl md:text-[12rem] font-black text-white italic tracking-tighter leading-[0.8]">
          DOMINATE
        </motion.h1>
        <p className="text-stone-300 text-sm md:text-lg uppercase font-bold tracking-[0.5em] mt-4">The New Era of Fitness</p>
        <Link to="/apparel" className="mt-12 px-10 py-4 bg-white text-black font-black uppercase tracking-widest hover:bg-stone-200 transition-all inline-block">
          Shop Apparel
        </Link>
      </div>
    </section>
    <Marquee />
    <FeaturedSection />
    <Philosophy />
    <TrainingSection />
    <CommunityJoin />
  </motion.div>
);

// ==============================
// 5. APP CONTENT (Layout Wrapper)
// ==============================
const AppContent = () => {
  const location = useLocation();
  const hideLayout = ['/login', '/checkout'].includes(location.pathname);

  return (
    <div className="bg-[#050505] min-h-screen font-sans selection:bg-white selection:text-black text-white flex flex-col">
      {!hideLayout && <Header />}
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            
            {/* APPAREL MODULE */}
            <Route path="/apparel" element={<ApparelPage />} />
            <Route path="/apparel/:categorySlug" element={<ApparelPage />} />
            <Route path="/product/:productId" element={<ProductDetailPage />} />
            
            {/* GEAR MODULE */}
            <Route path="/gear" element={<GearPage />} />
            <Route path="/gear/:categorySlug" element={<GearPage />} />
            <Route path="/gear-product/:productId" element={<GearDetailPage />} />
            
            {/* TRAINING MODULE */}
            <Route path="/training" element={<TrainingPage />} />
            <Route path="/training/:programId" element={<ProgramDetailPage />} />
            
            {/* COMMUNITY MODULE */}
            <Route path="/community" element={<CommunityPage />} />
            <Route path="/community/event/:eventId" element={<EventDetailPage />} /> {/* <-- ADDED ROUTE */}
            
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </AnimatePresence>
      </main>

      <BackToTop />
      <AIChat />

      {!hideLayout && (
        <footer className="bg-black py-12 text-center border-t border-white/5 mt-auto">
          <h2 className="text-2xl font-black italic text-white tracking-tighter">
            KEVIL<span className="text-stone-600">FIT</span>
          </h2>
          <div className="flex justify-center gap-6 mt-6 text-stone-500 text-[10px] uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">TikTok</a>
          </div>
          <p className="text-stone-800 text-[10px] mt-6 uppercase tracking-widest">© 2026 All Rights Reserved</p>
        </footer>
      )}
    </div>
  );
};

// ==============================
// 6. MAIN APP ENTRY
// ==============================
function App() {
  return (
    <CartProvider>
      <Router>
        <ScrollToTop />
        <AppContent />
      </Router>
    </CartProvider>
  );
}

export default App;