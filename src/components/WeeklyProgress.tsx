'use client';

import { useStore } from '@/store/useStore';
import { startOfWeek, addDays, format, isSameDay } from 'date-fns';
import { motion } from 'framer-motion';

export function WeeklyProgress() {
  const { tasks, activeDay } = useStore();
  
  const today = new Date();
  const start = startOfWeek(today, { weekStartsOn: 1 });
  
  const days = Array.from({ length: 7 }).map((_, i) => {
    const date = addDays(start, i);
    const dateStr = format(date, 'yyyy-MM-dd');
    const dayTasks = tasks.filter(t => t.date === dateStr);
    const completedTasks = dayTasks.filter(t => t.completed);
    const percentage = dayTasks.length > 0 ? (completedTasks.length / dayTasks.length) * 100 : 0;
    
    return {
      dateStr,
      label: format(date, 'EEE'),
      percentage,
      isActive: dateStr === activeDay,
      hasTasks: dayTasks.length > 0
    };
  });

  return (
    <div className="bg-card p-4 rounded-xl border border-border">
      <h3 className="text-sm font-medium text-muted-foreground mb-4">Weekly Progress</h3>
      <div className="flex items-end justify-between h-32 gap-2">
        {days.map((day) => (
          <div key={day.dateStr} className="flex-1 flex flex-col items-center gap-2 h-full">
            <div className="flex-1 w-full bg-secondary rounded-t-sm relative overflow-hidden">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${day.percentage}%` }}
                className={`absolute bottom-0 w-full ${
                  day.isActive ? 'bg-neon-purple' : 'bg-primary/50'
                }`}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
            <span className={`text-[10px] uppercase font-bold ${
              day.isActive ? 'text-neon-purple' : 'text-muted-foreground'
            }`}>
              {day.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
