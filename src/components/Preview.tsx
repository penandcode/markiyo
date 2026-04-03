import React, { useEffect, useMemo, useRef, useImperativeHandle } from 'react';

declare global {
  interface Window {
    katex: any;
    marked: any;
    DOMPurify: any;
    mermaid: any;
    Prism: any;
  }
}

interface PreviewProps {
  code: string;
  isZen: boolean;
  fontSize?: number;
  fontFamily?: 'sans' | 'serif' | 'mono';
  selectedWord?: string;
  onScroll?: (e: React.UIEvent<HTMLDivElement>) => void;
}

export const Preview = React.forwardRef<HTMLDivElement, PreviewProps>(
  ({ code, isZen, fontSize, fontFamily, selectedWord, onScroll }, ref) => {
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useImperativeHandle(ref, () => scrollRef.current as HTMLDivElement);

  // Extract and Parse Frontmatter
  const frontmatter = useMemo(() => {
    const match = code.match(/^---([\s\S]*?)---/);
    if (!match) return null;
    
    const yaml = match[1];
    const data: Record<string, any> = {};
    const lines = yaml.split('\n');
    
    lines.forEach(line => {
      const parts = line.split(':');
      if (parts.length >= 2) {
        const key = parts[0].trim();
        let value: any = parts.slice(1).join(':').trim();
        
        if (value.startsWith('[') && value.endsWith(']')) {
          try {
            value = value.slice(1, -1).split(',').map((s: string) => s.trim().replace(/^["']|["']$/g, ''));
          } catch (e) {}
        } else {
           value = value.replace(/^["']|["']$/g, '');
        }
        if (key) data[key] = value;
      }
    });
    
    return Object.keys(data).length > 0 ? data : null;
  }, [code]);

  const htmlContent = useMemo(() => {
    if (!window.marked || !window.DOMPurify) return "";
    const cleanRaw = code.replace(/^---[\s\S]*?---\n*/, '');
    
    try {
        const rawHtml = window.marked.parse(cleanRaw);
        return window.DOMPurify.sanitize(rawHtml, {
             ADD_TAGS: ["iframe", "img", "meta", "style", "table", "thead", "tbody", "tr", "th", "td", "u", "kbd", "mark", "sub", "sup"],
             ADD_ATTR: ["style", "allow", "allowfullscreen", "frameborder", "scrolling", "rowspan", "colspan"]
        });
    } catch (e) {
        return "Rendering error...";
    }
  }, [code]);

  // --- Phase A: Content Hydration Protocol (Expensive) ---
  useEffect(() => {
    if (scrollRef.current) {
        const doc = scrollRef.current;
        const container = doc.querySelector('.sanctuary-content-root');
        if (!container) return;

        // Atomic Hydration
        container.innerHTML = htmlContent;

        // 1. Prism Syntax Highlighting
        if (window.Prism) window.Prism.highlightAllUnder(container);

        // 2. Katex Mathematical Protocols
        if (window.katex) {
            const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null);
            let node;
            const nodesToProcess: { node: Text; text: string }[] = [];
            while (node = walker.nextNode()) {
                if (node.textContent?.includes('$')) nodesToProcess.push({ node: node as Text, text: node.textContent });
            }

            nodesToProcess.forEach(({ node, text }) => {
                try {
                    const parts = text.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g);
                    if (parts.length > 1) {
                        const fragment = document.createDocumentFragment();
                        parts.forEach(part => {
                            if (part.startsWith('$$') && part.endsWith('$$')) {
                                const span = document.createElement('span');
                                window.katex.render(part.slice(2, -2), span, { displayMode: true, throwOnError: false });
                                fragment.appendChild(span);
                            } else if (part.startsWith('$') && part.endsWith('$')) {
                                const span = document.createElement('span');
                                window.katex.render(part.slice(1, -1), span, { displayMode: false, throwOnError: false });
                                fragment.appendChild(span);
                            } else {
                                fragment.appendChild(document.createTextNode(part));
                            }
                        });
                        node.parentNode?.replaceChild(fragment, node);
                    }
                } catch (e) {}
            });
        }

        // 3. Mermaid Visualizing Protocols
        const mermaidBlocks = container.querySelectorAll('pre code.language-mermaid');
        mermaidBlocks.forEach((block) => {
            const m_container = document.createElement('div');
            m_container.className = 'mermaid-container my-8 flex justify-center w-full';
            block.parentElement?.parentElement?.replaceChild(m_container, block.parentElement);
            
            if (window.mermaid) {
               const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
               window.mermaid.render(id, block.textContent || "")
                 .then((res: any) => {
                     m_container.innerHTML = res.svg || res;
                 })
                 .catch(() => {
                     m_container.innerHTML = `<div class="p-8 border border-dashed border-zen-border rounded-3xl flex flex-col items-center justify-center gap-4 opacity-20 w-full min-h-[100px] text-[10px] uppercase tracking-widest font-bold">Visualizing...</div>`;
                 });
            }
        });
    }
  }, [htmlContent]);

  // --- Phase B: Focal Synchronization Protocol (Optimized) ---
  useEffect(() => {
    if (scrollRef.current) {
        const container = scrollRef.current.querySelector('.sanctuary-content-root');
        if (!container) return;

        // 1. Instant Cleanliness Protocol
        const marks = container.querySelectorAll('mark.selection-focal-point');
        marks.forEach(mark => {
            const text = mark.textContent || "";
            mark.parentNode?.replaceChild(document.createTextNode(text), mark);
        });

        // 2. High-Performance Injection
        if (selectedWord && selectedWord.trim().length > 1) {
            const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null);
            let node;
            const nodesToProcess: { node: Text; text: string }[] = [];
            while (node = walker.nextNode()) {
                const text = node.textContent;
                if (text && text.toLowerCase().includes(selectedWord.toLowerCase())) {
                    const parent = node.parentElement;
                    // Ensure we don't highlight math or script tags
                    if (parent && !['SCRIPT', 'STYLE', 'BUTTON'].includes(parent.tagName)) {
                        nodesToProcess.push({ node: node as Text, text });
                    }
                }
            }

            nodesToProcess.forEach(({ node, text }) => {
                if (!node.parentNode) return;
                try {
                    const regex = new RegExp(`(${selectedWord.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')})`, 'gi');
                    const parts = text.split(regex);
                    if (parts.length > 1) {
                        const fragment = document.createDocumentFragment();
                        parts.forEach(part => {
                            if (part.toLowerCase() === selectedWord.toLowerCase()) {
                                const mark = document.createElement('mark');
                                mark.className = 'selection-focal-point bg-zen-accent/30 text-inherit rounded-md px-1 ring-1 ring-zen-accent/20 transition-all duration-300';
                                mark.textContent = part;
                                fragment.appendChild(mark);
                            } else if (part) {
                                fragment.appendChild(document.createTextNode(part));
                            }
                        });
                        node.parentNode.replaceChild(fragment, node);
                    }
                } catch (e) {}
            });
        }
    }
  }, [selectedWord]);

  return (
    <div 
      ref={scrollRef}
      onScroll={onScroll}
      className={`flex-1 h-full overflow-y-auto transition-all duration-1000 bg-zen-bg scrollbar-hide ${
        isZen ? 'px-20 md:px-60 pt-40 pb-60' : 'p-20'
      }`}
    >
      <div 
        ref={contentRef}
        style={{ fontSize: fontSize ? `${fontSize}px` : 'inherit' }}
        className={`writing-canvas prose-zen animate-zen max-w-[800px] mx-auto pb-64 font-${fontFamily || 'sans'}`}
      >
        {frontmatter && (
          <div className="frontmatter-table mb-16 overflow-hidden rounded-2xl border border-zen-border bg-zen-accent/5">
            <div className="px-6 py-4 border-b border-zen-border bg-zen-accent/10">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">Metadata Overview</span>
            </div>
            <table className="w-full text-sm">
              <tbody>
                {Object.entries(frontmatter).map(([key, value]) => (
                  <tr key={key} className="border-b last:border-b-0 border-zen-border/30">
                    <td className="px-6 py-4 font-semibold w-1/3 opacity-70 capitalize">{key}</td>
                    <td className="px-6 py-4 opacity-90">
                      {Array.isArray(value) ? (
                        <div className="flex flex-wrap gap-2">
                          {value.map((item, idx) => (
                            <span key={idx} className="px-2 py-0.5 rounded-md bg-zen-accent/10 text-zen-accent text-[11px] font-medium border border-zen-accent/20">
                              {item}
                            </span>
                          ))}
                        </div>
                      ) : String(value)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="sanctuary-content-root" dangerouslySetInnerHTML={{ __html: htmlContent }} />
      </div>
    </div>
  );
});
