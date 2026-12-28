import { CheckCircle2, Building2, ArrowRight } from 'lucide-react';
import { CABINET_CANDIDATES, MINISTRY_ORDER } from '../data/cabinet';
import { useGameStore } from '../store/gameStore';

export function CabinetFormation() {
  const { cabinet, appointMinister, confirmCabinet } = useGameStore();
  const appointedCount = Object.keys(cabinet).length;
  const allAppointed = appointedCount === MINISTRY_ORDER.length;

  return (
    <section className="max-w-4xl mx-auto animate-scene">
      <div className="surface-dossier rounded-2xl overflow-hidden shadow-2xl">
        <div className="px-6 sm:px-8 pt-6 pb-5 border-b border-white/10 bg-[#0d121d]/80">
          <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-amber-400 mb-2">
            <Building2 className="w-3.5 h-3.5" />
            <span>Turn 1 · Oval Strategy Room · The Pinnacle</span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-slate-50">
            The Eight Chairs — Form Your Cabinet
          </h1>
          <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
            Clara Mbeki has placed all eight ministerial dossiers on your desk. Appoint one Minister
            for each portfolio—balancing technocratic competence, parliamentary support, and oligarch
            ties. ({appointedCount}/{MINISTRY_ORDER.length} appointed)
          </p>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {MINISTRY_ORDER.map((ministry) => {
            const candidates = CABINET_CANDIDATES[ministry.id];
            const selected = cabinet[ministry.id];

            return (
              <div key={ministry.id} className="pb-5 border-b border-white/8 last:border-b-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <div>
                    <h2 className="text-base font-semibold text-slate-100">{ministry.label}</h2>
                    <p className="text-xs text-slate-400">{ministry.focus}</p>
                  </div>
                  {selected && (
                    <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {selected.name}
                    </span>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {candidates.map((cand) => {
                    const isPicked = selected?.id === cand.id;
                    return (
                      <button
                        key={cand.id}
                        type="button"
                        onClick={() => appointMinister(ministry.id, cand)}
                        className={`text-left rounded-xl p-3.5 border transition-all cursor-pointer ${
                          isPicked
                            ? 'bg-amber-500/12 border-amber-400/60'
                            : 'bg-slate-900/70 border-white/10 hover:border-amber-500/35'
                        }`}
                      >
                        <div className="font-medium text-sm text-slate-100">{cand.name}</div>
                        <div className="font-mono-tech text-[10px] uppercase tracking-wider text-amber-300/90 mt-0.5">
                          {cand.archetype}
                        </div>
                        <p className="text-xs text-slate-400 mt-2 leading-relaxed">{cand.summary}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="px-6 sm:px-8 py-5 border-t border-white/10 bg-[#0c101a]/95 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-slate-400">
            {allAppointed
              ? 'All 8 ministries filled. Ready to submit nominations to Parliament.'
              : `Select ${MINISTRY_ORDER.length - appointedCount} more minister${
                  MINISTRY_ORDER.length - appointedCount === 1 ? '' : 's'
                } to proceed.`}
          </div>
          <button
            type="button"
            disabled={!allAppointed}
            onClick={confirmCabinet}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              allAppointed
                ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 cursor-pointer'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
          >
            <span>Submit 8-Minister Cabinet to Parliament</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
