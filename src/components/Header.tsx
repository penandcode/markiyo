import React from 'react';
import { Icons } from './Icons';

interface HeaderProps {
  isZen: boolean;
  view: 'editor' | 'split' | 'preview';
  theme: 'dark' | 'light';
  onSetView: (v: 'editor' | 'split' | 'preview') => void;
  onSetTheme: () => void;
  onSetZen: () => void;
  onExport: (type: 'md' | 'html' | 'pdf') => void;
  onHome: () => void;
  onImport: () => void;
  stats: { words: number; chars: number; lines: number };
  fontSize: number;
  onSetFontSize: (size: number) => void;
  fontFamily: 'sans' | 'serif' | 'mono';
  onSetFontFamily: (family: 'sans' | 'serif' | 'mono') => void;
}

export const Header = ({
  isZen, view, theme,
  onSetView, onSetTheme, onSetZen, onExport, onHome, onImport, stats,
  fontSize, onSetFontSize, fontFamily, onSetFontFamily
}: HeaderProps) => {
  const [showExport, setShowExport] = React.useState(false);

  return (
    <header
      className={`h-24 shrink-0 flex items-center justify-between px-6 md:px-16 group/header transition-all duration-700 relative z-[40] ${isZen ? 'opacity-0 h-0 pointer-events-none' : 'opacity-100'
        }`}
    >
      <div className='flex items-center gap-4 md:gap-10'>
        <div
          onClick={onHome}
          className='text-xs md:text-sm font-black tracking-[0.3em] transform uppercase opacity-30 hover:opacity-100 cursor-pointer select-none'
        >
          markiyo
        </div>
        <div className='hidden md:flex gap-6'>
          {(['editor', 'split', 'preview'] as const).map(v => (
            <button
              key={v}
              onClick={() => onSetView(v)}
              className={`text-[10px] uppercase font-bold tracking-[0.2em] transition-all ${view === v ? 'text-zen-accent opacity-100' : 'opacity-20 hover:opacity-100'
                }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className='flex items-center gap-3 md:gap-10'>
        <div className='hidden lg:flex items-center gap-6 px-10 border-x border-zen-border h-24'>
          <span className="text-[10px] font-black tracking-[0.4em] uppercase opacity-20 whitespace-nowrap">
            {stats.words}w <span className="opacity-20 mx-2">/</span> {stats.lines}l
          </span>
        </div>

        <div className='flex items-center gap-2 md:gap-6 opacity-30 group-hover/header:opacity-100 transition-opacity'>
          <div className="hidden xl:flex items-center gap-1 border-r border-zen-border px-8">
            {(['sans', 'serif', 'mono'] as const).map(f => (
                <button 
                  key={f}
                  onClick={() => onSetFontFamily(f)}
                  className={`text-[8px] font-black uppercase tracking-widest p-2 rounded-lg transition-all ${
                    fontFamily === f ? 'bg-zen-accent/10 text-zen-accent' : 'opacity-20 hover:opacity-100'
                  }`}
                >
                  {f}
                </button>
            ))}
          </div>
          <button onClick={onImport} className='hidden lg:flex items-center gap-2 p-2 hover:text-zen-accent transition-colors group/import'>
            <Icons.Plus size={18} className="opacity-40 group-hover/import:opacity-100" />
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-40 group-hover/import:opacity-100 transition-opacity">Import</span>
          </button>
          <div className="flex items-center gap-2 border-r border-zen-border px-4 md:px-8">
            <button onClick={() => onSetFontSize(fontSize - 1)} className="p-1 opacity-40 hover:opacity-100 transition-opacity">-</button>
            <span className="text-[10px] font-bold opacity-30 w-6 text-center">{fontSize}</span>
            <button onClick={() => onSetFontSize(fontSize + 1)} className="p-1 opacity-40 hover:opacity-100 transition-opacity">+</button>
          </div>
          <button onClick={onSetTheme} className='p-2 hover:text-zen-accent transition-colors'>
            {theme === 'dark' ? <Icons.Sun size={18} /> : <Icons.Moon size={18} />}
          </button>
          <button onClick={onSetZen} className='hidden md:block p-2 hover:text-zen-accent transition-colors'>
            <Icons.Zen size={18} />
          </button>
        </div>

        <div className='relative md:ml-4'>
          <button
            onClick={() => setShowExport(!showExport)}
            className='px-5 md:px-8 py-2 md:py-3 bg-zen-text text-zen-bg rounded-full text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-zen-accent/5 hover:scale-105 active:scale-95 transition-all whitespace-nowrap'
          >
            <span className="hidden md:inline">Export</span>
            <span className="md:hidden">Export</span>
          </button>
          {showExport && (
            <div className='absolute top-14 right-0 w-56 glass-zen rounded-3xl shadow-2xl p-2 flex flex-col gap-1 z-[210] border border-zen-border animate-zen'>
              <div className="px-5 py-3 text-[8px] font-black uppercase tracking-[0.4em] opacity-40 border-b border-zen-border mb-2">
                Format Protocol
              </div>
              {(['md', 'html', 'pdf'] as const).map(type => (
                <button
                  key={type}
                  onClick={() => { onExport(type); setShowExport(false); }}
                  className='flex items-center justify-between p-4 hover:bg-zen-accent hover:text-white rounded-2xl transition-all text-[10px] font-bold uppercase tracking-widest'
                >
                  <span>{type === 'md' ? 'Markdown Script' : type === 'html' ? 'Web Interface' : 'Scientific PDF'}</span>
                  <Icons.Download size={12} className="opacity-40" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
