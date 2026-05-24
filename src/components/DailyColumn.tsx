'use client';

import { useState, useRef, useEffect } from 'react';
import { useStore, Quadrant } from '@/store/useStore';
import { format, isToday } from 'date-fns';
import { Plus, Check, Circle, Trash2, GripVertical } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface DailyColumnProps {
  date: string;
}

export function DailyColumn({ date }: DailyColumnProps) {
  const { 
    tasks, 
    addTask, 
    toggleTask, 
    deleteTask, 
    setActiveDay, 
    activeDay,
    selectedQuadrant 
  } = useStore();
  
  const [isAdding, setIsAdding] = useState(false);
  const [newTaskText, setNewTaskText] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const dayTasks = tasks.filter(t => t.date === date);
  const filteredTasks = selectedQuadrant && date === activeDay
    ? dayTasks.filter(t => t.quadrant === selectedQuadrant)
    : dayTasks;

  const completedCount = dayTasks.filter(t => t.completed).length;
  const percentage = dayTasks.length > 0 ? (completedCount / dayTasks.length) * 100 : 0;
  
  const isCurrentActive = activeDay === date;
  const isRealToday = isToday(new Date(date + 'T12:00:00'));

  useEffect(() => {
    if (isAdding && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isAdding]);

  const handleAddTask = () => {
    if (newTaskText.trim()) {
      addTask(newTaskText, date, selectedQuadrant || 'not-urgent-important');
      setNewTaskText('');
      setIsAdding(false);
    }
  };

  return (
    <div 
      onClick={() => setActiveDay(date)}
      className={cn(
        "flex flex-col h-full bg-card rounded-xl border transition-all cursor-pointer",
        isCurrentActive ? "border-neon-purple shadow-lg shadow-neon-purple/5" : "border-border hover:border-muted-foreground/30"
      )}
    >
      {/* Header */}
      <div className="p-4 flex flex-col items-center gap-2 border-b border-border">
        <div className="relative w-16 h-16">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="32"
              cy="32"
              r="28"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              className="text-muted"
            />
            <motion.circle
              cx="32"
              cy="32"
              r="28"
              fill="none"
              stroke={isCurrentActive ? "var(--neon-purple)" : "var(--neon-cyan)"}
              strokeWidth="4"
              strokeDasharray={2 * Math.PI * 28}
              initial={{ strokeDashoffset: 2 * Math.PI * 28 }}
              animate={{ strokeDashoffset: (2 * Math.PI * 28) * (1 - percentage / 100) }}
              transition={{ duration: 0.5 }}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-bold">{Math.round(percentage)}%</span>
          </div>
        </div>
        
        <div className="text-center">
          <h4 className={cn(
            "text-sm font-bold uppercase tracking-wider",
            isRealToday && "text-neon-cyan"
          )}>
            {format(new Date(date + 'T12:00:00'), 'EEE')}
          </h4>
          <span className="text-[10px] text-muted-foreground">
            {format(new Date(date + 'T12:00:00'), 'MMM d')}
          </span>
        </div>
      </div>

      {/* Task List */}
      <div className="flex-1 p-3 space-y-2 overflow-y-auto max-h-[400px]">
        <AnimatePresence initial={false}>
          {filteredTasks.map((task) => (
            <motion.div
              key={task.id}
              layout
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="group flex items-center gap-2 p-2 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
            >
              <button 
                onClick={(e) => { e.stopPropagation(); toggleTask(task.id); }}
                className={cn(
                  "shrink-0 w-5 h-5 rounded border flex items-center justify-center transition-all",
                  task.completed 
                    ? "bg-neon-purple border-neon-purple text-white" 
                    : "border-muted-foreground/50 hover:border-neon-purple"
                )}
              >
                {task.completed && <Check size={14} strokeWidth={3} />}
              </button>
              
              <span className={cn(
                "flex-1 text-xs transition-all",
                task.completed ? "text-muted-foreground line-through" : "text-foreground"
              )}>
                {task.text}
              </span>
              
              <button 
                onClick={(e) => { e.stopPropagation(); deleteTask(task.id); }}
                className="opacity-0 group-hover:opacity-100 p-1 text-muted-foreground hover:text-destructive transition-all"
              >
                <Trash2 size={12} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>

        {isAdding ? (
          <div className="flex flex-col gap-2 pt-2" onClick={(e) => e.stopPropagation()}>
            <input
              ref={inputRef}
              type="text"
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleAddTask();
                if (e.key === 'Escape') setIsAdding(false);
              }}
              onBlur={handleAddTask}
              placeholder="New task..."
              className="w-full bg-background border border-border rounded p-2 text-xs focus:outline-none focus:ring-1 focus:ring-neon-purple"
            />
          </div>
        ) : (
          <button
            onClick={(e) => { e.stopPropagation(); setIsAdding(true); }}
            className="w-full py-2 flex items-center justify-center gap-2 text-muted-foreground hover:text-foreground hover:bg-secondary/20 rounded-lg transition-all text-xs border border-dashed border-border"
          >
            <Plus size={14} /> Add Task
          </button>
        )}
      </div>
    </div>
  );
}
