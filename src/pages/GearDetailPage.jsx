import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingBag, ShieldCheck, Check } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useCart } from '../context/CartContext'; // Ensure this path matches your project

// Import the data from your Gear page
import { GEAR_PRODUCTS } from './GearPage';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Gear sizes (Sleeves, Belts, etc.)
const SIZES = ['S', 'M', 'L', 'XL'];

const GearDetailPage = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [selectedSize, setSelectedSize] = useState('L');
  const [isAdded, setIsAdded] = useState(false);

  const product = GEAR_PRODUCTS.find((p) => p.id === parseInt(productId));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [productId]);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center">
        <h2 className="text-4xl font-black italic uppercase tracking-tighter mb-4">Gear Not Found</h2>
        <button onClick={() => navigate('/gear')} className="text-stone-400 hover:text-white underline underline-offset-4 transition-colors">
          Return to Armoury
        </button>
      </div>
    );
  }

  // Check if category includes 'belts' or 'sleeves' (case-insensitive)
  const categoryLower = product.category.toLowerCase();
  const needsSize = categoryLower.includes('belts') || categoryLower.includes('sleeves');

  const handleAddToCart = () => {
    // If it doesn't need a size, we pass 'Standard'
    const sizeToPass = needsSize ? selectedSize : 'Standard';
    
    addToCart({
      ...product,
      size: sizeToPass
    });

    // Visual feedback
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#050505] text-white pt-32 pb-20 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-stone-400 hover:text-white transition-colors mb-12 text-sm font-bold uppercase tracking-widest"
        >
          <ArrowLeft size={16} /> Back to Armoury
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Product Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden bg-neutral-900 border border-white/10 md:sticky md:top-32"
          >
            {product.tag && (
              <div className="absolute top-6 left-6 z-10 px-4 py-2 bg-white text-black text-[10px] font-black uppercase tracking-widest shadow-xl">
                {product.tag}
              </div>
            )}
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Product Info */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col justify-center py-8"
          >
            <div>
              <p className="text-stone-500 text-xs font-bold uppercase tracking-[0.3em] mb-4">
                {product.category}
              </p>
              <h1 className="text-5xl md:text-6xl font-black italic uppercase tracking-tighter leading-none mb-6">
                {product.name}
              </h1>
              <p className="text-4xl font-black font-mono text-white mb-8">
                ${product.price}
              </p>
              <p className="text-stone-400 text-base leading-relaxed max-w-lg mb-8">
                Forged from high-grade materials, this equipment is engineered to handle extreme loads and provide unwavering support during your heaviest sets. Tested by elite athletes, built for the trenches.
              </p>
            </div>

            <div className="h-[1px] w-full bg-stone-800 my-8" />

            {/* Conditionally render sizes based on category */}
            {needsSize ? (
              <div className="mb-10">
                <div className="flex justify-between items-end mb-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-stone-400">Select Size</span>
                  <button className="flex items-center gap-1 text-xs font-bold text-stone-500 hover:text-white transition-colors underline underline-offset-4">
                    Sizing Chart
                  </button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {SIZES.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        "w-14 h-14 border flex items-center justify-center text-sm font-black uppercase transition-all duration-300",
                        selectedSize === size 
                          ? "bg-white text-black border-white shadow-lg shadow-white/10" 
                          : "bg-transparent text-stone-400 border-white/20 hover:border-white hover:text-white"
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mb-10 text-xs font-bold uppercase tracking-widest text-stone-500 bg-white/5 inline-block py-2 px-4 rounded-lg w-fit">
                One Size Fits All — Standard
              </div>
            )}

            {/* Add to Cart Button */}
            <button 
              onClick={handleAddToCart}
              disabled={isAdded}
              className={cn(
                "w-full py-6 font-black text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-4 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-xl",
                isAdded 
                  ? "bg-green-600 text-white" 
                  : "bg-white text-black hover:bg-stone-200 shadow-white/5"
              )}
            >
              {isAdded ? (
                <>
                  <Check size={20} /> Added to Cart
                </>
              ) : (
                <>
                  <ShoppingBag size={20} /> Add to Cart — ${product.price}
                </>
              )}
            </button>

            {/* Spec List */}
            <div className="mt-12 space-y-4">
              <div className="flex justify-between items-center py-4 border-b border-stone-800/50">
                <span className="text-xs font-bold uppercase tracking-widest text-stone-500">Warranty</span>
                <span className="flex items-center gap-2 text-sm font-bold text-stone-300"><ShieldCheck size={16}/> Lifetime Guarantee</span>
              </div>
              <div className="flex justify-between items-center py-4 border-b border-stone-800/50">
                <span className="text-xs font-bold uppercase tracking-widest text-stone-500">Usage</span>
                <span className="text-sm font-bold text-stone-300">Powerlifting / Strongman</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default GearDetailPage;