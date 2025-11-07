import React from 'react';
import { Coffee, Menu as MenuIcon, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

export const MenuBar: React.FC = () => {
  const [currentTime, setCurrentTime] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={cn(
      "h-12 bg-menubar-bg text-menubar-fg",
      "flex items-center justify-between px-4",
      "border-b border-window-border/30",
      "backdrop-blur-md"
    )}>
      <div className="flex items-center gap-6">
        <button className="flex items-center gap-2 hover:bg-white/10 px-3 py-1.5 rounded-lg transition-colors">
          <Coffee className="w-5 h-5" />
          <span className="font-semibold">CafeOS</span>
        </button>
        
        <div className="flex items-center gap-1">
          <button className="px-3 py-1.5 hover:bg-white/10 rounded-lg transition-colors text-sm">
            Apps
          </button>
          <button className="px-3 py-1.5 hover:bg-white/10 rounded-lg transition-colors text-sm">
            About
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm font-medium">
          {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </div>
  );
};
