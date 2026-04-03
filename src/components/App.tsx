"use client"
import React, { useState, useEffect, useRef, useMemo } from 'react';
import mixpanel from "mixpanel-browser";

// --- Project Instrumentation: Industrial Metrics Paradigm ---
mixpanel.init('dabaf987541967dc5903f75033ae5cd1', {
  autocapture: true,
  record_sessions_percent: 100,
  api_host: 'https://api-eu.mixpanel.com',
});
import { useRouter } from 'next/navigation';
import '../app/App.css';

// Modular Components
import { Icons } from './Icons';
import { SlashMenu } from './SlashMenu';
import { Header } from './Header';
import { Library } from './Library';
import { Toolbar } from './Toolbar';
import { Preview } from './Preview';
import { CommandPalette } from './CommandPalette';

interface Note {
  id: string;
  title: string;
  content: string;
  updated_at: number;
}

const DEFAULT_CODE = `---
title: Welcome to Markdown Viewer
---

# Welcome to Markdown Viewer

## ✨ Key Features
- **Live Preview** with GitHub styling
- **Smart Import/Export** (MD, HTML, PDF)
- **Mermaid Diagrams** for visual documentation
- **LaTeX Math Support** for scientific notation

## 📊 Mermaid Diagrams
\`\`\`mermaid
graph TD
    A[Start] --> B{Focal?}
    B -- Yes --> C[Write]
    B -- No --> D[Outline]
\`\`\`
`;

function App() {
  const [mounted, setMounted] = useState(false);
  const [fontSize, setFontSize] = useState(16);

  // --- Multi-Document State ---
  const [notes, setNotes] = useState<Note[]>([]);
  const [activeNoteId, setActiveNoteId] = useState<string>('');

  useEffect(() => {
    setMounted(true);
    const savedNotes = localStorage.getItem("m_notes_zen");
    const parsedNotes = savedNotes ? JSON.parse(savedNotes) : [];
    const notesArray = parsedNotes.length > 0 ? parsedNotes : [{ 
        id: '1', 
        title: 'Welcome Note', 
        content: localStorage.getItem("m_code_zen") || DEFAULT_CODE, 
        updated_at: Date.now() 
      }];
    
    setNotes(notesArray);
    setActiveNoteId(localStorage.getItem("m_active_id_zen") || notesArray[0]?.id || '1');
    
    // UI Hydration
    setTheme((localStorage.getItem("theme") as any) || 'dark');
    setFontFamily((localStorage.getItem("m_font_family_zen") as any) || 'sans');
    setFontSize(Number(localStorage.getItem("m_font_size_zen")) || 16);
    
    // Mobile-First Ingress: Prioritize Drafting Habitat on documentation stations
    if (window.innerWidth < 768) {
      setView('editor');
    }

    // Industrial Instrumentation: Document Initial Sanctuary Entry
    mixpanel.track('Sanctuary Entry', { 
        habitat: window.innerWidth < 768 ? 'mobile' : 'desktop',
        timestamp: new Date().toISOString() 
    });
  }, []);

  const activeNote = notes.find(n => n.id === activeNoteId) || notes[0];
  const code = activeNote?.content || '';

  const setCode = (newContent: string) => {
    setNotes(prev => prev.map(n => n.id === activeNoteId ? { ...n, content: newContent, updated_at: Date.now() } : n));
  };

  useEffect(() => {
    localStorage.setItem("m_notes_zen", JSON.stringify(notes));
    localStorage.setItem("m_active_id_zen", activeNoteId);
  }, [notes, activeNoteId]);

  const createNote = () => {
    const id = Date.now().toString();
    const newNote: Note = {
      id,
      title: 'New Document',
      content: '# New Document\n\nStarted my journey...',
      updated_at: Date.now()
    };
    setNotes(prev => [newNote, ...prev]);
    setActiveNoteId(id);
    setLibraryOpen(true);
  };

  const deleteNote = (id: string) => {
    if (notes.length <= 1) return;
    const newNotes = notes.filter(n => n.id !== id);
    setNotes(newNotes);
    if (activeNoteId === id) {
        setActiveNoteId(newNotes[0].id);
    }
  };

  const renameNote = (id: string, newTitle: string) => {
    setNotes(prev => prev.map(n => n.id === id ? { ...n, title: newTitle } : n));
  };

  // --- View & UI State ---
  const [view, setView] = useState<'editor' | 'split' | 'preview'>('split');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [fontFamily, setFontFamily] = useState<'sans' | 'serif' | 'mono'>('sans');
  const [isZen, setIsZen] = useState(false);
  const [isLibraryOpen, setLibraryOpen] = useState(false);
  const router = useRouter();
  const [slashMenu, setSlashMenu] = useState<{ active: boolean; top: number; left: number }>({ 
    active: false, 
    top: 0, 
    left: 0 
  });
  
  const [splitWidth, setSplitWidth] = useState(50);
  const [isResizing, setIsResizing] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [selectedWord, setSelectedWord] = useState('');
  
  // Workspace Gestures
  const [swipeStart, setSwipeStart] = useState<number | null>(null);
  const [swipeEnd, setSwipeEnd] = useState<number | null>(null);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
        if (!isResizing) return;
        const width = (e.clientX / window.innerWidth) * 100;
        setSplitWidth(Math.min(Math.max(width, 20), 80));
    };
    const handleMouseUp = () => setIsResizing(false);

    if (isResizing) {
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!isMobile || view === 'split') return;
    setSwipeStart(e.targetTouches[0].clientX);
    setSwipeEnd(null);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isMobile || view === 'split') return;
    setSwipeEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!swipeStart || !swipeEnd || view === 'split') return;
    const distanceThreshold = 100;
    const diff = swipeStart - swipeEnd;

    if (diff > distanceThreshold && view === 'editor') setView('preview');
    if (diff < -distanceThreshold && view === 'preview') setView('editor');
  };

  // Undo/Redo History
  const [history, setHistory] = useState<string[]>([code]);
  const [historyIndex, setHistoryIndex] = useState(0);
  
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const isScrollingRef = useRef<string | null>(null);

  // --- Persistence & History ---
  useEffect(() => {
    localStorage.setItem("m_code_zen", code);
    
    const timer = setTimeout(() => {
        if (code !== history[historyIndex]) {
            const nextHistory = history.slice(0, historyIndex + 1);
            nextHistory.push(code);
            if (nextHistory.length > 50) nextHistory.shift();
            setHistory(nextHistory);
            setHistoryIndex(nextHistory.length - 1);
        }
    }, 1000);

    return () => clearTimeout(timer);
  }, [code, history, historyIndex]);

  const undo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setCode(history[historyIndex - 1]);
    }
  };

  const redo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setCode(history[historyIndex + 1]);
    }
  };

  // --- Scroll Synchronization ---
  const handleEditorScroll = (e: React.UIEvent<HTMLTextAreaElement>) => {
    if (!previewRef.current || view !== 'split' || isScrollingRef.current === 'preview') {
        if (isScrollingRef.current === 'preview') isScrollingRef.current = null;
        return;
    }
    isScrollingRef.current = 'editor';
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    const percentage = scrollTop / (scrollHeight - clientHeight);
    const preview = previewRef.current;
    preview.scrollTop = percentage * (preview.scrollHeight - preview.clientHeight);
  };

  const handlePreviewScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (!textareaRef.current || view !== 'split' || isScrollingRef.current === 'editor') {
        if (isScrollingRef.current === 'editor') isScrollingRef.current = null;
        return;
    }
    isScrollingRef.current = 'preview';
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    const percentage = scrollTop / (scrollHeight - clientHeight);
    const textarea = textareaRef.current;
    textarea.scrollTop = percentage * (textarea.scrollHeight - textarea.clientHeight);
  };

  // --- Header/Nav Handlers ---
  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.md';
    input.onchange = (e: any) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (re) => {
                const content = re.target?.result as string;
                const id = Date.now().toString();
                const newNote: Note = {
                    id,
                    title: file.name.replace('.md', ''),
                    content,
                    updated_at: Date.now()
                };
                setNotes(prev => [newNote, ...prev]);
                setActiveNoteId(id);
                setLibraryOpen(false);
            };
            reader.readAsText(file);
        }
    };
    input.click();
  };

  const handleExport = (ext: 'md' | 'html' | 'pdf') => {
    if (ext === 'pdf') {
        window.print();
        return;
    }
    const blob = new Blob([code], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `sanctuary.${ext}`;
    a.click();
  };

  // --- Command Palette Registry ---
  const commands = useMemo(() => [
    { id: 'new', title: 'Create New Document', shortcut: 'Cmd+N', icon: <Icons.Plus size={16} />, action: createNote },
    { id: 'theme', title: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`, shortcut: 'Cmd+Shift+L', icon: theme === 'dark' ? <Icons.Sun size={16} /> : <Icons.Moon size={16} />, action: () => {
        const nextTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(nextTheme);
        localStorage.setItem("theme", nextTheme);
    }},
    { id: 'zen', title: `${isZen ? 'Disable' : 'Enable'} Zen Mode`, shortcut: 'Z', icon: <Icons.Zen size={16} />, action: () => setIsZen(!isZen) },
    { id: 'font-inc', title: 'Increase Font Size', shortcut: 'Cmd++', icon: <div className="font-bold">+</div>, action: () => {
        setFontSize(prev => {
            const next = prev + 1;
            localStorage.setItem("m_font_size_zen", next.toString());
            return next;
        });
    }},
    { id: 'font-dec', title: 'Decrease Font Size', shortcut: 'Cmd+-', icon: <div className="font-bold">-</div>, action: () => {
        setFontSize(prev => {
            const next = Math.max(10, prev - 1);
            localStorage.setItem("m_font_size_zen", next.toString());
            return next;
        });
    }},
    { id: 'font-mono', title: 'Monospace Typography', icon: <Icons.Code size={16} />, action: () => {
        setFontFamily('mono');
        localStorage.setItem("m_font_family_zen", 'mono');
    }},
    { id: 'font-serif', title: 'Serif Typography', icon: <Icons.Edit size={16} />, action: () => {
        setFontFamily('serif');
        localStorage.setItem("m_font_family_zen", 'serif');
    }},
    { id: 'font-sans', title: 'Sans Typography', icon: <Icons.Glob size={16} />, action: () => {
        setFontFamily('sans');
        localStorage.setItem("m_font_family_zen", 'sans');
    }},
    { id: 'library', title: `${isLibraryOpen ? 'Close' : 'Open'} Library`, shortcut: 'L', icon: <Icons.Menu size={16} />, action: () => setLibraryOpen(!isLibraryOpen) },
    { id: 'export-pdf', title: 'Export as PDF', shortcut: 'Cmd+P', icon: <Icons.Download size={16} />, action: () => handleExport('pdf') },
    { id: 'export-md', title: 'Export as Markdown', icon: <Icons.Code size={16} />, action: () => handleExport('md') },
    { id: 'export-html', title: 'Export as HTML', icon: <Icons.Glob size={16} />, action: () => handleExport('html') },
    { id: 'import-md', title: 'Import Markdown File', shortcut: 'Cmd+I', icon: <Icons.Plus size={16} />, action: handleImport },
    ...notes.map(n => ({
        id: `note-${n.id}`,
        title: `Open: ${n.title}`,
        icon: <Icons.Edit size={16} />,
        action: () => {
            setActiveNoteId(n.id);
            setLibraryOpen(false);
        }
    }))
  ], [theme, isZen, isLibraryOpen, notes]);

  // --- Keyboard Shortcuts ---
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandOpen(prev => !prev);
      }
      if (e.key === 'Escape' && isCommandOpen) {
        setIsCommandOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && (e.key === '=' || e.key === '+')) {
        e.preventDefault();
        setFontSize(prev => {
            const next = prev + 1;
            localStorage.setItem("m_font_size_zen", next.toString());
            return next;
        });
      }
      if ((e.metaKey || e.ctrlKey) && e.key === '-') {
        e.preventDefault();
        setFontSize(prev => {
            const next = Math.max(8, prev - 1);
            localStorage.setItem("m_font_size_zen", next.toString());
            return next;
        });
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'i') {
        e.preventDefault();
        handleImport();
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [isCommandOpen]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === '/') {
        const { selectionStart } = e.currentTarget;
        const line = e.currentTarget.value.substring(0, selectionStart).split('\n').pop() || '';
        if (line === '') {
            setSlashMenu({ active: true, top: e.currentTarget.offsetTop + 20, left: 40 });
        }
    }
    
    if (e.ctrlKey || e.metaKey) {
      if (e.key === 'z') { e.preventDefault(); undo(); }
      if (e.key === 'y') { e.preventDefault(); redo(); }
      if (e.key === 's') { e.preventDefault(); /* Auto-saved */ }
    }
  };

  const handleSelect = (e: React.SyntheticEvent<HTMLTextAreaElement>) => {
    const { selectionStart, selectionEnd, value } = e.currentTarget;
    if (selectionStart !== selectionEnd) {
      const selection = value.substring(selectionStart, selectionEnd).trim();
      if (selection.length > 1 && selection.length < 50) {
        // --- High-Performance Debouncing ---
        const lastSelection = (window as any).__last_selection_zen;
        if (lastSelection === selection) return;
        (window as any).__last_selection_zen = selection;
        
        const timeoutId = (window as any).__selection_timeout_zen;
        if (timeoutId) clearTimeout(timeoutId);
        (window as any).__selection_timeout_zen = setTimeout(() => {
            setSelectedWord(selection);
        }, 150);
      } else {
        setSelectedWord('');
      }
    } else {
      setSelectedWord('');
    }
  };

  const insertText = (before: string, after: string = '') => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const text = el.value;
    const selection = text.substring(start, end);
    const replacement = before + selection + after;
    setCode(text.substring(0, start) + replacement + text.substring(end));
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(start + before.length, start + before.length + selection.length);
    }, 0);
  };

  // --- Rendering ---
  const stats = useMemo(() => ({
    words: code.split(/\s+/).filter(x => x.length).length,
    chars: code.length,
    lines: code.split('\n').length
  }), [code]);

  const outline = useMemo(() => {
    return code.split('\n')
      .filter(line => line.startsWith('#'))
      .map(line => ({
        level: line.match(/^#+/)?.[0].length || 1,
        text: line.replace(/^#+\s*/, '')
      }));
  }, [code]);

  if (!mounted) return <div className="h-screen bg-zen-bg" />;

  return (
    <div className={`h-screen flex flex-col bg-zen-bg text-zen-text transition-colors duration-700 font-sans selection:bg-zen-accent selection:text-white`}>
         {/* Adaptive Design Token: Mobile Bottom Nav Padding */}
         <div className={`flex flex-col transition-all duration-1000 flex-1 overflow-hidden ${isMobile ? 'pb-20' : ''}`}>
         
         <Header 
          isZen={isZen}
          view={view}
          theme={theme}
          onSetView={setView}
          onSetTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          onSetZen={() => setIsZen(!isZen)}
          onExport={handleExport}
          onHome={() => router.push('/')}
          onImport={handleImport}
          stats={stats}
          fontSize={fontSize}
          onSetFontSize={setFontSize}
          fontFamily={fontFamily}
          onSetFontFamily={(f) => {
              setFontFamily(f);
              localStorage.setItem("m_font_family_zen", f);
          }}
        />

         <Library 
            isOpen={isLibraryOpen} 
            outline={outline}
            notes={notes}
            activeNoteId={activeNoteId}
            onSelectNote={setActiveNoteId}
            onCreateNote={createNote}
            onDeleteNote={deleteNote}
            onRenameNote={renameNote}
            onImport={handleImport}
            onClose={() => setLibraryOpen(false)}
         />

         <div className={`h-12 border-y border-zen-border flex items-center justify-between px-10 transition-all duration-700 ${isZen ? 'opacity-0 h-0 pointer-events-none' : 'opacity-100'}`}>
            <div className='flex gap-6 overflow-x-auto no-scrollbar py-2'>
                <button 
                  onClick={() => setLibraryOpen(!isLibraryOpen)} 
                  className={`flex items-center gap-2 group transition-all ${isLibraryOpen ? 'text-zen-accent' : 'opacity-30 hover:opacity-100'}`}
                >
                    <Icons.Menu size={14} />
                    <span className='text-[10px] font-bold uppercase tracking-widest'>Navigation</span>
                </button>
            </div>
            <Toolbar isZen={isZen} onInsert={insertText} />
         </div>

         <div 
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className="flex-1 flex overflow-hidden w-full relative"
         >
            {(view === 'editor' || (view === 'split' && !isMobile)) && (
                <div 
                    style={{ width: (view === 'split' && !isMobile) ? `${splitWidth}%` : '100%' }}
                    className={`h-full flex flex-col transition-all duration-700 ${
                      isZen && view === 'editor' ? 'px-0' : 'px-4 md:px-10'
                    }`}
                >
                    {slashMenu.active && (
                       <SlashMenu 
                         position={slashMenu} 
                         onSelect={(cmd) => {
                            const { selectionStart } = textareaRef.current!;
                            setCode(code.substring(0, selectionStart - 1) + cmd + code.substring(selectionStart));
                            setSlashMenu({ ...slashMenu, active: false });
                            setTimeout(() => textareaRef.current?.focus(), 0);
                         }} 
                         onClose={() => setSlashMenu({ ...slashMenu, active: false })}
                       />
                    )}
                    <textarea
                        ref={textareaRef}
                        value={code}
                        style={{ fontSize: `${fontSize}px` }}
                        onChange={(e) => setCode(e.target.value)}
                        onKeyDown={handleKeyDown}
                        onSelect={handleSelect}
                        onScroll={handleEditorScroll}
                        spellCheck="false"
                        autoFocus
                        className={`w-full h-full bg-transparent outline-none resize-none leading-relaxed text-zen-text placeholder:opacity-10 transition-all duration-1000 font-${fontFamily} ${
                            isZen ? 'px-6 md:px-60 pt-40 pb-60' : 'p-6 md:p-20'
                        }`}
                        placeholder="Start typing..."
                    />
                </div>
            )}
            
            {view === 'split' && !isMobile && (
                <div 
                    onMouseDown={() => setIsResizing(true)}
                    className={`w-[2px] shrink-0 cursor-col-resize hover:bg-zen-accent transition-all relative z-[100] self-stretch bg-zen-accent/30 group/divider flex items-center justify-center`}
                >
                    <div className={`w-1 h-32 rounded-full transition-all duration-500 ring-2 ring-white/10 ${
                        isResizing ? 'bg-white h-48' : 'bg-zen-accent opacity-0 group-hover/divider:opacity-100'
                    }`} />
                    <div className='absolute inset-y-0 -left-10 -right-10 cursor-col-resize' />
                </div>
            )}
            
            {(view === 'preview' || (view === 'split' && !isMobile)) && (
                <div 
                  ref={previewRef}
                  style={{ width: (view === 'split' && !isMobile) ? `${100 - splitWidth}%` : '100%' }} 
                  onScroll={handlePreviewScroll}
                  className="h-full grow relative overflow-y-auto"
                >
                    <Preview 
                        ref={previewRef}
                        code={code} 
                        isZen={isZen} 
                        fontSize={fontSize}
                        selectedWord={selectedWord}
                        onScroll={handlePreviewScroll}
                    />
                </div>
            )}
         </div>
         
         {/* Mobile Bottom Navigation */}
         <div className="flex md:hidden items-center justify-around h-20 border-t border-zen-border bg-zen-bg/95 backdrop-blur-md z-50 fixed bottom-0 left-0 right-0">
             <button 
                onClick={() => setView('editor')} 
                className={`flex flex-col items-center gap-1 p-2 transition-all ${view === 'editor' ? 'text-zen-accent scale-110' : 'text-zen-text opacity-40'}`}
             >
                <Icons.Edit size={20} />
                <span className="text-[8px] font-bold uppercase tracking-widest">Write</span>
             </button>
             <button 
                onClick={() => setLibraryOpen(!isLibraryOpen)} 
                className={`flex flex-col items-center gap-1 p-2 transition-all ${isLibraryOpen ? 'text-zen-accent scale-110' : 'text-zen-text opacity-40'}`}
             >
                <Icons.Menu size={20} />
                <span className="text-[8px] font-bold uppercase tracking-widest">Outline</span>
             </button>
             <button 
                onClick={() => setView('preview')} 
                className={`flex flex-col items-center gap-1 p-2 transition-all ${view === 'preview' ? 'text-zen-accent scale-110' : 'text-zen-text opacity-40'}`}
             >
                <Icons.Eye size={20} />
                <span className="text-[8px] font-bold uppercase tracking-widest">Read</span>
             </button>
             <button 
                onClick={() => handleExport('pdf')} 
                className="flex flex-col items-center gap-1 p-2 text-zen-text opacity-40"
             >
                <Icons.Download size={20} />
                <span className="text-[8px] font-bold uppercase tracking-widest">Share</span>
             </button>
         </div>
         </div>

         <CommandPalette 
            isOpen={isCommandOpen} 
            onClose={() => setIsCommandOpen(false)} 
            commands={commands}
         />

          {isZen && (
             <button 
                 onClick={() => setIsZen(false)}
                 className="fixed top-10 right-10 z-[1000] p-4 rounded-2xl bg-zen-surface border border-zen-border shadow-2xl opacity-10 hover:opacity-100 transition-all duration-700 group flex items-center gap-4 px-6"
             >
                 <Icons.Zen size={16} className="text-zen-accent" />
                 <span className="text-[8px] font-black uppercase tracking-[0.4em] opacity-0 group-hover:opacity-40 transition-opacity whitespace-nowrap">Exit Zen Focal Habitat</span>
             </button>
          )}

          {/* History Instrumentation Hub */}
          <div className={`fixed bottom-32 right-6 md:bottom-10 md:right-10 flex flex-row items-center gap-2 md:gap-3 z-[100] transition-all duration-700 ${isZen ? 'opacity-10 translate-y-4 hover:opacity-100 hover:translate-y-0' : 'opacity-100'}`}>
            <button 
                onClick={undo}
                disabled={historyIndex <= 0}
                className="p-3 md:p-4 glass rounded-xl md:rounded-[20px] border border-white/5 shadow-2xl hover:bg-white/5 active:scale-90 disabled:opacity-10 transition-all group"
                title="Undo Sanctuary (Cmd+Z)"
            >
                <Icons.Undo size={16} className="opacity-40 group-hover:opacity-100 transition-opacity md:w-[18px] md:h-[18px]" />
            </button>
            <button 
                onClick={redo}
                disabled={historyIndex >= history.length - 1}
                className="p-3 md:p-4 glass rounded-xl md:rounded-[20px] border border-white/5 shadow-2xl hover:bg-white/5 active:scale-90 disabled:opacity-10 transition-all group"
                title="Redo Sanctuary (Cmd+Y)"
            >
                <Icons.Redo size={16} className="opacity-40 group-hover:opacity-100 transition-opacity md:w-[18px] md:h-[18px]" />
            </button>
          </div>
     </div>
  );
};

export default App;
