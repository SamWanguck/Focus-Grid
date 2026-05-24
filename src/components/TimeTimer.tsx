'use client';

import { useStore } from '@/store/useStore';
import { Play, Pause, SkipForward, SkipBack, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

export function TimeTimer() {
  const { timer, startTimer, pauseTimer, resetTimer } = useStore();

  const totalSeconds = timer.initialTime || (25 * 60);
  const remainingSeconds = timer.timeLeft;
  const percentage = (remainingSeconds / totalSeconds) * 100;
  
  // Calculate rotation for the wedge
  const rotation = (remainingSeconds / totalSeconds) * 360;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="glass-card p-6 border-neon-red/20 glow-red h-full flex flex-col relative overflow-hidden group">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-white/60">Time Timer</h3>
        <button className="text-white/20 hover:text-white transition-colors">
          <Settings size={16} />
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center gap-6">
        <div className="relative w-40 h-40">
          {/* Clock Face */}
          <div className="absolute inset-0 rounded-full border-4 border-white/5 flex items-center justify-center">
            {/* Hour Markers */}
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-2 bg-white/10"
                style={{
                  transform: `rotate(${i * 30}deg) translateY(-75px)`,
                }}
              />
            ))}
            
            {/* Inner Ring with Numbers */}
            <div className="absolute inset-4 rounded-full border border-white/5 flex items-center justify-center">
              <span className="text-3xl font-black tracking-tighter tabular-nums">
                {formatTime(remainingSeconds)}
              </span>
            </div>
          </div>

          {/* Red Wedge */}
          <svg className="absolute inset-0 w-full h-40 -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="44"
              fill="transparent"
              stroke="rgba(255, 49, 49, 0.4)"
              strokeWidth="8"
              strokeDasharray={`${percentage * 2.76} 276`}
              className="transition-all duration-1000 ease-linear"
            />
            {/* Glowing tip */}
            <circle
              cx="50"
              cy="50"
              r="2"
              fill="white"
              className="glow-red"
              style={{
                transformOrigin: '50% 50%',
                transform: `rotate(${rotation}deg) translateY(-44px)`,
              }}
            />
          </svg>
        </div>

        <div className="w-full space-y-4">
          <div className="flex items-center justify-center gap-4">
            <button className="p-2 text-white/20 hover:text-white transition-colors">
              <SkipBack size={18} />
            </button>
            <button
              onClick={timer.active ? pauseTimer : startTimer}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                timer.active 
                  ? 'bg-white/10 hover:bg-white/20 text-white' 
                  : 'bg-white text-black hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.2)]'
              }`}
            >
              {timer.active ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
            </button>
            <button className="p-2 text-white/20 hover:text-white transition-colors">
              <SkipForward size={18} />
            </button>
          </div>
          
          <button
            onClick={resetTimer}
            className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all text-white/60 hover:text-white"
          >
            Start Pomodoro
          </button>
        </div>
      </div>
    </div>
  );
}
