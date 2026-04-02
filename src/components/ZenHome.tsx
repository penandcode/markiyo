import React from 'react';
import { Icons } from './Icons';

interface ZenHomeProps {
  onGetStarted: () => void;
}

export const ZenHome = ({ onGetStarted }: ZenHomeProps) => {
  return (
    <div className='min-h-screen bg-zen-bg text-zen-text font-sans overflow-x-hidden selection:bg-zen-accent/30 selection:text-zen-accent'>
        {/* Glow Effects */}
        <div className='fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-zen-accent/5 rounded-full blur-[120px] pointer-events-none animate-zen'></div>
        <div className='fixed bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-zen-accent/5 rounded-full blur-[100px] pointer-events-none animate-zen' style={{ animationDelay: '-4s' }}></div>

        {/* Navigation */}
        <nav className='relative z-50 flex items-center justify-between px-8 md:px-20 py-10 max-w-[1600px] mx-auto'>
            <div className='flex items-center gap-3 group cursor-default'>
                <div className='w-10 h-10 bg-zen-accent rounded-xl flex items-center justify-center shadow-lg shadow-zen-accent/20 group-hover:scale-110 transition-transform duration-500'>
                    <Icons.Sparkle size={20} className="text-white" />
                </div>
                <span className='text-3xl font-bold tracking-tighter'>markiyo</span>
            </div>
            
            <div className='hidden md:flex items-center gap-10 text-sm font-bold uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity'>
                <a href="#features" className='hover:text-zen-accent transition-colors'>Features</a>
                <a href="#demo" className='hover:text-zen-accent transition-colors'>Sanctuary</a>
                <button 
                  onClick={onGetStarted}
                  className='group relative bg-zen-text text-zen-bg px-8 py-3 rounded-full hover:scale-[1.02] active:scale-95 transition-all duration-500 shadow-xl overflow-hidden'
                >
                    <div className='absolute inset-0 bg-zen-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500'></div>
                    <span className='relative z-10 group-hover:text-zen-bg transition-colors duration-500'>Launch Editor</span>
                </button>
            </div>
        </nav>

        {/* Hero Section */}
        <header className='relative z-10 px-8 md:px-20 pt-20 pb-40 max-w-[1600px] mx-auto text-center md:text-left grid md:grid-cols-2 gap-20 items-center'>
            <div className='flex flex-col gap-8'>
                <div className='inline-flex items-center gap-3 px-4 py-2 bg-zen-accent/10 text-zen-accent rounded-full w-fit mx-auto md:mx-0'>
                    <Icons.Zap size={14} />
                    <span className='text-[10px] font-bold uppercase tracking-widest'>Version 2.0 Now Live</span>
                </div>
                
                <h1 className='text-6xl md:text-9xl font-bold tracking-tighter leading-[0.9]'>
                    Writing,<br/>
                    <span className='opacity-20'>Elevated.</span>
                </h1>
                
                <p className='text-xl md:text-2xl text-zen-text/60 leading-relaxed max-w-xl'>
                    A high-fidelity markdown sanctuary for technical minds. Built for scientists, developers, and thinkers who demand precision and focus.
                </p>
                
                <div className='flex flex-col sm:flex-row items-center gap-6 mt-4'>
                    <button 
                        onClick={onGetStarted}
                        className='group relative px-12 py-6 bg-zen-text text-zen-bg rounded-2xl font-bold text-lg hover:scale-[1.02] active:scale-95 transition-all duration-500 shadow-2xl flex items-center gap-4 overflow-hidden'
                    >
                        <div className='absolute inset-0 bg-zen-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500'></div>
                        <span className='relative z-10 group-hover:text-zen-bg transition-colors duration-500'>Enter the Sanctuary</span>
                        <Icons.Edit size={20} className="relative z-10 group-hover:text-zen-bg transition-colors duration-500" />
                    </button>
                    
                    <div className='flex items-center gap-4 text-sm font-bold uppercase tracking-widest opacity-40'>
                        <div className='flex -space-x-3'>
                            {[1,2,3].map(i => (
                                <div key={i} className='w-10 h-10 rounded-full border-4 border-zen-bg bg-zen-accent/20 flex items-center justify-center'>
                                    <Icons.Sparkle size={12} className="opacity-40" />
                                </div>
                            ))}
                        </div>
                        <span>1k+ Documentation Experts</span>
                    </div>
                </div>
            </div>

            {/* Hero Mockup */}
            <div className='relative group'>
                <div className='absolute -inset-1 bg-zen-accent/20 rounded-[40px] blur-2xl group-hover:bg-zen-accent/30 transition-all duration-1000'></div>
                <div className='relative bg-zen-surface border border-zen-border rounded-[40px] shadow-2xl overflow-hidden aspect-[4/3] flex flex-col'>
                    <div className='h-12 border-b border-zen-border flex items-center px-6 gap-2'>
                        <div className='w-3 h-3 rounded-full bg-red-500/20'></div>
                        <div className='w-3 h-3 rounded-full bg-yellow-500/20'></div>
                        <div className='w-3 h-3 rounded-full bg-green-500/20'></div>
                    </div>
                    <div className='flex-1 p-8 font-mono text-sm text-zen-text/40 overflow-hidden leading-relaxed'>
                        <span className='text-zen-accent'># Welcome to the Sanctuary</span><br/>
                        Thinking is hard. Writing shouldn't be.<br/><br/>
                        <span className='text-zen-accent'>## Key Pillars</span><br/>
                        - **Scientific** Precision (LaTeX)<br/>
                        - **Technical** Clarity (Mermaid)<br/>
                        - **Developer** Experience (Prism)<br/>
                        - **Mobile** Freedom (Responsive)<br/><br/>
                        <span className='text-zen-accent'>\$\$ E = mc^2 \$\$</span><br/><br/>
                        <div className='mt-4 p-4 border border-zen-border rounded-xl bg-zen-bg/50'>
                             <div className='w-full h-2 bg-zen-accent/20 rounded-full mb-3'></div>
                             <div className='w-2/3 h-2 bg-zen-accent/10 rounded-full'></div>
                        </div>
                    </div>
                </div>
                {/* Floating Badge */}
                <div className='absolute -right-10 top-20 bg-zen-bg border border-zen-border p-6 rounded-2xl shadow-xl animate-zen flex items-center gap-4'>
                    <div className='w-12 h-12 bg-green-500/10 text-green-500 rounded-xl flex items-center justify-center'>
                        <Icons.Check size={24} />
                    </div>
                    <div>
                        <div className='text-[10px] font-bold uppercase tracking-widest opacity-40'>Auto-Synced</div>
                        <div className='text-sm font-bold'>Cloud Persistence</div>
                    </div>
                </div>
            </div>
        </header>

        {/* Features Section */}
        <section id="features" className='py-40 bg-zen-surface relative'>
            <div className='max-w-[1600px] mx-auto px-8 md:px-20'>
                <div className='flex flex-col md:flex-row justify-between items-end gap-10 mb-32'>
                    <div className='max-w-2xl'>
                        <h2 className='text-5xl md:text-7xl font-bold tracking-tighter mb-8'>
                            Precision in Every <span className='opacity-20 italic'>Pixel.</span>
                        </h2>
                        <p className='text-xl text-zen-text/50 leading-relaxed'>
                            Engineered for those who treat documentation as an art form. We've optimized the science of writing.
                        </p>
                    </div>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
                    <FeatureCard 
                        icon={<Icons.Code size={32} />}
                        title="Technical Fidelity"
                        desc="VS Code-standard syntax highlighting with line numbering and support for 200+ languages."
                    />
                    <FeatureCard 
                        icon={<Icons.Zap size={32} />}
                        title="Scientific Math"
                        desc="Full KaTeX support for complex formulas, equations, and mathematical notations."
                    />
                    <FeatureCard 
                        icon={<Icons.Glob size={32} />}
                        title="Mermaid Diagrams"
                        desc="Visualize logic with high-fidelity flowcharts, sequence diagrams, and gantt charts."
                    />
                    <FeatureCard 
                        icon={<Icons.Monitor size={32} />}
                        title="Adaptive View"
                        desc="Focal single-pane writing on mobile, professional split-pane productivity on desktop."
                    />
                </div>
            </div>
        </section>

        {/* Technical Infrastructure - Expanded Features */}
        <section className="py-40 relative group">
            <div className="max-w-[1600px] mx-auto px-8 md:px-20 grid lg:grid-cols-2 gap-20 items-center">
                <div className="relative order-2 lg:order-1">
                    <div className="absolute inset-0 bg-zen-accent/5 blur-[100px] rounded-full"></div>
                    <div className="relative glass-zen border border-zen-border rounded-[40px] p-8 md:p-12 shadow-2xl flex flex-col gap-8">
                         <div className="flex items-center gap-4">
                             <div className="w-12 h-12 rounded-2xl bg-zen-accent/10 flex items-center justify-center text-zen-accent">
                                 <Icons.Command size={24} />
                             </div>
                             <div className="flex flex-col">
                                 <span className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">Orchestration</span>
                                 <span className="text-lg font-bold">Global Command Palette</span>
                             </div>
                         </div>
                         <div className="space-y-4">
                              {[
                                { text: 'New Documentation Script', cmd: 'Cmd+N' },
                                { text: 'Toggle Visual Habitat (Theme)', cmd: 'Cmd+T' },
                                { text: 'Scientific PDF Protocol', cmd: 'Cmd+P' },
                              ].map((item, i) => (
                                <div key={i} className="flex items-center justify-between p-4 bg-zen-bg/40 rounded-2xl border border-zen-border/50">
                                     <span className="text-sm font-medium opacity-60">{item.text}</span>
                                     <span className="px-3 py-1 rounded-lg bg-zen-accent/20 text-zen-accent text-[10px] font-black">{item.cmd}</span>
                                </div>
                              ))}
                         </div>
                    </div>
                </div>
                <div className="flex flex-col gap-8 order-1 lg:order-2">
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tighter leading-[1.1]">
                        Keyboard-First <br />
                        <span className="opacity-20 italic">Orchestration.</span>
                    </h2>
                    <p className="text-xl text-zen-text/50 leading-relaxed max-w-xl">
                        Navigate your Documentation Sanctuary with zero mouse friction. Our Global Command Palette (Cmd+K) provides instantaneous access to every project focal point.
                    </p>
                    <div className="flex flex-wrap gap-4">
                         {['Slash Commands', 'Auto-Sync', 'Persistent Library'].map(feat => (
                            <div key={feat} className="px-6 py-3 rounded-full border border-zen-border text-[10px] font-black uppercase tracking-widest opacity-40 hover:opacity-100 transition-all cursor-default">
                                {feat}
                            </div>
                         ))}
                    </div>
                </div>
            </div>
        </section>

        {/* Scientific Intelligence Section */}
        <section className="py-40 bg-zen-surface relative overflow-hidden">
            <div className="max-w-[1600px] mx-auto px-8 md:px-20 grid lg:grid-cols-2 gap-20 items-center">
                 <div className="flex flex-col gap-8">
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tighter leading-[1.1]">
                        Scientific <br />
                        <span className="opacity-20 italic">Instrumentation.</span>
                    </h2>
                    <p className="text-xl text-zen-text/50 leading-relaxed max-w-xl">
                        Monitor your technical progress in real-time. From word counts to scientific formulas, Markiyo provides a high-fidelity signature for every technical project.
                    </p>
                    <div className="grid grid-cols-3 gap-6">
                         {[
                            { label: 'Words', val: '4.2k' },
                            { label: 'Lines', val: '800+' },
                            { label: 'Charts', val: '∞' },
                         ].map(s => (
                            <div key={s.label} className="p-6 rounded-3xl border border-zen-border bg-zen-bg/20 flex flex-col gap-1">
                                 <span className="text-2xl font-black">{s.val}</span>
                                 <span className="text-[8px] font-black uppercase tracking-[0.4em] opacity-30">{s.label}</span>
                            </div>
                         ))}
                    </div>
                 </div>
                 <div className="relative">
                      <div className="absolute inset-0 bg-zen-accent/5 blur-[100px] rounded-full"></div>
                      <div className="relative glass-zen border border-zen-border rounded-[40px] p-10 shadow-2xl">
                           <div className="flex flex-col gap-10">
                                <div className="space-y-4">
                                     <div className="w-full h-3 bg-zen-accent/10 rounded-full"></div>
                                     <div className="w-5/6 h-3 bg-zen-accent/5 rounded-full"></div>
                                </div>
                                <div className="p-10 rounded-[32px] bg-zen-bg/40 border border-zen-border/50 text-center">
                                     <div className="text-zen-accent text-3xl font-serif italic mb-2">E = mc²</div>
                                     <div className="text-[10px] font-black uppercase tracking-[0.4em] opacity-30">KaTeX Protocol Alpha</div>
                                </div>
                                <div className="space-y-4">
                                     <div className="w-full h-3 bg-zen-accent/10 rounded-full"></div>
                                     <div className="w-2/3 h-3 bg-zen-accent/5 rounded-full"></div>
                                </div>
                           </div>
                      </div>
                 </div>
            </div>
        </section>

        {/* Bottom CTA */}
        <section className='py-60 text-center relative overflow-hidden'>
             <div className='glow-ambient w-[60vw] h-[60vw] top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 opacity-30'></div>
             <div className='relative z-10 max-w-4xl mx-auto px-8'>
                <h3 className='text-6xl md:text-8xl font-bold tracking-tighter mb-12'>Ready to find your <span className='text-zen-accent'>Focus?</span></h3>
                <button 
                    onClick={onGetStarted}
                    className='group relative px-20 py-8 bg-zen-text text-zen-bg rounded-3xl font-bold text-2xl hover:scale-[1.02] active:scale-95 transition-all duration-700 shadow-square flex items-center gap-6 mx-auto overflow-hidden'
                >
                    <div className='absolute inset-0 bg-zen-accent translate-y-full group-hover:translate-y-0 transition-transform duration-700'></div>
                    <span className='relative z-10 group-hover:text-zen-bg transition-colors duration-700'>Start Writing Now</span>
                    <Icons.Edit size={28} className='relative z-10 group-hover:text-zen-bg transition-colors duration-700' />
                </button>
                <div className='mt-20 flex justify-center gap-12 text-[10px] uppercase font-bold tracking-[.8em] opacity-20'>
                    <span>Free Forever</span>
                    <span>No Login Required</span>
                    <span>Open Source</span>
                </div>
             </div>
        </section>

        {/* Footer */}
        <footer className='py-20 border-t border-zen-border'>
            <div className='max-w-[1600px] mx-auto px-8 md:px-20 flex flex-col md:flex-row justify-between items-center gap-10'>
                <div className='flex items-center gap-3'>
                    <div className='w-8 h-8 bg-zen-accent rounded-lg flex items-center justify-center'>
                        <Icons.Sparkle size={16} className="text-white" />
                    </div>
                    <span className='text-xl font-bold tracking-tighter'>markiyo</span>
                </div>
                
                <div className='text-[10px] font-bold uppercase tracking-[.4em] opacity-40'>
                    Designed for the Soft Flow of Thoughts. © 2026
                </div>

                <div className='flex gap-8 opacity-40 hover:opacity-100 transition-opacity'>
                    <a href="https://github.com/penandcode/markiyo" target="_blank" rel="noopener noreferrer" className="hover:text-zen-accent transition-colors">
                        <Icons.Github size={20} />
                    </a>
                    <Icons.Monitor size={20} />
                </div>
            </div>
        </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
    <div className='group p-10 bg-zen-surface border border-zen-border rounded-[32px] hover:bg-zen-accent hover:border-zen-accent transition-all duration-700 cursor-default'>
        <div className='mb-8 text-zen-accent group-hover:text-white transition-colors duration-700'>
            {icon}
        </div>
        <h4 className='text-2xl font-bold tracking-tight mb-4 group-hover:text-white transition-colors duration-700'>
            {title}
        </h4>
        <p className='text-zen-text/50 leading-relaxed group-hover:text-white/60 transition-colors duration-700'>
            {desc}
        </p>
    </div>
);
