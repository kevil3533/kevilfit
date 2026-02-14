import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShieldCheck, Tag } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const FREE_SHIPPING_THRESHOLD = 150;

const CartPage = () => {
  const { cartItems, updateQuantity, removeItem } = useCart();
  const [promoCode, setPromoCode] = useState("");
  const navigate = useNavigate(); // Initialize navigation

  // Calculations
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = (subtotal >= FREE_SHIPPING_THRESHOLD || cartItems.length === 0) ? 0 : 15;
  const total = subtotal + shipping;
  
  // Shipping Progress Calculation
  const shippingProgress = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
  const amountToFreeShipping = Math.max(FREE_SHIPPING_THRESHOLD - subtotal, 0);

  // Animation variants
  const pageVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.5, staggerChildren: 0.1 } },
    exit: { opacity: 0, transition: { duration: 0.3 } }
  };

  return (
    <motion.div 
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="min-h-screen bg-[#050505] text-white pt-32 pb-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <motion.div layout className="mb-12">
          <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter mb-4">
            Your Cart
          </h1>
          <div className="h-[1px] w-full bg-gradient-to-r from-white/20 to-transparent" />
        </motion.div>

        <AnimatePresence mode="wait">
          {cartItems.length === 0 ? (
            // ================= EMPTY STATE =================
            <motion.div 
              key="empty-cart"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center justify-center py-24 text-center"
            >
              <motion.div 
                animate={{ boxShadow: ["0px 0px 0px 0px rgba(255,255,255,0.1)", "0px 0px 0px 20px rgba(255,255,255,0)"] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-8"
              >
                <ShoppingBag size={40} className="text-stone-400" />
              </motion.div>
              <h2 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter mb-4">
                Your cart is empty
              </h2>
              <p className="text-stone-400 mb-8 max-w-md text-sm md:text-base">
                You haven't added anything to your cart yet. Time to gear up and push your limits.
              </p>
              <Link 
                to="/apparel"
                className="px-10 py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-stone-200 active:scale-95 transition-all"
              >
                Start Shopping
              </Link>
            </motion.div>
          ) : (
            // ================= CART CONTENT =================
            <motion.div 
              key="cart-content"
              layout
              className="flex flex-col lg:flex-row gap-12"
            >
              {/* Left Column: Cart Items */}
              <div className="w-full lg:w-2/3 flex flex-col gap-6">
                
                {/* Shipping Progress Bar */}
                <motion.div layout className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-6">
                  <div className="flex justify-between items-end mb-3">
                    <p className="text-sm font-bold uppercase tracking-widest text-stone-300">
                      {shippingProgress >= 100 
                        ? "🎉 You unlocked free shipping!" 
                        : `Add $${amountToFreeShipping.toFixed(2)} for free shipping`
                      }
                    </p>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${shippingProgress}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="h-full bg-white relative"
                    >
                      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-black/20 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
                    </motion.div>
                  </div>
                </motion.div>

                {/* Items List */}
                <motion.div layout className="space-y-4">
                  <AnimatePresence>
                    {cartItems.map((item) => (
                      <motion.div 
                        key={item.cartItemId}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95, x: -20 }}
                        className="flex flex-col sm:flex-row gap-6 bg-[#0a0a0a] hover:bg-[#0f0f0f] p-4 rounded-2xl border border-white/5 hover:border-white/10 transition-colors relative group"
                      >
                        {/* Product Image */}
                        <div className="w-full sm:w-32 h-32 bg-[#141414] rounded-xl overflow-hidden shrink-0 relative">
                          <img 
                            src={item.image} 
                            alt={item.name} 
                            className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                          />
                        </div>

                        {/* Product Details */}
                        <div className="flex-grow flex flex-col justify-between py-1">
                          <div className="flex justify-between items-start pr-8 sm:pr-14">
                            <div>
                              <p className="text-[10px] font-bold uppercase tracking-widest text-stone-500 mb-1">{item.category}</p>
                              <Link to={`/product/${item.id}`} className="text-lg sm:text-xl font-bold uppercase tracking-tight mb-2 hover:underline underline-offset-4 decoration-white/30">
                                {item.name}
                              </Link>
                              <div className="flex gap-3 text-xs text-stone-400 mt-1">
                                <span className="bg-white/5 px-2 py-1 rounded-md border border-white/5">Size: <span className="text-white">{item.size}</span></span>
                                <span className="bg-white/5 px-2 py-1 rounded-md border border-white/5">Color: <span className="text-white">{item.color || 'Standard'}</span></span>
                              </div>
                            </div>
                            <p className="hidden sm:block text-lg font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                          </div>

                          <div className="flex items-center justify-between mt-6 sm:mt-0">
                            <div className="flex items-center gap-2 bg-black px-2 py-1.5 rounded-lg border border-white/10">
                              <button onClick={() => updateQuantity(item.cartItemId, -1)} className="p-1 text-stone-500 hover:text-white hover:bg-white/10 rounded-md transition-colors">
                                <Minus size={14} />
                              </button>
                              <span className="w-6 text-center text-sm font-bold">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.cartItemId, 1)} className="p-1 text-stone-500 hover:text-white hover:bg-white/10 rounded-md transition-colors">
                                <Plus size={14} />
                              </button>
                            </div>
                            <p className="sm:hidden text-lg font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                          </div>
                        </div>

                        {/* Remove Button */}
                        <button 
                          onClick={() => removeItem(item.cartItemId)}
                          className="absolute top-4 right-4 p-2 text-stone-600 hover:text-white hover:bg-white/10 rounded-lg transition-all z-10"
                        >
                          <Trash2 size={18} />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              </div>

              {/* Right Column: Order Summary */}
              <motion.div layout className="w-full lg:w-1/3">
                <div className="bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 sticky top-32 shadow-2xl">
                  <h2 className="text-2xl font-black italic uppercase tracking-tighter mb-6">Order Summary</h2>
                  
                  {/* Promo Code */}
                  <div className="mb-6 flex gap-2">
                    <div className="relative flex-grow">
                      <Tag size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
                      <input 
                        type="text" 
                        placeholder="Promo code"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="w-full bg-black border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white placeholder:text-stone-600 focus:outline-none focus:border-white/30 uppercase"
                      />
                    </div>
                    <button className="px-4 bg-white/5 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-widest rounded-xl border border-white/10 transition-colors">
                      Apply
                    </button>
                  </div>

                  <div className="space-y-4 mb-6 text-sm">
                    <div className="flex justify-between text-stone-400">
                      <span>Subtotal</span>
                      <span className="text-white">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-stone-400">
                      <span>Estimated Shipping</span>
                      <span className="text-white">{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
                    </div>
                    <div className="h-[1px] w-full bg-gradient-to-r from-white/10 to-transparent my-4" />
                    <div className="flex justify-between items-end">
                      <span className="text-base font-bold uppercase tracking-widest text-stone-400">Total</span>
                      <motion.span 
                        key={total} 
                        initial={{ opacity: 0.5, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-3xl font-black"
                      >
                        ${total.toFixed(2)}
                      </motion.span>
                    </div>
                  </div>

                  {/* NAVIGATE TO CHECKOUT */}
                  <button 
                    onClick={() => navigate('/checkout')}
                    className="w-full bg-white text-black font-black uppercase tracking-widest py-4 rounded-xl hover:bg-stone-200 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group mb-4"
                  >
                    Secure Checkout
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>

                  <div className="flex items-center justify-center gap-2 text-xs text-stone-500 mt-6">
                    <ShieldCheck size={14} className="text-stone-400" />
                    <span>Secure encrypted checkout</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default CartPage;