import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { ShoppingBag, Search, Menu, X, ArrowRight, ChevronDown, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// --- NAVIGATION DATA ---
// All hrefs are meticulously mapped to match the routes in App.js 
// and the category slugs in ApparelPage.jsx
const navData = {
  Apparel: {
    url: '/apparel',
    links: [
      { label: 'New Arrivals', href: '/apparel/new-arrivals' },
      { label: 'Best Sellers', href: '/apparel/best-sellers' },
      { label: 'Oversized Tees', href: '/apparel/oversized-tees' },
      { label: 'Compression', href: '/apparel/compression' },
      { label: 'Hoodies & Jackets', href: '/apparel/hoodies-jackets' }
    ],
    featured: {
      title: 'The Stealth Collection',
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop',
      href: '/apparel/compression' // Updated to match an internal collection
    }
  },
  Gear: {
    url: '/gear',
    links: [
      { label: 'Lifting Belts', href: '/gear/lifting-belts' },
      { label: 'Wrist Wraps', href: '/gear/wrist-wraps' },
      { label: 'Knee Sleeves', href: '/gear/knee-sleeves' },
      { label: 'Gym Bags', href: '/gear/gym-bags' },
      { label: 'Accessories', href: '/gear/accessories' }
    ],
    featured: {
      title: 'Pro Series Equipment',
      image: 'https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=2069&auto=format&fit=crop',
      href: '/gear/lifting-belts'
    }
  },
  Training: {
    url: '/training',
    links: [
      { label: 'Hypertrophy 101', href: '/training/hypertrophy' },
      { label: 'Strength Blocks', href: '/training/strength' },
      { label: 'Nutrition Guides', href: '/training/nutrition' }
    ],
    featured: {
      title: 'Protocol V.2 Available',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop',
      href: '/training/strength'
    }
  },
  Community: {
    url: '/community',
    links: [
      { label: 'Events Calendar', href: '/community/events' },
      { label: 'Ambassador Program', href: '/community/ambassadors' },
      { label: 'Discord Server', href: '/community/discord' },
      { label: 'Support', href: '/support' }
    ],
    featured: {
      title: 'Join The Cult',
      image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=2069&auto=format&fit=crop',
      href: '/community/join'
    }
  }
};

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileSubmenu, setMobileSubmenu] = useState(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const current = latest > 50;
    if (isScrolled !== current) {
      setIsScrolled(current);
    }
  });

  const handleLinkClick = () => {
    setActiveMenu(null);
    setMobileSubmenu(null);
    setIsMobileMenuOpen(false);
  };

  const toggleMobileSubmenu = (label, e) => {
    e.preventDefault();
    e.stopPropagation();
    setMobileSubmenu(mobileSubmenu === label ? null : label);
  };

  return (
    <>
      <div 
        className="fixed top-0 left-0 w-full z-50 flex justify-center pt-6 pointer-events-none"
        onMouseLeave={() => setActiveMenu(null)}
      >
        <motion.header
          layout
          initial={{ width: '95%', height: 96, borderRadius: 30 }}
          animate={{
            width: isScrolled ? '750px' : '95%',
            height: isScrolled ? 64 : 96,
            borderRadius: isScrolled ? 50 : 30,
            y: isScrolled ? 10 : 0,
            backgroundColor: isScrolled ? "rgba(15, 15, 15, 0.9)" : "rgba(15, 15, 15, 0.4)",
            borderColor: isScrolled ? "rgba(255, 255, 255, 0.1)" : "rgba(255, 255, 255, 0.05)",
            backdropFilter: "blur(20px)"
          }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
          className={cn(
            "pointer-events-auto flex items-center justify-between border shadow-2xl relative transition-all",
            isScrolled ? "md:w-[750px] w-[92%]" : "w-[95%]"
          )}
        >
          {/* Logo */}
          <motion.div layout className="pl-6 md:pl-8 z-10 flex flex-col justify-center">
            <Link to="/" className="group block" onClick={handleLinkClick}>
              <motion.span 
                layout="position"
                className="font-black text-white italic tracking-tighter leading-none flex items-center gap-1"
                style={{ fontSize: isScrolled ? '1.25rem' : '1.875rem' }}
              >
                KEVIL<span className="text-stone-500">FIT</span>
              </motion.span>
            </Link>
          </motion.div>

          {/* Desktop Nav */}
          <motion.nav layout className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2 h-full">
            {Object.keys(navData).map((label) => (
              <div 
                key={label}
                onMouseEnter={() => setActiveMenu(label)}
                className="h-full flex items-center justify-center"
              >
                <Link 
                  to={navData[label].url}
                  onClick={handleLinkClick}
                  className={cn(
                    "relative px-2 py-4 text-xs font-bold uppercase tracking-widest transition-colors duration-300",
                    activeMenu === label ? "text-white" : "text-stone-400 hover:text-white"
                  )}
                >
                  {label}
                  {activeMenu === label && (
                    <motion.div layoutId="nav-indicator" className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-white rounded-full" />
                  )}
                </Link>
              </div>
            ))}
          </motion.nav>

          {/* Right Actions */}
          <motion.div layout className="pr-2 md:pr-3 flex items-center gap-2 z-10">
            <motion.button layout className="hidden md:flex items-center justify-center text-stone-300 hover:text-white hover:bg-white/10 rounded-full w-10 h-10 transition-colors">
              <Search size={18} />
            </motion.button>

            {/* Login Button */}
            <motion.div
              layout
              className={cn(
                "hidden md:flex group relative items-center justify-center text-white font-bold overflow-hidden border border-white/10 hover:bg-white/10 hover:border-white/30 transition-all cursor-pointer",
                isScrolled ? "w-10 h-10 rounded-full" : "w-24 h-11 rounded-full"
              )}
            >
              <Link to="/login" onClick={handleLinkClick} className="flex items-center justify-center w-full h-full">
                <AnimatePresence mode='popLayout'>
                  {isScrolled ? (
                    <motion.div key="user-icon" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }}>
                      <User size={18} />
                    </motion.div>
                  ) : (
                    <motion.div key="user-text" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex items-center gap-2">
                      <span className="text-xs tracking-widest">LOGIN</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Link>
            </motion.div>

            {/* Cart Button */}
            <motion.div
              layout
              className={cn(
                "group relative flex items-center justify-center text-black font-bold overflow-hidden bg-white hover:bg-stone-200 transition-colors cursor-pointer shadow-lg",
                isScrolled ? "w-10 h-10 rounded-full" : "w-28 h-11 rounded-full"
              )}
            >
              <Link to="/cart" onClick={handleLinkClick} className="flex items-center justify-center w-full h-full">
                <AnimatePresence mode='popLayout'>
                  {isScrolled ? (
                    <motion.div key="cart-icon" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }} className="relative">
                      <ShoppingBag size={18} className="group-hover:scale-110 transition-transform" />
                    </motion.div>
                  ) : (
                    <motion.div key="cart-text" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex items-center gap-2">
                      <ShoppingBag size={14} className="group-hover:-translate-y-0.5 transition-transform" />
                      <span className="text-xs tracking-widest">CART</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Link>
            </motion.div>

            <motion.button layout onClick={() => setIsMobileMenuOpen(true)} className="md:hidden flex items-center justify-center text-white w-10 h-10 hover:bg-white/10 rounded-full">
              <Menu size={20} />
            </motion.button>
          </motion.div>

          {/* Mega Menu Overlay (Desktop) */}
          <AnimatePresence mode="wait">
            {activeMenu && (
              <motion.div
                key={activeMenu}
                onMouseEnter={() => setActiveMenu(activeMenu)}
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -5, scale: 0.98 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="absolute top-[110%] left-0 right-0 mx-auto w-[95vw] max-w-5xl pointer-events-auto z-40 bg-[#0f0f0f] border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
              >
                <div className="flex flex-col md:flex-row h-auto md:h-[350px]">
                  {/* Left: Links */}
                  <div className="w-full md:w-1/3 p-8 flex flex-col justify-between bg-neutral-900/50">
                    <div>
                      <h3 className="text-stone-500 text-xs font-bold uppercase tracking-[0.2em] mb-6">{activeMenu}</h3>
                      <ul className="space-y-3">
                        {navData[activeMenu].links.map((linkItem, i) => (
                          <motion.li 
                            key={linkItem.label}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                          >
                            <Link 
                              to={linkItem.href} 
                              onClick={handleLinkClick}
                              className="group flex items-center gap-2 text-lg font-bold text-white hover:text-stone-400 transition-colors"
                            >
                              <span className="w-0 group-hover:w-2 h-[1px] bg-white transition-all duration-300"></span>
                              {linkItem.label}
                            </Link>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                    <Link 
                        to={navData[activeMenu].url} 
                        onClick={handleLinkClick} 
                        className="mt-8 md:mt-0 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-stone-400 hover:text-white transition-colors"
                    >
                      View All {activeMenu} <ArrowRight size={14} />
                    </Link>
                  </div>

                  {/* Right: Featured Content */}
                  <div className="relative w-full md:w-2/3 overflow-hidden group min-h-[250px]">
                    <Link to={navData[activeMenu].featured.href} onClick={handleLinkClick} className="block w-full h-full">
                      <img 
                        src={navData[activeMenu].featured.image} 
                        alt="Featured" 
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                      
                      <div className="absolute bottom-8 left-8 p-4">
                        <span className="inline-block px-3 py-1 bg-white text-black text-[10px] font-bold uppercase tracking-widest mb-3 rounded-full">Featured</span>
                        <h2 className="text-3xl md:text-4xl font-black italic text-white uppercase tracking-tighter mb-2">{navData[activeMenu].featured.title}</h2>
                        <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest group-hover:gap-4 transition-all">
                          Explore Collection <ArrowRight size={16} />
                        </span>
                      </div>
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.header>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ clipPath: "circle(0% at 95% 5%)" }}
            animate={{ clipPath: "circle(150% at 95% 5%)" }}
            exit={{ clipPath: "circle(0% at 95% 5%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[60] bg-[#0a0a0a] text-white flex flex-col px-8 pt-24"
          >
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-8 right-8 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-all"
            >
              <X size={24} />
            </button>

            <nav className="space-y-6 relative z-10 overflow-y-auto pb-10 flex-grow">
              {Object.keys(navData).map((label, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + (i * 0.1), duration: 0.5 }}
                >
                  <div className="border-b border-white/10 pb-4">
                    <div className="flex items-center justify-between group">
                      <Link
                        to={navData[label].url}
                        onClick={handleLinkClick}
                        className="text-4xl font-black italic uppercase tracking-tighter text-white hover:text-stone-300 transition-colors"
                      >
                        {label}
                      </Link>

                      <button 
                         onClick={(e) => toggleMobileSubmenu(label, e)}
                         className="p-4 text-stone-600 hover:text-white transition-colors"
                      >
                        <ChevronDown 
                            size={24} 
                            className={cn("transition-transform duration-300", mobileSubmenu === label ? "rotate-180" : "rotate-0")} 
                        />
                      </button>
                    </div>
                    
                    <AnimatePresence>
                      {mobileSubmenu === label && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden pt-4 space-y-3 pl-2"
                        >
                          {navData[label].links.map(linkItem => (
                            <li key={linkItem.label}>
                              <Link 
                                to={linkItem.href} 
                                onClick={handleLinkClick}
                                className="block text-stone-400 hover:text-white text-lg font-medium"
                              >
                                {linkItem.label}
                              </Link>
                            </li>
                          ))}
                          <li className="pt-2">
                             <Link
                                to={navData[label].url}
                                onClick={handleLinkClick}
                                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white"
                             >
                                View All <ArrowRight size={14} />
                             </Link>
                          </li>
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              ))}
            </nav>

            {/* Mobile Footer Links */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="py-8 mt-auto border-t border-white/10 flex items-center justify-between"
            >
                <Link 
                  to="/login" 
                  onClick={handleLinkClick}
                  className="flex items-center gap-3 text-lg font-bold text-stone-300 hover:text-white transition-colors"
                >
                  <User size={22} />
                  Login / Register
                </Link>
                
                <Link 
                  to="/cart" 
                  onClick={handleLinkClick}
                  className="flex items-center gap-3 text-lg font-bold text-stone-300 hover:text-white transition-colors relative"
                >
                  <ShoppingBag size={22} />
                  Cart
                </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;