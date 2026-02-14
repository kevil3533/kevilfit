import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ShoppingBag, Ruler, X, Check } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Import the data from your main page
import { PRODUCTS } from './ApparelPage';
// Import your cart context
import { useCart } from '../context/CartContext';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

const ProductDetailPage = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart(); // Pull in the addToCart function
  const [selectedSize, setSelectedSize] = useState('L');
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const product = PRODUCTS.find((p) => p.id === parseInt(productId));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [productId]);

  const handleAddToCart = () => {
    // Add the product to the cart along with the user's selected size
    addToCart({ ...product, size: selectedSize });
    
    // Show visual confirmation without redirecting
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  if (!product) {
    return (
      <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center">
        <h2 className="text-4xl font-black italic uppercase tracking-tighter mb-4">Product Not Found</h2>
        <button onClick={() => navigate('/apparel')} className="text-stone-400 hover:text-white underline underline-offset-4 transition-colors">
          Return to Apparel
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
          Back to Catalog
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-start">
          
          {/* Product Image Section */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-stone-900 md:sticky md:top-32"
          >
            {product.tag && (
              <div className="absolute top-6 left-6 z-10 px-4 py-2 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-full shadow-2xl">
                {product.tag}
              </div>
            )}
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </motion.div>

          {/* Product Info Section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col"
          >
            <div>
              <p className="text-stone-500 text-xs font-bold uppercase tracking-[0.4em] mb-4">
                {product.category}
              </p>
              <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-[0.9] mb-6">
                {product.name}
              </h1>
              <p className="text-4xl font-black italic text-white mb-8">
                ${product.price}
              </p>
              <p className="text-stone-400 text-lg leading-relaxed max-w-lg">
                Engineered for maximum performance. This piece represents the pinnacle of our current collection, designed specifically to handle high-intensity movement while maintaining a premium aesthetic.
              </p>
            </div>

            <div className="h-[1px] w-full bg-stone-800 my-10" />

            {/* Size Selector */}
            <div className="mb-10">
              <div className="flex justify-between items-end mb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-stone-500">Select Size</span>
                <button 
                  onClick={() => setIsSizeGuideOpen(true)}
                  className="flex items-center gap-1.5 text-xs font-bold text-stone-400 hover:text-white transition-colors border-b border-stone-700 hover:border-white pb-1"
                >
                  <Ruler size={14} /> Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-3">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "w-16 h-16 rounded-xl flex items-center justify-center text-sm font-black uppercase transition-all duration-300 border-2",
                      selectedSize === size 
                        ? "bg-white border-white text-black scale-105" 
                        : "bg-transparent border-stone-800 text-stone-500 hover:border-stone-600 hover:text-white"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart Button */}
            <button 
              onClick={handleAddToCart}
              disabled={isAdded}
              className={cn(
                "w-full py-6 rounded-2xl font-black text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-4 transition-all duration-500 shadow-xl",
                isAdded 
                  ? "bg-green-500 text-white" 
                  : "bg-white text-black hover:bg-stone-200 hover:scale-[1.02] active:scale-[0.98]"
              )}
            >
              {isAdded ? (
                <>
                  <Check size={20} /> Added to Bag
                </>
              ) : (
                <>
                  <ShoppingBag size={20} /> Add to Cart — ${product.price}
                </>
              )}
            </button>

            {/* Specifications */}
            <div className="mt-12 grid grid-cols-1 gap-1">
              {[
                { label: 'Materials', value: '95% Cotton, 5% Elastane' },
                { label: 'Fit', value: 'True to Size / Athletic' },
                { label: 'Care', value: 'Cold Wash / Hang Dry' },
                { label: 'Shipping', value: 'Express Worldwide' }
              ].map((spec) => (
                <div key={spec.label} className="flex justify-between items-center py-4 border-b border-stone-800/50">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500">{spec.label}</span>
                  <span className="text-sm font-bold text-stone-200">{spec.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Size Guide Modal */}
      <AnimatePresence>
        {isSizeGuideOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSizeGuideOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] cursor-zoom-out"
            />
            <motion.div 
              initial={{ opacity: 0, y: 100, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.95 }}
              className="fixed inset-x-6 bottom-6 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-xl bg-stone-900 border border-stone-800 p-8 md:p-12 rounded-[2.5rem] z-[101] shadow-2xl"
            >
              <button 
                onClick={() => setIsSizeGuideOpen(false)}
                className="absolute top-8 right-8 text-stone-500 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>

              <h3 className="text-3xl font-black italic uppercase tracking-tighter mb-8">Size Guide</h3>
              
              <div className="overflow-hidden rounded-2xl border border-stone-800">
                <table className="w-full text-left text-sm">
                  <thead className="bg-stone-800/50 text-stone-400 uppercase text-[10px] tracking-widest">
                    <tr>
                      <th className="px-6 py-4">Size</th>
                      <th className="px-6 py-4">Chest (cm)</th>
                      <th className="px-6 py-4">Waist (cm)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-800 text-stone-300">
                    {[
                      { s: 'S', c: '88-94', w: '76-82' },
                      { s: 'M', c: '95-101', w: '83-89' },
                      { s: 'L', c: '102-108', w: '90-96' },
                      { s: 'XL', c: '109-115', w: '97-103' },
                      { s: 'XXL', c: '116-122', w: '104-110' },
                    ].map((row) => (
                      <tr key={row.s} className={cn(selectedSize === row.s && "bg-white/5 text-white")}>
                        <td className="px-6 py-4 font-black">{row.s}</td>
                        <td className="px-6 py-4">{row.c}</td>
                        <td className="px-6 py-4">{row.w}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <p className="mt-8 text-stone-500 text-xs leading-relaxed italic">
                * Measurements are provided as a guide. For a more "oversized" street fit, we recommend sizing up one level.
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ProductDetailPage;