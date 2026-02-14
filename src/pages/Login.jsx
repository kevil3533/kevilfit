import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, ArrowLeft, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const Login = () => {
  // State to toggle between Login and Register modes
  const [isLogin, setIsLogin] = useState(true);
  
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Dummy submit handler to show loading state
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      // Handle actual login/registration logic here based on `isLogin` state
      console.log(isLogin ? "Logging in..." : "Registering...");
    }, 2000);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    },
    exit: { 
      opacity: 0, 
      transition: { duration: 0.2 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen w-full flex bg-[#0a0a0a] text-white overflow-hidden">
      
      {/* Left Side - Image Showcase (Hidden on Mobile) */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <div className="absolute inset-0 bg-black/50 z-10" /> {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0a0a0a] z-10" /> {/* Fade to right */}
        
        {/* Background Image */}
        <img 
          src={isLogin 
            ? "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
            : "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop"}
          alt="Athlete training" 
          className="object-cover w-full h-full grayscale-[0.3] transition-all duration-1000"
        />
        
        <div className="absolute bottom-12 left-12 z-20 max-w-md">
          <AnimatePresence mode="wait">
            <motion.div
              key={isLogin ? "login-text" : "register-text"}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-5xl font-black italic uppercase tracking-tighter mb-4">
                {isLogin ? (
                  <>Push Your <br /> Limits.</>
                ) : (
                  <>Join The <br /> Cult.</>
                )}
              </h2>
              <p className="text-stone-400 font-medium">
                {isLogin 
                  ? "Log in to access your exclusive training plans, early apparel drops, and the KevilFit community."
                  : "Create your account to unlock exclusive training programs, early access to gear drops, and join a community of elite athletes."}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Right Side - Form Area */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 sm:p-12 md:p-24 relative overflow-y-auto">
        
        {/* Back Button */}
        <Link 
          to="/" 
          className="absolute top-8 left-8 sm:left-12 flex items-center gap-2 text-sm font-bold tracking-widest uppercase text-stone-500 hover:text-white transition-colors group z-20"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>

        {/* Form Container with AnimatePresence to trigger animations on toggle */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={isLogin ? "login-form" : "register-form"}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="w-full max-w-md mt-12 lg:mt-0"
          >
            {/* Header */}
            <motion.div variants={itemVariants} className="mb-10 text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl font-black italic uppercase tracking-tighter mb-2">
                {isLogin ? "Welcome Back" : "Create Account"}
              </h1>
              <p className="text-stone-400">
                {isLogin ? "Enter your credentials to access your account." : "Step up. Fill in your details below."}
              </p>
            </motion.div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Conditional Full Name Input for Registration */}
              {!isLogin && (
                <motion.div variants={itemVariants} className="space-y-2 relative group">
                  <label className="text-xs font-bold uppercase tracking-widest text-stone-400 group-focus-within:text-white transition-colors">
                    Full Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-stone-500 group-focus-within:text-white transition-colors">
                      <User size={18} />
                    </div>
                    <input 
                      type="text" 
                      required
                      placeholder="John Doe"
                      className="w-full bg-[#141414] border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-stone-600 focus:outline-none focus:border-white/40 focus:bg-white/5 transition-all"
                    />
                  </div>
                </motion.div>
              )}

              {/* Email Input */}
              <motion.div variants={itemVariants} className="space-y-2 relative group">
                <label className="text-xs font-bold uppercase tracking-widest text-stone-400 group-focus-within:text-white transition-colors">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-stone-500 group-focus-within:text-white transition-colors">
                    <Mail size={18} />
                  </div>
                  <input 
                    type="email" 
                    required
                    placeholder="athlete@example.com"
                    className="w-full bg-[#141414] border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-stone-600 focus:outline-none focus:border-white/40 focus:bg-white/5 transition-all"
                  />
                </div>
              </motion.div>

              {/* Password Input */}
              <motion.div variants={itemVariants} className="space-y-2 relative group">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold uppercase tracking-widest text-stone-400 group-focus-within:text-white transition-colors">
                    Password
                  </label>
                  {isLogin && (
                    <Link to="/forgot-password" className="text-xs text-stone-500 hover:text-white transition-colors">
                      Forgot?
                    </Link>
                  )}
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-stone-500 group-focus-within:text-white transition-colors">
                    <Lock size={18} />
                  </div>
                  <input 
                    type={showPassword ? "text" : "password"} 
                    required
                    placeholder="••••••••"
                    className="w-full bg-[#141414] border border-white/10 rounded-xl py-4 pl-12 pr-12 text-white placeholder:text-stone-600 focus:outline-none focus:border-white/40 focus:bg-white/5 transition-all"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-stone-500 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </motion.div>

              {/* Submit Button */}
              <motion.div variants={itemVariants} className="pt-4">
                <button 
                  type="submit" 
                  disabled={isLoading}
                  className="w-full bg-white text-black font-bold uppercase tracking-widest py-4 rounded-xl hover:bg-stone-200 active:scale-[0.98] transition-all flex items-center justify-center h-[56px]"
                >
                  {isLoading ? (
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full"
                    />
                  ) : (
                    isLogin ? "Log In" : "Register"
                  )}
                </button>
              </motion.div>

            </form>

            {/* Footer / Toggle Mode */}
            <motion.div variants={itemVariants} className="mt-8 text-center">
              <p className="text-stone-500 text-sm">
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <button 
                  type="button"
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-white font-bold hover:underline underline-offset-4 decoration-white/30 transition-all"
                >
                  {isLogin ? "Join the Cult" : "Log In"}
                </button>
              </p>
            </motion.div>

          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Login;