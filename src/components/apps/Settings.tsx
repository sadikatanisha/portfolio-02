import React from 'react';
import { Monitor, Palette, Bell, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Settings: React.FC = () => {
  const settingsSections = [
    { icon: Monitor, label: 'Display', description: 'Screen resolution and layout' },
    { icon: Palette, label: 'Appearance', description: 'Themes and colors' },
    { icon: Bell, label: 'Notifications', description: 'Manage alerts' },
    { icon: Lock, label: 'Privacy', description: 'Security settings' },
  ];

  return (
    <div className="h-full bg-card p-6">
      <h2 className="text-2xl font-bold text-card-foreground mb-6">Settings</h2>
      
      <div className="space-y-3">
        {settingsSections.map((section) => (
          <button
            key={section.label}
            className={cn(
              "w-full flex items-center gap-4 p-4 rounded-lg",
              "bg-muted/50 hover:bg-muted transition-colors",
              "border border-border"
            )}
          >
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <section.icon className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1 text-left">
              <div className="font-medium text-card-foreground">{section.label}</div>
              <div className="text-sm text-muted-foreground">{section.description}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
