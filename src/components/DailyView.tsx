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
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4 h-full pb-6">
      {days.map((day) => {
        const isActive = day === activeDay;
        return (
          <div 
            key={day} 
            className={cn(
              "transition-all duration-700 h-full min-h-0",
              focusMode && !isActive && "focus-mode-blur scale-[0.98]",
              focusMode && isActive && "focus-mode-active scale-100"
            )}
          >
            <DailyColumn date={day} />
          </div>
        );
      })}
    </div>
  );
}
