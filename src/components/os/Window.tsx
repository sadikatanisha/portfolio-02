import React, { useRef, useState } from 'react';
import { useWindows } from '@/contexts/WindowContext';
import { useIsMobile } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';

interface WindowProps {
  id: string;
  title: string;
  children: React.ReactNode;
  position: { x: number; y: number };
  size: { width: number; height: number };
  zIndex: number;
}

export const Window: React.FC<WindowProps> = ({
  id,
  title,
  children,
  position,
  size,
  zIndex,
}) => {
  const { closeWindow, minimizeWindow, focusWindow, updateWindowPosition } = useWindows();
  // Use 1025 to include 1024px tablets (like iPad Pro portrait)
  const isMobile = useIsMobile(1025);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const windowRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (isMobile) return;
    if ((e.target as HTMLElement).closest('.window-controls')) return;
    
    focusWindow(id);
    setIsDragging(true);
    setDragOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    });
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    
    const newX = e.clientX - dragOffset.x;
    const newY = e.clientY - dragOffset.y;
    
    updateWindowPosition(id, {
      x: Math.max(0, Math.min(newX, window.innerWidth - size.width)),
      y: Math.max(0, Math.min(newY, window.innerHeight - size.height)),
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  React.useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragOffset]);

  return (
    <div
      ref={windowRef}
      className={cn(
        "absolute rounded-xl overflow-hidden shadow-2xl flex flex-col",
        "bg-window-bg/95 backdrop-blur-sm",
        "border border-window-border",
        isDragging && "cursor-grabbing",
        isMobile && "rounded-none border-x-0 border-b-0"
      )}
      style={{
        left: isMobile ? 0 : position.x,
        top: isMobile ? 48 : position.y,
        width: isMobile ? '100%' : size.width,
        height: isMobile ? 'calc(100% - 48px)' : size.height,
        maxHeight: isMobile ? 'none' : 'calc(100vh - 64px)', // Ensure window fits on screen
        maxWidth: isMobile ? 'none' : 'calc(100vw - 32px)',
        zIndex,
      }}
      onMouseDown={() => focusWindow(id)}
    >
      {/* Window Header */}
      <div
        className={cn(
          "h-12 bg-window-header text-menubar-fg px-4",
          "flex items-center justify-between",
          "cursor-grab active:cursor-grabbing",
          "border-b border-window-border/50",
          "shrink-0"
        )}
        onMouseDown={handleMouseDown}
      >
        <span className="font-medium text-sm ">{title}</span>
        <div className="window-controls flex items-center gap-2">
          <button
            onClick={() => minimizeWindow(id)}
            className="w-3 h-3 rounded-full bg-warning hover:bg-warning/80 transition-colors"
            aria-label="Minimize"
          />
          <button
            onClick={() => closeWindow(id)}
            className="w-3 h-3 rounded-full bg-destructive hover:bg-destructive/80 transition-colors"
            aria-label="Close"
          />
        </div>
      </div>

      {/* Window Content */}
      <div className="flex-1 overflow-auto bg-white h-full">
        {children}
      </div>
    </div>
  );
};
