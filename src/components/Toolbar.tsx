import { Icons } from './Icons';

interface ToolbarProps {
  isZen: boolean;
  onInsert: (before: string, after?: string) => void;
}

export const Toolbar = ({ isZen, onInsert }: ToolbarProps) => {
  const tools = [
    { icon: <Icons.Bold />, action: () => onInsert('**', '**') },
    { icon: <Icons.Italic />, action: () => onInsert('_', '_') },
    { icon: <Icons.List />, action: () => onInsert('- ') },
    { icon: <Icons.Link />, action: () => onInsert('[', '](url)') },
    { icon: <Icons.Edit />, action: () => onInsert('==', '==') },
    { icon: <Icons.Split />, action: () => onInsert('```mermaid\ngraph TD\n  A --> B\n```') },
  ];

  return (
    <div 
      className={`fixed bottom-12 left-1/2 -translate-x-1/2 z-[60] flex items-center gap-2 p-2 glass-zen rounded-full transition-all duration-1000 ${
        isZen ? 'opacity-0 translate-y-10 scale-90' : 'opacity-100'
      }`}
    >
      {tools.map((t, idx) => (
        <button 
          key={idx} 
          onClick={t.action} 
          className='p-4 opacity-30 hover:opacity-100 hover:scale-110 transition-all rounded-full'
        >
          {t.icon}
        </button>
      ))}
    </div>
  );
};
