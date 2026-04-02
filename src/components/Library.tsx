import React from 'react';

import { Icons } from './Icons';

interface Note {
  id: string;
  title: string;
  content: string;
  updated_at: number;
}

interface LibraryProps {
  isOpen: boolean;
  outline: { level: number; text: string }[];
  onClose: () => void;
  notes: Note[];
  activeNoteId: string;
  onSelectNote: (id: string) => void;
  onCreateNote: () => void;
  onDeleteNote: (id: string) => void;
  onRenameNote: (id: string, newTitle: string) => void;
  onImport: () => void;
}

export const Library = ({ 
  isOpen, outline, onClose, notes, activeNoteId, 
  onSelectNote, onCreateNote, onDeleteNote, onRenameNote, onImport
}: LibraryProps) => {
  const [tab, setTab] = React.useState<'files' | 'outline'>('files');
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [editTitle, setEditTitle] = React.useState('');
  const [touchStart, setTouchStart] = React.useState<number | null>(null);
  const [touchEnd, setTouchEnd] = React.useState<number | null>(null);

  // Minimum swipe distance (px)
  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    if (isLeftSwipe && isOpen) {
      onClose();
    }
  };

  return (
    <>
      {/* Backdrop for Mobile */}
      <div 
        onClick={onClose}
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-[450] transition-opacity duration-700 md:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      ></div>

      <aside 
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        className={`fixed top-0 bottom-0 left-0 z-[500] glass-zen transition-all duration-1000 flex flex-col p-10 md:p-12 ${
          isOpen ? 'w-full md:w-96 translate-x-0' : 'w-full md:w-96 -translate-x-full'
        }`}
      >
        <div className='flex items-center justify-between mb-8'>
          <div className='flex gap-8 relative'>
            {(['files', 'outline'] as const).map(t => (
                <button 
                  key={t}
                  onClick={() => setTab(t)}
                  className={`relative pb-2 text-[10px] font-bold uppercase tracking-[0.3em] transition-all ${
                    tab === t ? 'text-zen-accent opacity-100' : 'opacity-20 hover:opacity-100'
                  }`}
                >
                  {t}
                  {tab === t && (
                    <div className='absolute bottom-0 left-0 right-0 h-[2px] bg-zen-accent rounded-full animate-zen' />
                  )}
                </button>
            ))}
          </div>
          <button onClick={onClose} className="md:hidden opacity-40 hover:opacity-100 transition-opacity">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>

        <div className='grow overflow-y-auto pr-4 custom-scrollbar flex flex-col'>
          {tab === 'files' ? (
            <div className="space-y-2">
                <div className="flex items-center gap-4 mb-6">
                    <button 
                        onClick={onImport}
                        className="p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors flex items-center gap-3 group/import"
                    >
                        <Icons.Plus size={16} className="opacity-40 group-hover/import:opacity-100 group-hover/import:text-zen-accent transition-all" />
                        <span className="text-[10px] font-bold uppercase tracking-widest opacity-40 group-hover:opacity-100">Import</span>
                    </button>
                    <button 
                        onClick={onCreateNote}
                        className="p-3 rounded-xl bg-zen-accent/10 hover:bg-zen-accent/20 border border-zen-accent/20 transition-all flex items-center gap-3 group/new"
                    >
                        <Icons.Plus size={16} className="text-zen-accent group-hover/new:scale-125 transition-transform" />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-zen-accent">New Document</span>
                    </button>
                </div>
                <div className="space-y-1">
                    {notes.map(note => (
                        <div 
                            key={note.id}
                            className={`group relative p-4 pl-6 rounded-2xl flex items-center justify-between transition-all cursor-pointer ${
                                activeNoteId === note.id ? 'bg-zen-accent/10 border border-zen-border' : 'hover:bg-zen-accent/5'
                            }`}
                            onClick={() => onSelectNote(note.id)}
                        >
                            {/* Active Project Marker */}
                            {activeNoteId === note.id && (
                                <div className='absolute left-2 top-4 bottom-4 w-1 bg-zen-accent rounded-full shadow-lg shadow-zen-accent/40' />
                            )}
                            
                            <div className="flex flex-col gap-1 min-w-0 pr-4 flex-1">
                                {editingId === note.id ? (
                                    <input 
                                        autoFocus
                                        value={editTitle}
                                        onChange={(e) => setEditTitle(e.target.value)}
                                        onBlur={() => {
                                            if (editTitle.trim()) onRenameNote(note.id, editTitle);
                                            setEditingId(null);
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                                if (editTitle.trim()) onRenameNote(note.id, editTitle);
                                                setEditingId(null);
                                            }
                                            if (e.key === 'Escape') setEditingId(null);
                                        }}
                                        className="bg-zen-accent/10 text-zen-text outline-none px-2 py-1 rounded-lg text-sm w-full border border-zen-accent/30"
                                    />
                                ) : (
                                    <>
                                        <span className={`text-sm font-bold truncate ${activeNoteId === note.id ? 'text-zen-accent' : 'text-zen-text opacity-80'}`}>
                                            {note.title}
                                        </span>
                                        <span className={`text-[8px] uppercase font-black tracking-widest opacity-20 ${activeNoteId === note.id ? 'opacity-40' : ''}`}>
                                            Last Focal Sync: {new Date(note.updated_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </>
                                )}
                            </div>
                            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button 
                                    onClick={(e) => { 
                                        e.stopPropagation(); 
                                        setEditingId(note.id);
                                        setEditTitle(note.title);
                                    }}
                                    className={`p-2 rounded-xl transition-all ${activeNoteId === note.id ? 'hover:bg-zen-accent/20 text-zen-accent' : 'opacity-40 hover:opacity-100 hover:bg-zen-accent/10'}`}
                                >
                                    <Icons.Edit size={14} />
                                </button>
                                <button 
                                    onClick={(e) => { e.stopPropagation(); onDeleteNote(note.id); }}
                                    className={`p-2 rounded-xl transition-all ${activeNoteId === note.id ? 'hover:bg-zen-accent/20 text-zen-accent' : 'opacity-40 hover:opacity-100 hover:bg-zen-accent/10 hover:text-red-500'}`}
                                >
                                    <Icons.Trash size={14} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
          ) : (
            <div className='space-y-8'>
              {outline.map((o, i) => (
                <div 
                  key={i} 
                  style={{ paddingLeft: `${(o.level - 1) * 20}px` }} 
                  onClick={() => {
                      if (window.innerWidth < 768) onClose();
                  }}
                  className={`text-sm cursor-pointer group flex items-baseline gap-3 ${
                    o.level === 1 ? 'font-medium' : 'opacity-40 hover:opacity-100'
                  } transition-all truncate`}
                >
                  <span className="text-[10px] opacity-10 group-hover:opacity-40">{o.level === 1 ? '•' : '—'}</span>
                  <span className="truncate">{o.text}</span>
                </div>
              ))}
              {outline.length === 0 && (
                <div className='text-xs opacity-20 italic font-medium'>
                  A desert of thoughts...
                </div>
              )}
            </div>
          )}
        </div>

        <button 
          onClick={onClose} 
          className='mt-12 hidden md:block text-[10px] font-bold uppercase opacity-30 hover:opacity-100 tracking-widest'
        >
          Close Outline
        </button>
        
        <div className="md:hidden h-20"></div> {/* Mobile safe area for bottom nav */}
      </aside>
    </>
  );
};
