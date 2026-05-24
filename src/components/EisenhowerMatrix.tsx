'use client';

import { useStore, Quadrant } from '@/store/useStore';
import { cn } from '@/lib/utils';

export function EisenhowerMatrix() {
  const { tasks, activeDay, selectedQuadrant, setSelectedQuadrant } = useStore();

  const dayTasks = tasks.filter(t => t.date === activeDay);

  const quadrants: { id: Quadrant; label: string; color: string }[] = [
    { id: 'urgent-important', label: 'Do Now', color: 'bg-red-500/20 text-red-400 border-red-500/50' },
    { id: 'not-urgent-important', label: 'Schedule', color: 'bg-blue-500/20 text-blue-400 border-blue-500/50' },
    { id: 'urgent-not-important', label: 'Delegate', color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50' },
    { id: 'not-urgent-not-important', label: 'Delete', color: 'bg-zinc-500/20 text-zinc-400 border-zinc-500/50' },
  ];

  return (
    <div className="bg-card p-4 rounded-xl border border-border flex flex-col h-full">
      <h3 className="text-sm font-medium text-muted-foreground mb-4">Eisenhower Matrix</h3>
      <div className="grid grid-cols-2 grid-rows-2 gap-2 flex-1 min-h-[200px]">
        {quadrants.map((q) => {
          const count = dayTasks.filter(t => t.quadrant === q.id).length;
          const isActive = selectedQuadrant === q.id;

          return (
            <button
              key={q.id}
              onClick={() => setSelectedQuadrant(isActive ? null : q.id)}
              className={cn(
                "p-3 rounded-lg border flex flex-col items-center justify-center transition-all",
                q.color,
                isActive ? "scale-95 ring-2 ring-white/50 shadow-lg" : "hover:scale-[1.02]",
              )}
            >
              <span className="text-xs uppercase font-bold tracking-tighter opacity-80">{q.label}</span>
              <span className="text-2xl font-bold">{count}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-2 text-[10px] text-muted-foreground text-center italic">
        Click to filter tasks
      </div>
    </div>
  );
}
