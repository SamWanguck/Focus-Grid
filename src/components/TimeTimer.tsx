'use client';

import { useStore } from '@/store/useStore';
import { Play, Pause, RotateCcw, Timer } from 'lucide-react';
import { cn } from '@/lib/utils';

export function TimeTimer() {
  const { timer, startTimer, stopTimer, setTimer } = useStore();

  const percentage = (timer.timeLeft / timer.initialTime) * 100;
  
  const minutes = Math.floor(timer.timeLeft / 60);
  const seconds = timer.timeLeft % 60;

  return (
    <div className="bg-card p-6 rounded-xl border border-border flex flex-col items-center">
      <div className="relative w-48 h-48">
        {/* Background Circle */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="96"
            cy="96"
            r="88"
            className="fill-secondary stroke-none"
          />
          {/* Progress Wedge */}
          <path
            d={describeArc(96, 96, 88, 0, (percentage / 100) * 360)}
            className="fill-destructive/80 stroke-none transition-all duration-1000"
          />
          {/* Stroke Overlay */}
          <circle
            cx="96"
            cy="96"
            r="88"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-border"
          />
        </svg>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-mono font-bold">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </span>
          <span className="text-[10px] uppercase text-muted-foreground tracking-widest mt-1">
            Focus Session
          </span>
        </div>
      </div>

      <div className="flex gap-4 mt-6">
        <button
          onClick={() => setTimer(25)}
          className="p-2 text-muted-foreground hover:text-white transition-colors"
          title="Reset 25m"
        >
          <RotateCcw size={20} />
        </button>
        
        {timer.active ? (
          <button
            onClick={stopTimer}
            className="bg-destructive hover:bg-destructive/80 text-white p-3 rounded-full transition-colors"
          >
            <Pause size={24} />
          </button>
        ) : (
          <button
            onClick={startTimer}
            className="bg-primary hover:bg-primary/80 text-white p-3 rounded-full transition-colors"
          >
            <Play size={24} fill="currentColor" />
          </button>
        )}

        <button
          onClick={() => setTimer(5)}
          className="p-2 text-muted-foreground hover:text-white transition-colors"
          title="Reset 5m"
        >
          <Timer size={20} />
        </button>
      </div>
    </div>
  );
}

// Helper to describe SVG arc for the wedge
function describeArc(x: number, y: number, radius: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(x, y, radius, endAngle);
  const end = polarToCartesian(x, y, radius, startAngle);

  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";

  const d = [
    "M", x, y,
    "L", start.x, start.y,
    "A", radius, radius, 0, largeArcFlag, 0, end.x, end.y,
    "L", x, y,
    "Z"
  ].join(" ");

  return d;
}

function polarToCartesian(centerX: number, centerY: number, radius: number, angleInDegrees: number) {
  const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;

  return {
    x: centerX + (radius * Math.cos(angleInRadians)),
    y: centerY + (radius * Math.sin(angleInRadians))
  };
}
