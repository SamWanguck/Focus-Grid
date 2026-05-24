'use client';

import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { Brain, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function BrainDump() {
  const [isOpen, setIsOpen] = useState(false);
  const [text, setText] = useState('');
  const { addToInbox, processInbox } = useStore();

  const handleSave = () => {
    if (text.trim()) {
      const lines = text.split('\n').filter(l => l.trim());
      lines.forEach(l => addToInbox(l));
      setText('');
      setIsOpen(false);
      // Automatically process for MVP
      processInbox();
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="w-full bg-secondary hover:bg-secondary/80 text-foreground p-4 rounded-xl border border-border flex items-center justify-center gap-3 transition-all group"
      >
        <Brain className="text-neon-purple group-hover:scale-110 transition-transform" />
        <span className="font-medium">AI Brain Dump</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-card border border-border p-6 rounded-2xl w-full max-w-lg shadow-2xl"
            >
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Brain className="text-neon-purple" />
                Brain Dump
              </h2>
              <p className="text-sm text-muted-foreground mb-4">
                Let it all out. One task per line. Our "AI" (stub) will sort them into your day.
              </p>
              
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                autoFocus
                placeholder="Buy groceries
Prepare for meeting
Call mom..."
                className="w-full h-48 bg-background border border-border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-neon-purple/50 resize-none font-mono"
              />
              
              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="bg-neon-purple hover:bg-neon-purple/80 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 shadow-lg shadow-neon-purple/20"
                >
                  Process <Send size={18} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
