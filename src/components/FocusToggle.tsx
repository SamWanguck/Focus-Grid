'use client';

import { useStore } from '@/store/useStore';
import { Switch } from '@/components/ui/switch'; // I'll build a simple one
import { Moon, Sun, Focus } from 'lucide-react';
import { cn } from '@/lib/utils';

export function FocusToggle() {
  const { focusMode, setFocusMode } = useStore();

  return (
    <button
      onClick={() => setFocusMode(!focusMode)}
      className={cn(
        "p-2 rounded-full transition-all duration-300",
        focusMode 
          ? "bg-neon-purple text-white neon-border-purple" 
          : "bg-muted text-muted-foreground hover:bg-secondary"
      )}
      title={focusMode ? "Disable Focus Mode" : "Enable Focus Mode"}
    >
      <div className={cn("transition-transform duration-500", focusMode && "rotate-180")}>
        <Focus size={24} />
      </div>
    </button>
  );
}
