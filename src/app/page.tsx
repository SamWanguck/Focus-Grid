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
import { LayoutGrid, Calendar, Brain, Activity, BookOpen, Bell, Search } from 'lucide-react';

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
    <main className="min-h-screen bg-[#050914] text-white overflow-hidden flex flex-col font-sans">
      {/* Top Navigation Bar */}
      <nav className={cn(
        "flex items-center justify-between px-8 py-3 border-b border-white/5 bg-[#050914]/80 backdrop-blur-md z-50 transition-all duration-700 h-[64px]",
        focusMode && "opacity-20 blur-sm pointer-events-none"
      )}>
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-purple to-neon-cyan flex items-center justify-center">
              <span className="font-bold text-black text-sm">FG</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight">ADHD <span className="text-white/40 font-normal">PRO HUB</span></h1>
          </div>
          
          <div className="hidden lg:flex items-center gap-1 bg-white/5 rounded-xl p-1">
            <button className="flex items-center gap-2 px-4 py-1.5 bg-white/10 rounded-lg text-sm font-medium transition-all">
              <LayoutGrid size={16} /> Dashboard
            </button>
            <button className="flex items-center gap-2 px-4 py-1.5 text-white/60 hover:text-white rounded-lg text-sm font-medium transition-all">
              <Calendar size={16} /> Planner
            </button>
            <button className="flex items-center gap-2 px-4 py-1.5 text-white/60 hover:text-white rounded-lg text-sm font-medium transition-all">
              <Brain size={16} /> Brain Dump
            </button>
            <button className="flex items-center gap-2 px-4 py-1.5 text-white/60 hover:text-white rounded-lg text-sm font-medium transition-all">
              <Activity size={16} /> Habits
            </button>
            <button className="flex items-center gap-2 px-4 py-1.5 text-white/60 hover:text-white rounded-lg text-sm font-medium transition-all">
              <BookOpen size={16} /> Resources
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold">Hello Alex!</p>
            <p className="text-[10px] text-white/40 font-bold uppercase tracking-wider">Nov 6, 2023</p>
          </div>
          <div className="flex items-center gap-2 border-l border-white/10 pl-4">
            <button className="p-2 text-white/40 hover:text-white transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-[#050914]"></span>
            </button>
            <button className="p-2 text-white/40 hover:text-white transition-colors">
              <Search size={20} />
            </button>
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/10 ml-2 cursor-pointer">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="User" />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col p-6 gap-6 overflow-hidden">
        
        {/* Top Tier: Dashboard Cards (45% height approx) */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-[40vh]">
          
          {/* Card 1: Focus & Timer */}
          <div className="flex flex-col gap-6">
            <FocusToggle />
            <div className="flex-1 min-h-0">
              <TimeTimer />
            </div>
          </div>

          {/* Card 2: Eisenhower Matrix */}
          <div className={cn("transition-all duration-700 h-full", focusMode && "focus-mode-blur")}>
            <EisenhowerMatrix />
          </div>

          {/* Card 3: Brain Dump & Habit Streak */}
          <div className={cn("flex flex-col gap-6 transition-all duration-700 h-full", focusMode && "focus-mode-blur")}>
            <BrainDump />
            <div className="glass-card p-6 border-white/5 relative overflow-hidden group flex-1">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-white/60">Habit Streak</h3>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="w-10 h-10 rounded-full bg-neon-red/10 border border-neon-red/20 flex items-center justify-center mx-auto mb-2">
                    <Activity size={18} className="text-neon-red" />
                  </div>
                  <p className="text-[9px] text-white/40 uppercase font-bold tracking-tighter">Meditate</p>
                  <p className="text-xs font-bold text-neon-red">5d</p>
                </div>
                <div className="text-center">
                  <div className="w-10 h-10 rounded-full bg-neon-orange/10 border border-neon-orange/20 flex items-center justify-center mx-auto mb-2">
                    <Activity size={18} className="text-neon-orange" />
                  </div>
                  <p className="text-[9px] text-white/40 uppercase font-bold tracking-tighter">Work out</p>
                  <p className="text-xs font-bold text-neon-orange">3d</p>
                </div>
                <div className="text-center">
                  <div className="w-10 h-10 rounded-full bg-neon-yellow/10 border border-neon-yellow/20 flex items-center justify-center mx-auto mb-2">
                    <Activity size={18} className="text-neon-yellow" />
                  </div>
                  <p className="text-[9px] text-white/40 uppercase font-bold tracking-tighter">Deep Work</p>
                  <p className="text-xs font-bold text-neon-yellow">12d</p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Weekly Progress */}
          <div className={cn("transition-all duration-700 h-full", focusMode && "focus-mode-blur")}>
            <WeeklyProgress />
          </div>
        </div>

        {/* Bottom Tier: Daily Columns (55% height approx) */}
        <div className="flex-1 min-h-0">
          <DailyView />
        </div>
      </div>
      
      {/* Help Button */}
      <button className={cn(
        "fixed bottom-6 right-6 w-12 h-12 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 flex items-center justify-center transition-all backdrop-blur-xl group z-[60]",
        focusMode && "opacity-20 blur-sm pointer-events-none"
      )}>
        <span className="text-white/60 group-hover:text-white font-medium">?</span>
      </button>
    </main>
  );
}
