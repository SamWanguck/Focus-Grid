'use client';

import { useStore } from '@/store/useStore';
import { startOfWeek, addDays, format } from 'date-fns';
import { DailyColumn } from './DailyColumn';
import { cn } from '@/lib/utils';

export function DailyView() {
  const { focusMode, activeDay } = useStore();
  
  const today = new Date();
  const start = startOfWeek(today, { weekStartsOn: 1 });
  
  const days = Array.from({ length: 7 }).map((_, i) => {
    const date = addDays(start, i);
    return format(date, 'yyyy-MM-dd');
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-7 gap-4 min-h-[500px]">
      {days.map((day) => {
        const isActive = day === activeDay;
        return (
          <div 
            key={day} 
            className={cn(
              "transition-all duration-500 h-full",
              focusMode && !isActive && "focus-mode-blur scale-95",
              focusMode && isActive && "focus-mode-active"
            )}
          >
            <DailyColumn date={day} />
          </div>
        );
      })}
    </div>
  );
}
