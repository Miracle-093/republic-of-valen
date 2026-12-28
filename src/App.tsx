import { Shield, Compass, Radio, Building2 } from 'lucide-react';

export function App() {
  return (
    <main className="min-h-screen bg-[#0b0f17] text-slate-100 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full border border-amber-500/25 bg-[#111827]/90 rounded-2xl p-8 shadow-2xl">
        <div className="flex items-center gap-3 text-amber-400 text-xs uppercase tracking-[0.22em] mb-4">
          <Shield className="w-4 h-4" />
          <span>The Pinnacle · Executive OS</span>
        </div>

        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-slate-50 mb-3">
          Republic of Valen
        </h1>
        <p className="text-slate-300 leading-relaxed mb-8">
          A modern narrative political RPG. Step into <span className="text-amber-300">Echelon</span>,
          enter <span className="text-amber-300">The Pinnacle</span>, appoint your eight Cabinet
          Ministers, and navigate technology, regional conflict, democracy, and global summits across
          a four-year presidential term.
        </p>

        <div className="grid sm:grid-cols-3 gap-3 mb-8 text-sm">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <Compass className="w-4 h-4 text-amber-400 mb-2" />
            <div className="font-medium text-slate-100">Story Mode</div>
            <div className="text-xs text-slate-400 mt-1">
              Prologue &amp; 4-Act Suzerain-style dialogue campaign.
            </div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <Building2 className="w-4 h-4 text-amber-400 mb-2" />
            <div className="font-medium text-slate-100">8 Ministries</div>
            <div className="text-xs text-slate-400 mt-1">
              Interior, Foreign Affairs, Finance, Minerals &amp; Energy, ICT, War, Education, Public Service.
            </div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <Radio className="w-4 h-4 text-amber-400 mb-2" />
            <div className="font-medium text-slate-100">PWA Ready</div>
            <div className="text-xs text-slate-400 mt-1">
              Configured for offline play and Vercel deployment.
            </div>
          </div>
        </div>

        <div className="text-xs text-slate-400 border-t border-slate-800 pt-4 flex flex-wrap justify-between gap-2">
          <span>Story Bible &amp; Act I Script active in <code className="text-amber-300">docs/</code></span>
          <span>v0.1.0 · Foundation</span>
        </div>
      </div>
    </main>
  );
}

export default App;
