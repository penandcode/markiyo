import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#020617] text-slate-400 flex flex-col items-center justify-center p-8 selection:bg-indigo-500/30 selection:text-white">
      <div className="max-w-md w-full text-center space-y-12 animate-in fade-in duration-1000 slide-in-from-bottom-8">
        
        {/* Architectural Focal Sigil */}
        <div className="relative inline-block">
          <div className="absolute -inset-8 bg-indigo-500/10 blur-[100px] rounded-full animate-pulse" />
          <h1 className="relative text-8xl md:text-9xl font-black tracking-tighter text-white/5 drop-shadow-[0_0_15px_rgba(99,102,241,0.2)]">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[10px] md:text-xs font-black uppercase tracking-[1em] text-indigo-400/80 pl-[1em]">
              Not Found
            </span>
          </div>
        </div>

        {/* Sanctuary Status Hub */}
        <div className="space-y-4">
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Sanctuary Habitat Shift Error
          </h2>
          <p className="text-sm md:text-base text-slate-500 leading-relaxed max-w-[300px] mx-auto">
            The documentation node you are attempting to access does not exist in this industrial drafting habitat.
          </p>
        </div>

        {/* Ingress Restoration Protocols */}
        <div className="pt-8">
          <Link 
            href="/"
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/10 rounded-2xl text-xs font-black uppercase tracking-[0.3em] overflow-hidden transition-all hover:bg-white/10 hover:border-indigo-500/30 active:scale-95 translate-y-0 hover:-translate-y-1 shadow-2xl"
          >
            <div className="absolute inset-x-0 bottom-0 h-[2px] bg-indigo-500 transition-transform scale-x-0 group-hover:scale-x-100 origin-left" />
            <span className="relative z-10 text-slate-300 group-hover:text-white">Return to Sanctuary Index</span>
            <svg 
              className="relative z-10 w-4 h-4 text-indigo-400 transition-transform group-hover:translate-x-1" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor" 
              strokeWidth="2.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
            </svg>
          </Link>
        </div>

        {/* Site Signature */}
        <div className="pt-24 opacity-10">
          <span className="text-[10px] font-black uppercase tracking-[0.6em]">Markiyo · Scientific Drafting Hub</span>
        </div>
      </div>
    </main>
  );
}
