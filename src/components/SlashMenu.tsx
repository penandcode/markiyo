import { useState, useEffect } from 'react';
import { Icons } from './Icons';

interface SlashMenuProps {
  position: { top: number; left: number };
  onSelect: (cmd: string) => void;
  onClose: () => void;
}

export const SlashMenu = ({ position, onSelect, onClose }: SlashMenuProps) => {
  const [index, setIndex] = useState(0);
  const commands = [
    { label: 'Heading 1', icon: <Icons.Bold size={14} />, cmd: '# ' },
    { label: 'Heading 2', icon: <Icons.Bold size={14} />, cmd: '## ' },
    { label: 'Bullet List', icon: <Icons.List size={14} />, cmd: '- ' },
    { label: 'Code Block', icon: <Icons.Code size={14} />, cmd: '```\n\n```' },
    { label: 'Mermaid Diagram', icon: <Icons.Zap size={14} />, cmd: '```mermaid\ngraph TD\n  A --> B\n```' },
    { label: 'LaTeX Block', icon: <Icons.Zap size={14} />, cmd: '$$\n\\sum_{i=1}^{n} e^x\n$$' },
    { label: 'LaTeX Inline', icon: <Icons.Italic size={14} />, cmd: '$E=mc^2$' },
    { label: 'Highlight', icon: <Icons.Bold size={14} />, cmd: '==  ==' },
    { label: 'Blockquote', icon: <Icons.Zap size={14} />, cmd: '> ' },
  ];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!['ArrowDown', 'ArrowUp', 'Enter', 'Escape'].includes(e.key)) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setIndex((i) => (i + 1) % commands.length);
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setIndex((i) => (i - 1 + commands.length) % commands.length);
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        onSelect(commands[index].cmd);
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [index, onSelect, onClose, commands]);

  return (
    <div
      className="fixed z-[999] w-72 glass-zen rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] p-2 animate-zen overflow-hidden border border-zen-border"
      style={{
        top: Math.min(position.top, window.innerHeight - 400),
        left: Math.min(position.left, window.innerWidth - 300),
      }}
    >
      <div className="px-5 py-3 text-[10px] text-zen-muted font-black uppercase tracking-[0.4em] opacity-40 border-b border-zen-border mb-2">
        Editor Intelligence
      </div>
      <div className="max-h-[300px] overflow-y-auto pr-1">
        {commands.map((c, i) => (
          <div
            key={i}
            className={`flex items-center gap-4 p-3 rounded-2xl text-sm transition-all cursor-pointer ${
              index === i
                ? 'bg-zen-accent text-white shadow-xl scale-[1.02]'
                : 'text-zen-text opacity-40 hover:bg-zen-accent/10 hover:opacity-100'
            }`}
            onClick={() => onSelect(c.cmd)}
          >
            <div
              className={`w-10 h-10 flex items-center justify-center rounded-2xl transition-colors ${
                index === i ? 'bg-white/20' : 'bg-zen-accent/10 text-zen-accent'
              }`}
            >
              {c.icon}
            </div>
            <span className="font-medium tracking-tight whitespace-nowrap">{c.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
