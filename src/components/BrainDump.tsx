'use client';

import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { Brain, Sparkles, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function BrainDump() {
  const [isOpen, setIsOpen] = useState(false);
  const [text, setText] = useState('');
  const { processBrainDump } = useStore();

  const handleSubmit = () => {
    if (text.trim()) {
      processBrainDump(text);
      setText('');
      setIsOpen(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="glass-card w-full h-40 flex flex-col items-center justify-center gap-4 transition-all duration-300 border-white/5 hover:glow-cyan relative group overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        <div className="w-16 h-16 rounded-3xl bg-neon-cyan/10 border border-neon-cyan/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 relative">
          <Brain size={32} className="text-neon-cyan" />
          <div className="absolute inset-0 rounded-3xl bg-neon-cyan/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        
        <div className="text-center">
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-neon-cyan text-glow-cyan">Brain Dump</h3>
          <p className="text-[10px] text-white/30 font-medium mt-1">OFFLOAD THOUGHTS INSTANTLY</p>
        </div>
        
        <Sparkles size={16} className="absolute top-4 right-4 text-neon-cyan/20 group-hover:text-neon-cyan/50 transition-colors" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-[#050914]/90 backdrop-blur-xl"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-[#0a0f1e] border border-white/10 rounded-[2rem] overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]"
            >
              <div className="flex items-center justify-between p-8 border-b border-white/5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-neon-cyan/10 flex items-center justify-center">
                    <Brain className="text-neon-cyan" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Brain Dump</h3>
                    <p className="text-sm text-white/40 text-balance">AI will parse your thoughts into tasks for the active day.</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-white/5 rounded-full text-white/40 hover:text-white transition-all"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-8">
                <textarea
                  autoFocus
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="What's on your mind? Type anything... Tasks, notes, reminders, or just a stream of consciousness."
                  className="w-full h-64 bg-white/5 border border-white/5 rounded-2xl p-6 text-lg focus:outline-none focus:ring-2 focus:ring-neon-cyan/50 transition-all resize-none placeholder:text-white/10"
                />
              </div>

              <div className="p-8 pt-0 flex justify-end">
                <button
                  onClick={handleSubmit}
                  disabled={!text.trim()}
                  className="flex items-center gap-2 px-8 py-4 bg-neon-cyan text-black font-bold rounded-2xl hover:scale-105 transition-all shadow-[0_0_20px_rgba(0,243,255,0.4)] disabled:opacity-50 disabled:scale-100 disabled:shadow-none"
                >
                  <Send size={18} /> Process thoughts
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
