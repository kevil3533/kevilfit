import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Plus, Check } from 'lucide-react'; 
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from "../context/CartContext";

// Utility for Tailwind class merging
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// ==============================
// 1. PRODUCT DATABASE
// ==============================
export const PRODUCTS = [
  // --- OVERSIZED TEES ---
  {
    id: 1,
    name: 'Oversized "Origins" Tee',
    category: 'Oversized Tees',
    price: 45,
    image: 'https://skream.in/cdn/shop/files/skreamoversizedt-shirtBLACKBACKOSTEE2_977590fd-fb91-4519-bea7-6c387e04f811.webp?v=1740749882&width=1946',
    tag: 'Best Seller'
  },
  {
    id: 2,
    name: 'Heavyweight Iron Tee',
    category: 'Oversized Tees',
    price: 48,
    image: 'https://skream.in/cdn/shop/files/7_SKREAMOVERSIZEDTSHIRTUNISEXFORMENANDWOMEN_7f4e12e2-50b4-44e5-9a54-fc14cbc513d4.webp?v=1725634318&width=1946',
    tag: 'Limited'
  },
  {
    id: 3,
    name: 'Acid Wash Box Tee',
    category: 'Oversized Tees',
    price: 50,
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1887&auto=format&fit=crop',
  },
  {
    id: 4,
    name: 'Legacy Drop Tee',
    category: 'Oversized Tees',
    price: 42,
    image: 'https://www.passift.com/cdn/shop/files/leg1.png?v=1738607640&width=533',
  },
  {
    id: 5,
    name: 'Raw Edge Pump Cover',
    category: 'Oversized Tees',
    price: 45,
    image: 'https://images.unsplash.com/photo-1564859228273-274232fdb516?q=80&w=1887&auto=format&fit=crop',
    tag: 'Trending'
  },

  // --- COMPRESSION ---
  {
    id: 6,
    name: 'Stealth Compression Top',
    category: 'Compression',
    price: 55,
    image: 'https://m.media-amazon.com/images/I/71-aCO9YgJL._AC_UY1100_.jpg',
    tag: 'New'
  },
  {
    id: 7,
    name: 'Armor Long Sleeve',
    category: 'Compression',
    price: 60,
    image: 'https://assets.myntassets.com/w_360,q_50,,dpr_2,fl_progressive,f_webp/assets/images/17335672/2022/4/4/fe150e01-717c-4a32-b73d-2c884d9352001649074032593-UA-Tech-20-LS-9091649074032475-1.jpg',
  },
  {
    id: 8,
    name: 'Aero-Fit Heat Gear',
    category: 'Compression',
    price: 52,
    image: 'https://numann.in/cdn/shop/files/89000014950_8.jpg?v=1736924851&width=1445',
  },
  {
    id: 9,
    name: 'Cobalt Pro Guard',
    category: 'Compression',
    price: 58,
    image: 'https://images.squarespace-cdn.com/content/v1/5bec7db51aef1d5729201b50/212082c6-f50a-467a-b5df-3c64c79707b6/ezgif-1-6712953b79.jpg',
  },
  {
    id: 10,
    name: 'Carbon Base Layer',
    category: 'Compression',
    price: 45,
    image: 'https://www.tradeinn.com/f/13606/136061919_2/massi-thermetic-evolution-carbon-long-sleeve-base-layer.webp',
  },

  // --- HOODIES & JACKETS ---
  {
    id: 11,
    name: 'V2 Heavyweight Hoodie',
    category: 'Hoodies & Jackets',
    price: 85,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1887&auto=format&fit=crop',
    tag: 'Restocked'
  },
  {
    id: 12,
    name: 'Onyx Bomber Jacket',
    category: 'Hoodies & Jackets',
    price: 110,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1936&auto=format&fit=crop',
  },
  {
    id: 13,
    name: 'Shadow Windbreaker',
    category: 'Hoodies & Jackets',
    price: 95,
    image: 'https://www.mistertennis.com/images/2025-media-03/mizuno-frontier-shadow-giacca-da-tennis-uomo-black-62gec002-09_A.jpg',
  },
  {
    id: 14,
    name: 'Training Tech Vest',
    category: 'Hoodies & Jackets',
    price: 75,
    image: 'https://i0.wp.com/sportfits.com/wp-content/uploads/2017/10/jordan-23-tech-vest-3.jpg',
  },
  {
    id: 15,
    name: 'Thermal Lift Zip',
    category: 'Hoodies & Jackets',
    price: 88,
    image: 'https://thelastlift.com/cdn/shop/products/indygena-pania-ladies-thermal-top-2020-pure-black-s-indygena-12034349269062.jpg?v=1616214198',
  },

  // --- NEW ARRIVALS ---
  {
    id: 16,
    name: 'Core Training Shorts',
    category: 'New Arrivals',
    price: 38,
    image: 'https://images-static.nykaa.com/media/catalog/product/1/a/1aab432RACSTL0015B_3.jpg?tr=w-500',
    tag: 'New'
  },
  {
    id: 17,
    name: 'Phantom Joggers',
    category: 'New Arrivals',
    price: 65,
    image: 'https://wolfit.in/cdn/shop/files/2J7A0951_30bec254-aba3-4ebf-aae2-a8d7e72ab719.jpg?v=1767220110',
  },
  {
    id: 18,
    name: 'Voltage Graphic Tee',
    category: 'New Arrivals',
    price: 40,
    image: 'https://m.media-amazon.com/images/I/51kb07RAgCL._SL1080_.jpg',
  },
  {
    id: 19,
    name: 'Hybrid Cargo Pants',
    category: 'New Arrivals',
    price: 78,
    image: 'https://fitbodyminded.com/cdn/shop/files/FITBODY0257_bbaa229e-fb2c-4119-8fdc-84ac76c0888e.jpg?v=1759493071&width=1080',
  },
  {
    id: 20,
    name: 'Split Hem Performance Top',
    category: 'New Arrivals',
    price: 42,
    image: 'https://i5.walmartimages.com/seo/Xijirk-Girls-Athletic-Tank-Tops-Split-Curved-Hem-Performance-Top-Sleeveless-Shirts-Gym-Yoga-Running-Workout-Girls-Clothes-Girls-Girls-Tops-Size-2-3-Y_881ffc3d-2210-4ba8-bea8-9a03b474541c.abd1f860fcafd8bd905ba8b88bc5f622.jpeg',
  },

  // --- BEST SELLERS ---
  {
    id: 21,
    name: 'Elite Lifting Tank',
    category: 'Best Sellers',
    price: 32,
    image: 'https://deadlift.com.pl/wp-content/uploads/2021/11/IMG_31911.jpg',
    tag: 'Popular'
  },
  {
    id: 22,
    name: 'Relentless Stringer',
    category: 'Best Sellers',
    price: 28,
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop',
  },
  {
    id: 23,
    name: 'Pro Series Knee Sleeves',
    category: 'Best Sellers',
    price: 55,
    image: 'https://www.intheholegolf.com/img/copper-fit/copper-fit-pro-series-knee-sleeve-2.jpg',
  },
  {
    id: 24,
    name: 'Titan Leather Belt',
    category: 'Best Sellers',
    price: 95,
    image: 'https://titan.fitness/cdn/shop/files/429961_03.jpg?v=1767813044&width=1445',
  },
  {
    id: 25,
    name: 'Infinity Crew Socks',
    category: 'Best Sellers',
    price: 15,
    image: 'https://m.media-amazon.com/images/I/41JeaYCzSvL._AC_UY1100_.jpg',
  },
];

// --- SLUG CONFIG ---
const SLUG_MAP = {
  'new-arrivals': 'New Arrivals',
  'best-sellers': 'Best Sellers',
  'oversized-tees': 'Oversized Tees',
  'compression': 'Compression',
  'hoodies-jackets': 'Hoodies & Jackets',
  'performance': 'Compression'
};

const REVERSE_SLUG_MAP = {
  'New Arrivals': 'new-arrivals',
  'Best Sellers': 'best-sellers',
  'Oversized Tees': 'oversized-tees',
  'Compression': 'compression',
  'Hoodies & Jackets': 'hoodies-jackets',
  'All': ''
};

const categories = ['All', 'New Arrivals', 'Best Sellers', 'Oversized Tees', 'Compression', 'Hoodies & Jackets'];

// ==============================
// 2. MAIN APPAREL PAGE COMPONENT
// ==============================
const ApparelPage = () => {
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
      navigate('/apparel');
    } else {
      const slug = REVERSE_SLUG_MAP[cat];
      if (slug) {
        navigate(`/apparel/${slug}`);
      }
    }
  };

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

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
              {activeCategory === 'All' ? 'Apparel' : activeCategory}<span className="text-stone-700">.</span>
            </h1>
            <p className="text-stone-400 max-w-md text-lg leading-relaxed">
              Forged for high-intensity performance. Designed to withstand the iron.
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
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 shrink-0">
          <div className="sticky top-40">
            <h3 className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] mb-8 text-stone-600">
              <Filter size={12} /> Browse Collection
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
                <p className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Elite Access</p>
                <p className="text-sm text-stone-300">Free shipping on all orders over $150. Gear up.</p>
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
                <p className="text-stone-500 font-bold uppercase tracking-widest">Zero items detected.</p>
                <button onClick={() => handleCategoryClick('All')} className="mt-4 text-white underline underline-offset-4 text-sm">Return to Base</button>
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
    navigate(`/product/${product.id}`);
  };

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    addToCart(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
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
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-70 group-hover:opacity-100"
        />

        {/* Quick Add Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent flex items-end p-8 opacity-0 group-hover:opacity-100 transition-all duration-500">
          <button 
            onClick={handleQuickAdd}
            disabled={isAdded}
            className={cn(
              "w-full py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 translate-y-8 group-hover:translate-y-0 transition-all duration-500 shadow-2xl",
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

export default ApparelPage;