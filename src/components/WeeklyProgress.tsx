'use client';

import { useStore } from '@/store/useStore';
import { format, startOfWeek, addDays, isSameDay } from 'date-fns';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const dayColors = [
  'from-neon-cyan to-neon-cyan/50',
  'from-neon-green to-neon-green/50',
  'from-neon-orange to-neon-orange/50',
  'from-neon-purple to-neon-purple/50',
  'from-neon-yellow to-neon-yellow/50',
  'from-neon-red to-neon-red/50',
  'from-teal-400 to-teal-600',
];

export function WeeklyProgress() {
  const { tasks, activeDay, setActiveDay } = useStore();
  const startDate = startOfWeek(new Date(), { weekStartsOn: 1 });
  
  const weekDays = [...Array(7)].map((_, i) => {
    const date = addDays(startDate, i);
    const dayTasks = tasks.filter(t => t.date === date.toISOString().split('T')[0]);
    const completed = dayTasks.filter(t => t.completed).length;
    const total = dayTasks.length;
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
    
    return {
      date,
      percentage,
      total,
      dayName: format(date, 'eee').charAt(0),
    };
  });

  return (
    <div className="glass-card p-6 h-full flex flex-col border-white/5 relative overflow-hidden group">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-sm font-bold uppercase tracking-wider text-white/60">Weekly Progress</h3>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-white/40 font-bold uppercase">Nov 6 - Nov 12</span>
          <div className="flex gap-1">
            <button className="p-1 hover:bg-white/5 rounded transition-colors"><ChevronLeft size={14} /></button>
            <button className="p-1 hover:bg-white/5 rounded transition-colors"><ChevronRight size={14} /></button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-end justify-between gap-4 px-2 pb-2">
        {weekDays.map((day, i) => {
          const isActive = isSameDay(day.date, new Date(activeDay));
          
          return (
            <div key={i} className="flex-1 flex flex-col items-center gap-4 group/bar">
              <div className="relative flex-1 w-full flex items-end justify-center min-h-[200px]">
                {/* Background Bar */}
                <div className="absolute inset-0 w-full bg-white/[0.02] rounded-full border border-white/5" />
                
                {/* Progress Bar */}
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${day.percentage}%` }}
                  transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                  className={cn(
                    "relative w-full rounded-full bg-gradient-to-t flex flex-col items-center justify-start pt-2 overflow-hidden",
                    dayColors[i % dayColors.length],
                    day.percentage < 15 && "min-h-[20px]"
                  )}
                >
                  {day.percentage > 0 && (
                    <span className="text-[10px] font-black text-black/80 rotate-0">
                      {day.percentage}%
                    </span>
                  )}
                  {/* Sheen effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/bar:translate-x-full transition-transform duration-1000" />
                </motion.div>

                {/* Hover state indicator */}
                {isActive && (
                  <motion.div
                    layoutId="active-bar"
                    className="absolute -inset-2 border border-white/10 rounded-3xl"
                  />
                )}
              </div>
              
              <div className="flex flex-col items-center">
                <span className={cn(
                  "text-xs font-bold transition-colors",
                  isActive ? "text-white" : "text-white/40"
                )}>
                  {day.dayName}
                </span>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Percentage Markers */}
      <div className="absolute left-6 top-24 bottom-16 flex flex-col justify-between text-[10px] font-bold text-white/10 pointer-events-none">
        <span>100%</span>
        <span>80%</span>
        <span>60%</span>
        <span>40%</span>
        <span>20%</span>
        <span>0%</span>
      </div>
    </div>
  );
}
