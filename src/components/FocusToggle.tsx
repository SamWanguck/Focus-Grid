'use client';

import { useStore } from '@/store/useStore';
import { Eye, EyeOff } from 'lucide-react';
import { motion } from 'framer-motion';

export function FocusToggle() {
  const { focusMode, toggleFocusMode } = useStore();

  return (
    <div className="glass-card p-6 border-white/5 flex items-center justify-between overflow-hidden relative group">
      {/* Background Glow */}
      <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full blur-[40px] transition-all duration-700 ${focusMode ? 'bg-neon-green/30' : 'bg-white/5'}`} />
      
      <div className="flex items-center gap-4 z-10">
        <div className={`p-3 rounded-2xl transition-all duration-500 ${focusMode ? 'bg-neon-green/10 text-neon-green' : 'bg-white/5 text-white/40'}`}>
          {focusMode ? <Eye size={24} className="animate-pulse" /> : <EyeOff size={24} />}
        </div>
        <div>
          <h3 className={`text-xs font-bold uppercase tracking-[0.2em] transition-colors ${focusMode ? 'text-neon-green' : 'text-white/40'}`}>
            Focus Mode
          </h3>
          <p className="text-[10px] text-white/20 font-medium">HIDE DISTRACTIONS</p>
        </div>
      </div>

      <button
        onClick={toggleFocusMode}
        className={`relative w-20 h-10 rounded-full transition-all duration-500 z-10 ${
          focusMode ? 'bg-neon-green shadow-[0_0_20px_rgba(57,255,20,0.4)]' : 'bg-white/10'
        }`}
      >
        <motion.div
          animate={{ x: focusMode ? 44 : 4 }}
          className="w-8 h-8 bg-white rounded-full shadow-lg"
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        />
      </button>
    </div>
  );
}
