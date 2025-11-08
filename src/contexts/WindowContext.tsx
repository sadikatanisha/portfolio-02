import React, { createContext, useContext, useState, useCallback } from 'react';
import { WindowState, WindowConfig } from '@/types/window';
import { useSound } from '@/hooks/useSound';

interface WindowContextType {
  windows: WindowState[];
  openWindow: (id: string) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  updateWindowPosition: (id: string, position: { x: number; y: number }) => void;
  updateWindowSize: (id: string, size: { width: number; height: number }) => void;
  registerWindow: (config: WindowConfig) => void;
}

const WindowContext = createContext<WindowContextType | undefined>(undefined);

export const useWindows = () => {
  const context = useContext(WindowContext);
  if (!context) {
    throw new Error('useWindows must be used within WindowProvider');
  }
  return context;
};

export const WindowProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [maxZIndex, setMaxZIndex] = useState(1);
  
  // Initialize sound effects
  const playOpenSound = useSound('/sounds/click.mp3', 0.4);
  const playCloseSound = useSound('/sounds/close.mp3', 0.4);

  const registerWindow = useCallback((config: WindowConfig) => {
    setWindows((prev) => {
      if (prev.find((w) => w.id === config.id)) return prev;
      return [
        ...prev,
        {
          ...config,
          isOpen: false,
          isMinimized: false,
          position: config.defaultPosition || { x: 100, y: 100 },
          size: config.defaultSize || { width: 600, height: 400 },
          zIndex: 1,
        },
      ];
    });
  }, []);

  const openWindow = useCallback((id: string) => {
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id
          ? { ...w, isOpen: true, isMinimized: false, zIndex: maxZIndex + 1 }
          : w
      )
    );
    setMaxZIndex((z) => z + 1);
    // Play open sound effect
    playOpenSound();
  }, [maxZIndex, playOpenSound]);

  const closeWindow = useCallback((id: string) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, isOpen: false } : w)));
    // Play close sound effect
    playCloseSound();
  }, [playCloseSound]);

  const minimizeWindow = useCallback((id: string) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, isMinimized: true } : w)));
  }, []);

  const focusWindow = useCallback((id: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, zIndex: maxZIndex + 1 } : w))
    );
    setMaxZIndex((z) => z + 1);
  }, [maxZIndex]);

  const updateWindowPosition = useCallback((id: string, position: { x: number; y: number }) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, position } : w)));
  }, []);

  const updateWindowSize = useCallback((id: string, size: { width: number; height: number }) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, size } : w)));
  }, []);

  return (
    <WindowContext.Provider
      value={{
        windows,
        openWindow,
        closeWindow,
        minimizeWindow,
        focusWindow,
        updateWindowPosition,
        updateWindowSize,
        registerWindow,
      }}
    >
      {children}
    </WindowContext.Provider>
  );
};
