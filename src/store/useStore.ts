import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import { format } from 'date-fns';

export type Quadrant = 'urgent-important' | 'urgent-not-important' | 'not-urgent-important' | 'not-urgent-not-important';

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  date: string; // ISO string (YYYY-MM-DD)
  quadrant: Quadrant;
  estimated_pomodoros: number;
}

interface FocusGridState {
  tasks: Task[];
  focusMode: boolean;
  activeDay: string; // ISO string (YYYY-MM-DD)
  timer: {
    active: boolean;
    timeLeft: number;
    initialTime: number;
  };
  inbox: string[];
  filterQuadrant: Quadrant | null;

  // Actions
  addTask: (text: string, date: string, quadrant: Quadrant) => void;
  toggleTask: (id: string) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  setFocusMode: (enabled: boolean) => void;
  toggleFocusMode: () => void;
  setActiveDay: (date: string) => void;
  setTimer: (minutes: number) => void;
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  tickTimer: () => void;
  addToInbox: (text: string) => void;
  processBrainDump: (text: string) => void;
  setFilterQuadrant: (quadrant: Quadrant | null) => void;
}

export const useStore = create<FocusGridState>()(
  persist(
    (set) => ({
      tasks: [],
      focusMode: false,
      activeDay: format(new Date(), 'yyyy-MM-dd'),
      timer: {
        active: false,
        timeLeft: 25 * 60,
        initialTime: 25 * 60,
      },
      inbox: [],
      filterQuadrant: null,

      addTask: (text, date, quadrant) => set((state) => ({
        tasks: [...state.tasks, {
          id: uuidv4(),
          text,
          completed: false,
          date,
          quadrant,
          estimated_pomodoros: 1,
        }]
      })),

      toggleTask: (id) => set((state) => ({
        tasks: state.tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
      })),

      updateTask: (id, updates) => set((state) => ({
        tasks: state.tasks.map(t => t.id === id ? { ...t, ...updates } : t)
      })),

      deleteTask: (id) => set((state) => ({
        tasks: state.tasks.filter(t => t.id !== id)
      })),

      setFocusMode: (enabled) => set({ focusMode: enabled }),
      
      toggleFocusMode: () => set((state) => ({ focusMode: !state.focusMode })),

      setActiveDay: (date) => set({ activeDay: date }),

      setTimer: (minutes) => set({
        timer: {
          active: false,
          timeLeft: minutes * 60,
          initialTime: minutes * 60,
        }
      }),

      startTimer: () => set((state) => ({
        timer: { ...state.timer, active: true }
      })),

      pauseTimer: () => set((state) => ({
        timer: { ...state.timer, active: false }
      })),

      resetTimer: () => set((state) => ({
        timer: {
          active: false,
          timeLeft: state.timer.initialTime,
        }
      })),

      tickTimer: () => set((state) => {
        if (state.timer.timeLeft <= 0) {
          return { timer: { ...state.timer, active: false, timeLeft: 0 } };
        }
        return { timer: { ...state.timer, timeLeft: state.timer.timeLeft - 1 } };
      }),

      addToInbox: (text) => set((state) => ({
        inbox: [...state.inbox, text]
      })),

      processBrainDump: (text) => set((state) => {
        const lines = text.split('\n').filter(line => line.trim());
        const newTasks = lines.map(line => ({
          id: uuidv4(),
          text: line.trim(),
          completed: false,
          date: state.activeDay,
          quadrant: 'not-urgent-important' as Quadrant,
          estimated_pomodoros: 1,
        }));
        return {
          tasks: [...state.tasks, ...newTasks]
        };
      }),

      setFilterQuadrant: (quadrant) => set({ filterQuadrant: quadrant }),
    }),
    {
      name: 'focusgrid-storage',
    }
  )
);
