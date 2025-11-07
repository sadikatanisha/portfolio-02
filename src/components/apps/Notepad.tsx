import React, { useState } from 'react';
import { cn } from '@/lib/utils';

export const Notepad: React.FC = () => {
  const [content, setContent] = useState('');

  return (
    <div className="h-full flex flex-col bg-card">
      <div className="p-4 border-b border-border flex items-center gap-2">
        <select className="px-3 py-1.5 rounded border border-input bg-background text-sm">
          <option>Arial</option>
          <option>Times New Roman</option>
          <option>Courier New</option>
        </select>
        <select className="px-3 py-1.5 rounded border border-input bg-background text-sm">
          <option>16px</option>
          <option>14px</option>
          <option>18px</option>
          <option>20px</option>
        </select>
      </div>
      
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Start typing..."
        className={cn(
          "flex-1 p-6 resize-none outline-none",
          "bg-card text-card-foreground",
          "font-sans text-base leading-relaxed"
        )}
      />
    </div>
  );
};
