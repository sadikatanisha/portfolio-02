import React from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DesktopIconProps {
  icon: LucideIcon;
  label: string;
  onClick: () => void;
}

export const DesktopIcon: React.FC<DesktopIconProps> = ({ icon: Icon, label, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-2 p-3 rounded-lg",
        "hover:bg-desktop-icon/50 backdrop-blur-sm",
        "transition-all duration-200",
        "group cursor-pointer",
        "border border-transparent hover:border-window-border/30"
      )}
    >
      <div className={cn(
        "w-16 h-16 rounded-xl flex items-center justify-center",
        "bg-desktop-icon shadow-lg",
        "group-hover:scale-110 transition-transform duration-200",
        "border border-window-border/50"
      )}>
        <Icon className="w-8 h-8 text-primary" />
      </div>
      <span className="text-sm font-medium text-foreground text-center px-2 py-1 rounded bg-background/80 backdrop-blur-sm">
        {label}
      </span>
    </button>
  );
};
