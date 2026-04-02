import { useEffect, useRef } from 'react';

export const Mermaid = ({ text }: { text: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const chartId = useRef(`mermaid-${Math.random().toString(36).slice(2, 9)}`);

  useEffect(() => {
    const renderChart = async () => {
      const mermaid = (window as any).mermaid;
      if (ref.current && text && mermaid) {
        try {
          ref.current.innerHTML = "";
          mermaid.initialize({ 
            startOnLoad: true, 
            theme: 'neutral', 
            securityLevel: 'loose', 
            fontFamily: 'Inter' 
          });
          const { svg } = await mermaid.render(chartId.current, text);
          if (ref.current) ref.current.innerHTML = svg;
        } catch (e) {
          if (ref.current) {
            ref.current.innerHTML = `<div class="p-8 text-xs text-zen-muted italic opacity-50 uppercase tracking-widest text-center">Invalid Diagram Syntax</div>`;
          }
        }
      }
    };
    renderChart();
  }, [text]);

  return (
    <div 
      ref={ref} 
      className="mermaid-container flex justify-center my-16 bg-zen-surface p-10 rounded-3xl shadow-zen border border-zen-border" 
    />
  );
};
