import React from 'react';
import { cn } from '@/lib/utils';

interface DesktopIconProps {
  icon: string; 
  label: string;
  onClick: () => void;
}

export const DesktopIcon: React.FC<DesktopIconProps> = ({ icon, label, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-2 p-3 rounded-lg",
        // "hover:bg-desktop-icon/50 backdrop-blur-sm",
        "transition-all duration-200",
        "group cursor-pointer",
        // "border border-transparent hover:border-window-border/30"
      )}
    >
      <div className={cn(
        "w-16 h-16 rounded-xl flex items-center justify-center",
        // "bg-desktop-icon shadow-lg",
        "group-hover:scale-105 transition-transform duration-200",
        // "border border-window-border/50"
      )}>
        <img 
          src={icon} 
          alt={label}
          className="w-10 h-10 object-contain"
          onError={(e) => {
            // Fallback to a placeholder if image fails to load
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
      </div>
      <span className="text-sm font-normal text-foreground text-center px-0.5 py-0.3 rounded bg-background/80 backdrop-blur-sm tracking-tight">
        {label}
      </span>
    </button>
  );
};
