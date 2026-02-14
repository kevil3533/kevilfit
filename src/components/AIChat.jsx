import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Sparkles, User, Bot } from 'lucide-react';

const AIChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([
    { role: 'bot', content: "Welcome to the KEVILFIT Command Center. How can I assist your evolution today?" }
  ]);
  const scrollRef = useRef(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatHistory]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    // Add user message
    const newHistory = [...chatHistory, { role: 'user', content: message }];
    setChatHistory(newHistory);
    setMessage("");

    // Simulate AI response
    setTimeout(() => {
      setChatHistory(prev => [...prev, { 
        role: 'bot', 
        content: getBotResponse(message) 
      }]);
    }, 1000);
  };

  // Simple Logic for Demo (You can connect this to OpenAI/Gemini API later)
  const getBotResponse = (input) => {
    const lower = input.toLowerCase();
    if (lower.includes("shipping")) return "Standard shipping takes 3-5 business days. Elite members get overnight delivery.";
    if (lower.includes("size")) return "Our apparel is 'Athletic Fit'. If you're between sizes, we recommend sizing up for mass.";
    if (lower.includes("program")) return "Our 'Dominate' programs are tiered by experience. Check the Training page for details.";
    return "Understood. I've logged your query. Our trainers will review this, or you can check our FAQ.";
  };

  return (
    <div className="fixed bottom-8 left-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20, transformOrigin: 'bottom left' }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="absolute bottom-20 left-0 w-[350px] md:w-[400px] bg-[#0a0a0a] border border-white/10 rounded-[2rem] shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 bg-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-lg">
                  <Sparkles size={18} className="text-black" />
                </div>
                <div>
                  <h3 className="text-sm font-black uppercase tracking-widest text-white">KEVIL-AI</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-[10px] text-stone-500 font-bold uppercase tracking-tighter">System Online</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-stone-500 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Chat Body */}
            <div 
              ref={scrollRef}
              className="h-[400px] overflow-y-auto p-6 space-y-4 scrollbar-hide"
            >
              {chatHistory.map((msg, i) => (
                <motion.div
                  initial={{ opacity: 0, x: msg.role === 'user' ? 10 : -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={i}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-white text-black font-bold rounded-tr-none' 
                      : 'bg-stone-900 text-stone-300 border border-white/5 rounded-tl-none'
                  }`}>
                    {msg.content}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Input */}
            <form onSubmit={handleSendMessage} className="p-4 bg-black border-t border-white/5">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask anything..."
                  className="w-full bg-white/5 border border-white/10 rounded-full py-3 px-5 pr-12 text-sm focus:outline-none focus:border-white transition-colors"
                />
                <button 
                  type="submit"
                  className="absolute right-2 p-2 bg-white text-black rounded-full hover:bg-stone-200 transition-colors"
                >
                  <Send size={16} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="bg-black border border-white/10 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:border-white transition-colors relative group"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
        {!isOpen && (
           <span className="absolute -top-1 -right-1 w-4 h-4 bg-white text-[10px] text-black font-black flex items-center justify-center rounded-full">1</span>
        )}
      </motion.button>
    </div>
  );
};

export default AIChat;