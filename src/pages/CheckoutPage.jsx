import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Lock, ChevronLeft, Truck, CheckCircle2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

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
    // Simulate API call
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
      className="min-h-screen bg-[#050505] text-white pt-24 pb-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Side: Forms */}
        <div className="lg:col-span-7 space-y-8">
          <Link to="/cart" className="flex items-center gap-2 text-stone-500 hover:text-white transition-colors mb-8 group">
            <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-bold uppercase tracking-widest">Back to Cart</span>
          </Link>

          <section>
            <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-6 flex items-center gap-3">
              <Truck size={24} /> Shipping Details
            </h2>
            <form className="grid grid-cols-2 gap-4">
              <input placeholder="First Name" className="col-span-1 bg-[#0a0a0a] border border-white/10 rounded-xl p-4 focus:border-white/30 outline-none transition-all" />
              <input placeholder="Last Name" className="col-span-1 bg-[#0a0a0a] border border-white/10 rounded-xl p-4 focus:border-white/30 outline-none transition-all" />
              <input placeholder="Address" className="col-span-2 bg-[#0a0a0a] border border-white/10 rounded-xl p-4 focus:border-white/30 outline-none transition-all" />
              <input placeholder="City" className="col-span-1 bg-[#0a0a0a] border border-white/10 rounded-xl p-4 focus:border-white/30 outline-none transition-all" />
              <input placeholder="Zip Code" className="col-span-1 bg-[#0a0a0a] border border-white/10 rounded-xl p-4 focus:border-white/30 outline-none transition-all" />
            </form>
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

          <button 
            onClick={handlePayment}
            disabled={isProcessing}
            className="w-full bg-white text-black font-black uppercase tracking-[0.2em] py-5 rounded-2xl hover:bg-stone-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
          >
            {isProcessing ? (
              <motion.div 
                animate={{ rotate: 360 }} 
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                className="w-6 h-6 border-2 border-black border-t-transparent rounded-full"
              />
            ) : (
              <>Pay ${total.toFixed(2)} <CheckCircle2 size={20} /></>
            )}
          </button>
        </div>

        {/* Right Side: Order Summary */}
        <div className="lg:col-span-5">
          <div className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-8 sticky top-32">
            <h3 className="text-xl font-black italic uppercase mb-6">In Your Bag</h3>
            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 mb-6 custom-scrollbar">
              {cartItems.map((item) => (
                <div key={item.cartItemId} className="flex gap-4">
                  <div className="w-16 h-16 bg-[#141414] rounded-lg overflow-hidden shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale" />
                  </div>
                  <div className="flex-grow">
                    <p className="text-sm font-bold uppercase truncate">{item.name}</p>
                    <p className="text-xs text-stone-500">Qty: {item.quantity} • Size: {item.size}</p>
                  </div>
                  <p className="text-sm font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>

            <div className="space-y-2 pt-6 border-t border-white/5 text-sm">
              <div className="flex justify-between text-stone-400">
                <span>Subtotal</span>
                <span className="text-white">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-stone-400">
                <span>Shipping</span>
                <span className="text-white">{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-xl font-black uppercase pt-4">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CheckoutPage;