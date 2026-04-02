import React, { useState, useEffect, useRef } from 'react';
import { Icons } from './Icons';

interface Command {
  id: string;
  title: string;
  shortcut?: string;
  icon: React.ReactNode;
  action: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  commands: Command[];
}

export const CommandPalette = ({ isOpen, onClose, commands }: CommandPaletteProps) => {
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredCommands = commands.filter(cmd => 
    cmd.title.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setSearch('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      setSelectedIndex(prev => (prev + 1) % Math.max(1, filteredCommands.length));
    } else if (e.key === 'ArrowUp') {
      setSelectedIndex(prev => (prev - 1 + filteredCommands.length) % Math.max(1, filteredCommands.length));
    } else if (e.key === 'Enter') {
      if (filteredCommands[selectedIndex]) {
        filteredCommands[selectedIndex].action();
        onClose();
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-start justify-center pt-[15vh] px-4">
      <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-700"
        onClick={onClose}
      />
      
      <div 
        className="relative w-full max-w-xl glass-zen rounded-[32px] shadow-2xl border border-white/20 overflow-hidden flex flex-col transition-all duration-700 animate-command-in"
      >
        <div className="flex items-center px-8 border-b border-white/10 h-20">
          <Icons.Search size={22} className="opacity-30" />
          <input 
            ref={inputRef}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search commands or documents..."
            className="flex-1 bg-transparent border-none outline-none px-6 text-lg placeholder:opacity-20 font-medium"
          />
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 opacity-30 text-[10px] font-bold uppercase tracking-widest">
            Esc
          </div>
        </div>

        <div className="max-h-[400px] overflow-y-auto p-4 custom-scrollbar">
          {filteredCommands.length > 0 ? (
            <div className="space-y-1">
              {filteredCommands.map((cmd, idx) => (
                <div 
                  key={cmd.id}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => {
                    cmd.action();
                    onClose();
                  }}
                  className={`flex items-center justify-between p-4 rounded-2xl cursor-pointer transition-all ${
                    idx === selectedIndex ? 'bg-zen-accent text-white' : 'hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-xl ${idx === selectedIndex ? 'bg-white/20' : 'bg-zen-accent/10 text-zen-accent'}`}>
                      {cmd.icon}
                    </div>
                    <span className="font-medium text-sm">{cmd.title}</span>
                  </div>
                  {cmd.shortcut && (
                    <div className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-md ${
                        idx === selectedIndex ? 'bg-white/20 text-white' : 'bg-white/5 opacity-40'
                    }`}>
                      {cmd.shortcut}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 flex flex-col items-center gap-4 opacity-20">
              <Icons.Zap size={32} />
              <p className="text-xs font-bold uppercase tracking-widest">No matching documentation anchors...</p>
            </div>
          )}
        </div>

        <div className="px-8 h-14 bg-white/5 border-t border-white/10 flex items-center justify-between">
           <div className="flex items-center gap-6 opacity-30">
                <div className="flex items-center gap-2 text-[8px] font-bold uppercase tracking-widest">
                    <span className="px-1.5 py-0.5 rounded border border-current">↑↓</span>
                    Navigate
                </div>
                <div className="flex items-center gap-2 text-[8px] font-bold uppercase tracking-widest">
                    <span className="px-1.5 py-0.5 rounded border border-current">Enter</span>
                    Select
                </div>
           </div>
           <div className="text-[8px] font-bold uppercase tracking-[.3em] opacity-20">
              Markiyo Zen Command
           </div>
        </div>
      </div>
    </div>
  );
};
