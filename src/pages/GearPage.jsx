import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Plus, Check } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

// Utility for Tailwind class merging
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// ==============================
// 1. GEAR DATABASE
// ==============================
export const GEAR_PRODUCTS = [
  {
    id: 1,
    name: "Titan Leather Belt",
    category: "Lifting Belts",
    price: 110,
    image: "https://cultstore.com/cdn/shop/files/1_62ad8b80-3f3e-471d-a10d-15ab48f2a012.jpg?v=1748502194",
    tag: "Best Seller"
  },
  {
    id: 2,
    name: "V2 Knee Sleeves",
    category: "Knee Sleeves",
    price: 65,
    image: "https://getflytex.co/cdn/shop/files/61_4d454767-1145-4fbc-8b0e-553877a83a7d.png?v=1754388712",
    tag: "New"
  },
  {
    id: 3,
    name: "Heavy Duty Wraps",
    category: "Wrist Wraps",
    price: 35,
    image: "https://m.media-amazon.com/images/I/81bPir3QfJL.jpg",
  },
  {
    id: 4,
    name: "Assault Gym Bag",
    category: "Gym Bags",
    price: 85,
    image: "https://www.wodarmour.in/cdn/shop/products/armour-gym-and-travel-bag-with-carabiner-wodarmour-16.jpg?v=1757152372",
  },
  {
    id: 5,
    name: "Tactical Bottle 2L",
    category: "Accessories",
    price: 45,
    image: "https://cdn11.bigcommerce.com/s-r4y8z95iew/images/stencil/1280x1280/products/596/32325/Contact_Gear_2L_South_African_Style_Water_Bottle_-_Olive_-_Primary__99833.1737691933.jpg?c=2?imbypass=on",
  },
  {
    id: 6,
    name: "Lever Belt Pro",
    category: "Lifting Belts",
    price: 140,
    image: "https://www.gymreapers.com/cdn/shop/files/10mm-single-prong-belt-black-white-stacked.png?v=1720469777&width=2048",
  },
  {
    id: 7,
    name: "Elbow Sleeves",
    category: "Knee Sleeves", 
    price: 55,
    image: "https://www.sstoncricket.com/wp-content/uploads/2023/04/SS-Pro-Super-Elbow-Sleeve-for-Men-and-Boys-scaled.jpg",
  },
  {
    id: 8,
    name: "Lifting Straps",
    category: "Wrist Wraps",
    price: 25,
    image: "https://cdn.shopify.com/s/files/1/0098/8822/products/SiliconeLiftingStrapsBlackI1A4S-BBBB180.jpg?v=1678781478",
  },
  {
    id: 9,
    name: "Nylon Performance Belt",
    category: "Lifting Belts",
    price: 45,
    image: "https://m.media-amazon.com/images/I/71ONLY7W2NL._AC_UF894,1000_QL80_.jpg",
    tag: "Lightweight"
  },
  {
    id: 10,
    name: "Liquid Grip Chalk",
    category: "Accessories",
    price: 15,
    image: "https://www.muscleape.in/cdn/shop/files/209.png?v=1745225537&width=1445",
  },
  {
    id: 11,
    name: "Figure 8 Straps",
    category: "Wrist Wraps",
    price: 30,
    image: "https://blog.warmbody-coldmind.com/wp-content/uploads/2023/10/WBCM-Figure-8-Lifting-Straps-1024x1024.webp",
    tag: "Strongman"
  },
  {
    id: 12,
    name: "Commuter Backpack",
    category: "Gym Bags",
    price: 95,
    image: "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?q=80&w=1974&auto=format&fit=crop",
  },
  {
    id: 13,
    name: "Compression Shin Guards",
    category: "Knee Sleeves",
    price: 40,
    image: "https://syncoshop.com/cdn/shop/files/Synco_knee_sleeve_guard.jpg?v=1748584607",
  },
  {
    id: 14,
    name: "Weighted Dip Belt",
    category: "Lifting Belts",
    price: 75,
    image: "https://m.media-amazon.com/images/I/71Y3cjD18VL._AC_UF894,1000_QL80_.jpg",
  },
  {
    id: 15,
    name: "Microfiber Gym Towel",
    category: "Accessories",
    price: 22,
    image: "https://m.media-amazon.com/images/I/51taNsYY3dL._AC_UF1000,1000_QL80_.jpg",
  },
  {
    id: 16,
    name: "Canvas Duffle Weekender",
    category: "Gym Bags",
    price: 60,
    image: "https://www.monabindia.com/cdn/shop/files/MC-236C.jpg?v=1761040843&width=2048",
  }
];

// --- SLUG CONFIG ---
const SLUG_MAP = {
  'lifting-belts': 'Lifting Belts',
  'knee-sleeves': 'Knee Sleeves',
  'wrist-wraps': 'Wrist Wraps',
  'gym-bags': 'Gym Bags',
  'accessories': 'Accessories',
};

const REVERSE_SLUG_MAP = {
  'Lifting Belts': 'lifting-belts',
  'Knee Sleeves': 'knee-sleeves',
  'Wrist Wraps': 'wrist-wraps',
  'Gym Bags': 'gym-bags',
  'Accessories': 'accessories'
};

const categories = ['All', 'Lifting Belts', 'Knee Sleeves', 'Wrist Wraps', 'Gym Bags', 'Accessories'];

// ==============================
// 2. MAIN GEAR PAGE COMPONENT
// ==============================
const GearPage = () => {
  const { categorySlug } = useParams(); 
  const navigate = useNavigate(); 
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
    if (categorySlug && SLUG_MAP[categorySlug]) {
      setActiveCategory(SLUG_MAP[categorySlug]);
    } else {
      setActiveCategory('All');
    }
  }, [categorySlug]);

  const handleCategoryClick = (cat) => {
    if (cat === 'All') {
      navigate('/gear'); 
    } else {
      const slug = REVERSE_SLUG_MAP[cat];
      if (slug) {
        navigate(`/gear/${slug}`); 
      }
    }
  };

  const filteredProducts = activeCategory === 'All' 
    ? GEAR_PRODUCTS 
    : GEAR_PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#050505] text-white pt-32 pb-20 px-6 md:px-12"
    >
      {/* Header Section */}
      <header className="max-w-7xl mx-auto mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter uppercase mb-4">
              {activeCategory === 'All' ? 'Gear' : activeCategory}<span className="text-stone-700">.</span>
            </h1>
            <p className="text-stone-400 max-w-md text-lg leading-relaxed">
              Precision-engineered tools for the modern athlete. Designed to withstand the heaviest loads.
            </p>
          </motion.div>

          <div className="flex items-center gap-6">
             <div className="hidden md:block h-[1px] w-24 bg-stone-800" />
             <span className="text-xs font-bold tracking-[0.3em] text-stone-500 uppercase">
               Showing {filteredProducts.length} Results
             </span>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16">
        {/* Navigation Sidebar */}
        <aside className="w-full md:w-64 shrink-0">
          <div className="sticky top-40">
            <h3 className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] mb-8 text-stone-600">
              <Filter size={12} /> Browse Armoury
            </h3>
            <ul className="space-y-6">
              {categories.map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => handleCategoryClick(cat)}
                    className={cn(
                      "group flex items-center gap-3 text-sm font-bold uppercase tracking-widest transition-all text-left",
                      activeCategory === cat ? "text-white" : "text-stone-600 hover:text-stone-400"
                    )}
                  >
                    <span className={cn(
                        "h-[1px] transition-all duration-300 bg-white",
                        activeCategory === cat ? "w-6" : "w-0 group-hover:w-4"
                    )} />
                    {cat}
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-20 p-6 border border-white/5 rounded-2xl bg-stone-900/20">
                <p className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Lifetime Warranty</p>
                <p className="text-sm text-stone-300">On all Pro Series belts and wraps. We stand behind our steel.</p>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="flex-grow">
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-x-8 gap-y-16"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </AnimatePresence>

            {filteredProducts.length === 0 && (
              <div className="col-span-full py-20 text-center">
                <p className="text-stone-500 font-bold uppercase tracking-widest">No gear found.</p>
                <button onClick={() => handleCategoryClick('All')} className="mt-4 text-white underline underline-offset-4 text-sm">View all gear</button>
              </div>
            )}
          </motion.div>
        </main>
      </div>
    </motion.div>
  );
};

// ==============================
// 3. PRODUCT CARD COMPONENT
// ==============================
const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleCardClick = () => {
    navigate(`/gear-product/${product.id}`);
  };

  const handleQuickAdd = (e) => {
    e.stopPropagation(); 
    if (addToCart) {
        addToCart({ ...product, size: 'Standard' });
    }
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      onClick={handleCardClick}
      className="group cursor-pointer"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-neutral-900 rounded-3xl mb-6 shadow-2xl">
        {product.tag && (
          <div className="absolute top-5 left-5 z-10 px-4 py-1.5 bg-white text-black text-[9px] font-black uppercase tracking-widest rounded-full">
            {product.tag}
          </div>
        )}
        
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110 opacity-70 group-hover:opacity-100"
        />

        {/* Hover Action Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent flex items-end p-8 opacity-0 group-hover:opacity-100 transition-all duration-500">
          <button 
            onClick={handleQuickAdd}
            disabled={isAdded}
            className={cn(
              "w-full py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 translate-y-8 group-hover:translate-y-0 transition-all duration-500",
              isAdded ? "bg-green-500 text-white" : "bg-white text-black hover:bg-stone-200"
            )}
          >
            {isAdded ? <><Check size={16} /> Added</> : <><Plus size={16} /> Quick Add</>}
          </button>
        </div>
      </div>

      <div className="flex justify-between items-start px-2">
        <div className="space-y-1">
          <p className="text-stone-600 text-[10px] font-bold uppercase tracking-[0.2em]">{product.category}</p>
          <h3 className="text-2xl font-black uppercase italic tracking-tighter leading-none group-hover:text-stone-300 transition-colors">
            {product.name}
          </h3>
        </div>
        <p className="text-xl font-black italic text-white">${product.price}</p>
      </div>
    </motion.div>
  );
};

export default GearPage;