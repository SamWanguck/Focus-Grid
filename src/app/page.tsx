'use client';

import { useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { WeeklyProgress } from '@/components/WeeklyProgress';
import { TimeTimer } from '@/components/TimeTimer';
import { EisenhowerMatrix } from '@/components/EisenhowerMatrix';
import { BrainDump } from '@/components/BrainDump';
import { DailyView } from '@/components/DailyView';
import { FocusToggle } from '@/components/FocusToggle';
import { cn } from '@/lib/utils';

export default function Home() {
  const { focusMode, tickTimer, timer } = useStore();

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timer.active) {
      interval = setInterval(() => {
        tickTimer();
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer.active, tickTimer]);

  return (
    <main className="min-h-screen p-4 md:p-8 bg-background overflow-x-hidden">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          <div className={cn("space-y-6 flex-1", focusMode && "focus-mode-blur")}>
            <div className="flex items-center gap-4">
              <FocusToggle />
              <h1 className="text-3xl font-bold neon-text-purple">FocusGrid</h1>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <TimeTimer />
              <EisenhowerMatrix />
            </div>
            
            <BrainDump />
          </div>
          
          <div className={cn("w-full md:w-80", focusMode && "focus-mode-blur")}>
            <WeeklyProgress />
          </div>
        </div>

        {/* Weekly/Daily View */}
        <DailyView />
      </div>
      
      {/* Focus Mode Overlay for non-active elements handled by CSS classes */}
    </main>
  );
}
