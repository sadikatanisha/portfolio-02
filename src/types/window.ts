export interface WindowConfig {
  id: string;
  title: string;
  icon: string;
  component: React.ComponentType;
  defaultSize?: { width: number; height: number };
  defaultPosition?: { x: number; y: number };
}

export interface WindowState extends WindowConfig {
  isOpen: boolean;
  isMinimized: boolean;
  position: { x: number; y: number };
  size: { width: number; height: number };
  zIndex: number;
}
