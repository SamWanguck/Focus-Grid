'use client';

import { useState, useRef, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { format, startOfWeek, differenceInDays } from 'date-fns';
import { Plus, Check, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';

interface DailyColumnProps {
  date: string;
}

const dayStyles = [
  { border: 'border-neon-cyan/20', text: 'text-neon-cyan', glow: 'glow-cyan', bg: 'bg-neon-cyan', color: '#00f3ff' }, // Mon
  { border: 'border-neon-green/20', text: 'text-neon-green', glow: 'glow-green', bg: 'bg-neon-green', color: '#39ff14' }, // Tue
  { border: 'border-neon-orange/20', text: 'text-neon-orange', glow: 'glow-orange', bg: 'bg-neon-orange', color: '#ff6700' }, // Wed
  { border: 'border-neon-purple/20', text: 'text-neon-purple', glow: 'glow-purple', bg: 'bg-neon-purple', color: '#bc13fe' }, // Thu
  { border: 'border-neon-yellow/20', text: 'text-neon-yellow', glow: 'glow-yellow', bg: 'bg-neon-yellow', color: '#fff01f' }, // Fri
  { border: 'border-neon-red/20', text: 'text-neon-red', glow: 'glow-red', bg: 'bg-neon-red', color: '#ff3131' }, // Sat
  { border: 'border-teal-500/20', text: 'text-teal-400', glow: 'glow-cyan', bg: 'bg-teal-500', color: '#14b8a6' }, // Sun
];

export function DailyColumn({ date }: DailyColumnProps) {
  const { 
    tasks, 
    addTask, 
    toggleTask, 
    deleteTask, 
    setActiveDay, 
    activeDay,
    filterQuadrant 
  } = useStore();
  
  const [isAdding, setIsAdding] = useState(false);
  const [newTaskText, setNewTaskText] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const burstControls = useAnimation();
  const [hasCelebrated, setHasCelebrated] = useState(false);

  const dayDate = new Date(date + 'T12:00:00');
  const start = startOfWeek(new Date(), { weekStartsOn: 1 });
  const dayIndex = differenceInDays(dayDate, start) % 7;
  const style = dayStyles[dayIndex >= 0 ? dayIndex : dayIndex + 7];

  const dayTasks = tasks.filter(t => t.date === date);
  const filteredTasks = filterQuadrant && date === activeDay
    ? dayTasks.filter(t => t.quadrant === filterQuadrant)
    : dayTasks;

  const totalTasks = dayTasks.length;
  const completedCount = dayTasks.filter(t => t.completed).length;
  const percentage = totalTasks > 0 ? (completedCount / totalTasks) * 100 : 0;
  
  const isCurrentActive = activeDay === date;

  // 100% Celebration logic
  useEffect(() => {
    if (percentage === 100 && totalTasks > 0) {
      if (!hasCelebrated) {
        triggerCelebration();
        setHasCelebrated(true);
      }
    } else if (percentage < 100) {
      setHasCelebrated(false);
    }
  }, [percentage, totalTasks, hasCelebrated]);

  const triggerCelebration = async () => {
    await burstControls.start({
      scale: [1, 1.2, 1],
      opacity: [1, 0.8, 1],
      transition: { duration: 0.5, ease: "easeInOut" }
    });
  };

  useEffect(() => {
    if (isAdding && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isAdding]);

  const handleAddTask = () => {
    if (newTaskText.trim()) {
      addTask(newTaskText, date, filterQuadrant || 'not-urgent-important');
      setNewTaskText('');
      setIsAdding(false);
    }
  };

  return (
    <div 
      onClick={() => setActiveDay(date)}
      className={cn(
        "flex flex-col h-full glass-card border transition-all duration-500",
        isCurrentActive ? cn(style.border.replace('/20', '/40'), style.glow, "bg-white/5 shadow-2xl") : "border-white/5 hover:border-white/10"
      )}
    >
      {/* Header */}
      <div className="p-6 flex flex-col items-center gap-6">
        <div className="text-center space-y-1">
          <h4 className={cn(
            "text-xs font-black uppercase tracking-[0.2em] transition-colors",
            isCurrentActive ? style.text : "text-white/40"
          )}>
            {format(dayDate, 'EEEE')}
          </h4>
          <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest">
            {format(dayDate, 'MMM d')}
          </p>
        </div>

        <motion.div 
          animate={burstControls}
          className="relative w-28 h-28 group/progress"
        >
          {/* Neon Pulse Effect */}
          {percentage === 100 && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.5, opacity: 0 }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
              className={cn("absolute inset-0 rounded-full", style.bg)}
              style={{ filter: 'blur(20px)' }}
            />
          )}

          <svg className="w-full h-full transform -rotate-90 drop-shadow-[0_0_8px_rgba(0,0,0,0.5)]" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="rgba(255,255,255,0.03)"
              strokeWidth="8"
            />
            <motion.circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              strokeDasharray="263.89"
              initial={{ strokeDashoffset: 263.89 }}
              animate={{ strokeDashoffset: 263.89 * (1 - percentage / 100) }}
              transition={{ duration: 1.5, ease: "circOut" }}
              strokeLinecap="round"
              className={cn("transition-colors duration-500", 
                percentage === 100 ? style.text : (isCurrentActive ? style.text : "text-white/10")
              )}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={cn(
              "text-2xl font-black tracking-tighter transition-all duration-500",
              percentage === 100 ? style.text : (isCurrentActive ? "text-white" : "text-white/20")
            )}>
              {Math.round(percentage)}%
            </span>
          </div>
        </motion.div>
        
        <div className="w-full text-center">
          <h5 className="text-[9px] font-black uppercase tracking-[0.3em] text-white/20">Tasks</h5>
          <div className={cn("h-px w-8 mx-auto mt-2 transition-colors duration-500", 
            percentage === 100 ? style.bg : (isCurrentActive ? style.bg : "bg-white/5")
          )} />
        </div>
      </div>

      {/* Task List */}
      <div className="flex-1 px-4 pb-6 space-y-2.5 overflow-y-auto custom-scrollbar">
        <AnimatePresence initial={false}>
          {filteredTasks.map((task) => (
            <motion.div
              key={task.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="group flex items-start gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all"
            >
              <button 
                onClick={(e) => { e.stopPropagation(); toggleTask(task.id); }}
                className={cn(
                  "shrink-0 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all mt-0.5",
                  task.completed 
                    ? cn(style.bg, "border-transparent text-black shadow-lg") 
                    : "border-white/10 hover:border-white/30"
                )}
              >
                {task.completed && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="flex items-center justify-center"
                  >
                    <Check size={12} strokeWidth={4} />
                  </motion.div>
                )}
              </button>
              
              <span className={cn(
                "flex-1 text-xs font-medium leading-snug transition-all pt-0.5",
                task.completed ? "text-white/20 line-through" : "text-white/70"
              )}>
                {task.text}
              </span>
              
              <button 
                onClick={(e) => { e.stopPropagation(); deleteTask(task.id); }}
                className="opacity-0 group-hover:opacity-100 p-1 text-white/10 hover:text-neon-red transition-all"
              >
                <Trash2 size={12} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>

        {isAdding ? (
          <div className="pt-1" onClick={(e) => e.stopPropagation()}>
            <input
              ref={inputRef}
              type="text"
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleAddTask();
                if (e.key === 'Escape') setIsAdding(false);
              }}
              onBlur={handleAddTask}
              placeholder="Add task..."
              className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs focus:outline-none focus:border-white/20 transition-all placeholder:text-white/10"
            />
          </div>
        ) : (
          <button
            onClick={(e) => { e.stopPropagation(); setIsAdding(true); }}
            className="w-full py-3 flex items-center justify-center gap-2 text-white/10 hover:text-white/30 hover:bg-white/[0.01] rounded-xl transition-all text-[10px] font-bold uppercase tracking-widest border border-dashed border-white/5"
          >
            <Plus size={14} /> Add
          </button>
        )}
      </div>
    </div>
  );
}
