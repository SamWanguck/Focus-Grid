'use client';

import { useStore, Quadrant } from '@/store/useStore';
import { cn } from '@/lib/utils';
import { AlertCircle, Clock, Users, Trash2 } from 'lucide-react';

export function EisenhowerMatrix() {
  const { tasks, activeDay, filterQuadrant, setFilterQuadrant } = useStore();

  const dayTasks = tasks.filter((t) => t.date === activeDay);

  const getCount = (quadrant: Quadrant) =>
    dayTasks.filter((t) => t.quadrant === quadrant).length;

  const quadrants: { id: Quadrant; label: string; subLabel: string; color: string; icon: any; glow: string }[] = [
    {
      id: 'urgent-important',
      label: 'Urgent/',
      subLabel: 'Important',
      color: 'text-neon-red',
      glow: 'hover:shadow-neon-red/20',
      icon: AlertCircle,
    },
    {
      id: 'not-urgent-important',
      label: 'Not Urgent/',
      subLabel: 'Important',
      color: 'text-neon-orange',
      glow: 'hover:shadow-neon-orange/20',
      icon: Clock,
    },
    {
      id: 'urgent-not-important',
      label: 'Urgent/Not',
      subLabel: 'Important',
      color: 'text-neon-yellow',
      glow: 'hover:shadow-neon-yellow/20',
      icon: Users,
    },
    {
      id: 'not-urgent-not-important',
      label: 'Not Urgent/',
      subLabel: 'Not Important',
      color: 'text-neon-cyan',
      glow: 'hover:shadow-neon-cyan/20',
      icon: Trash2,
    },
  ];

  return (
    <div className="glass-card p-6 border-neon-cyan/20 glow-cyan h-full flex flex-col">
      <h3 className="text-sm font-bold uppercase tracking-wider text-white/60 mb-6">Eisenhower Matrix</h3>
      <div className="grid grid-cols-2 gap-4 flex-1">
        {quadrants.map((q) => {
          const Icon = q.icon;
          const isActive = filterQuadrant === q.id;
          const count = getCount(q.id);

          return (
            <button
              key={q.id}
              onClick={() => setFilterQuadrant(isActive ? null : q.id)}
              className={cn(
                "relative flex flex-col items-start justify-between p-4 rounded-xl border transition-all duration-300 group overflow-hidden",
                isActive 
                  ? "bg-white/10 border-white/20 shadow-lg scale-[1.02]" 
                  : "bg-white/[0.02] border-white/5 hover:border-white/10",
                q.glow
              )}
            >
              <div className="w-full flex justify-between items-start z-10">
                <div className={cn("p-2 rounded-lg bg-white/5", q.color)}>
                  <Icon size={16} />
                </div>
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-tighter">
                  {count} Tasks
                </span>
              </div>
              
              <div className="mt-4 text-left z-10">
                <p className="text-[10px] font-bold text-white/40 uppercase leading-none">{q.label}</p>
                <p className={cn("text-xs font-black uppercase tracking-tight", q.color)}>{q.subLabel}</p>
              </div>

              {/* Background Decoration */}
              <Icon 
                size={64} 
                className={cn(
                  "absolute -bottom-4 -right-4 opacity-[0.03] transition-transform duration-500 group-hover:scale-110",
                  q.color
                )} 
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
