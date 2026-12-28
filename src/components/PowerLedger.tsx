import { Building2, Briefcase, Users, ScrollText } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { MINISTRY_ORDER } from '../data/cabinet';

export function PowerLedger() {
  const { cabinet, oligarchs, relationships, decisionLog } = useGameStore();

  return (
    <section className="max-w-5xl mx-auto animate-scene space-y-6">
      <div>
        <h1 className="font-editorial text-2xl font-semibold text-slate-50">
          Cabinet, Oligarchs & Presidential Ledger
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Live power balance across your eight Ministries, Valen’s corporate titans, your Inner Circle, and every major decree.
        </p>
      </div>

      {/* Oligarchs */}
      <div className="surface-panel rounded-2xl p-5">
        <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-amber-400 mb-4">
          <Briefcase className="w-3.5 h-3.5" />
          <span>Oligarchs & Corporate Leverage</span>
        </div>
        <div className="grid md:grid-cols-3 gap-3.5">
          {Object.values(oligarchs).map((o) => (
            <div key={o.id} className="rounded-xl bg-[#0c111b] border border-white/8 p-4">
              <div className="font-semibold text-sm text-slate-100">{o.name}</div>
              <div className="text-xs text-amber-300/90 mt-0.5">{o.company}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">{o.sector}</div>

              <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-white/8">
                <div>
                  <div className="font-mono-tech text-[10px] uppercase text-slate-400">Influence</div>
                  <div className="font-mono-tech text-sm font-semibold text-slate-100">{o.influence}/100</div>
                </div>
                <div>
                  <div className="font-mono-tech text-[10px] uppercase text-slate-400">Gov. Relation</div>
                  <div
                    className={`font-mono-tech text-sm font-semibold ${
                      o.relationship >= 15
                        ? 'text-emerald-400'
                        : o.relationship <= -15
                          ? 'text-rose-400'
                          : 'text-amber-300'
                    }`}
                  >
                    {o.relationship > 0 ? `+${o.relationship}` : o.relationship}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 8 Cabinet Ministers */}
      <div className="surface-panel rounded-2xl p-5">
        <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-amber-400 mb-4">
          <Building2 className="w-3.5 h-3.5" />
          <span>The Eight Ministries</span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {MINISTRY_ORDER.map((m) => {
            const minister = cabinet[m.id];
            return (
              <div key={m.id} className="rounded-xl bg-[#0c111b] border border-white/8 p-3.5">
                <div className="font-mono-tech text-[10px] uppercase tracking-wider text-slate-400">
                  {m.label.replace('Ministry of ', '')}
                </div>
                <div className="text-sm font-semibold text-slate-100 mt-1">
                  {minister ? minister.name : 'Vacant (Turn 1)'}
                </div>
                <div className="text-[11px] text-amber-300/80 mt-0.5">
                  {minister ? minister.archetype : 'Awaiting appointment'}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Inner Circle & First Family */}
      <div className="surface-panel rounded-2xl p-5">
        <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-amber-400 mb-4">
          <Users className="w-3.5 h-3.5" />
          <span>Inner Circle & First Family</span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {Object.values(relationships).map((r) => (
            <div key={r.id} className="rounded-xl bg-[#0c111b] border border-white/8 p-3.5">
              <div className="text-sm font-semibold text-slate-100">{r.name}</div>
              <div className="text-[11px] text-slate-400 mb-2.5">{r.role}</div>
              <div className="space-y-1 font-mono-tech text-[11px]">
                <div className="flex justify-between">
                  <span className="text-slate-400">Loyalty</span>
                  <span className="text-slate-200">{r.loyalty}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Trust</span>
                  <span className="text-emerald-300">{r.trust}</span>
                </div>
                {(r.id === 'clara' || r.id === 'nadia' || r.id === 'miriam') && (
                  <div className="flex justify-between">
                    <span className="text-slate-400">Closeness</span>
                    <span className="text-amber-300">{r.closeness}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Decision Ledger */}
      <div className="surface-panel rounded-2xl p-5">
        <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-amber-400 mb-4">
          <ScrollText className="w-3.5 h-3.5" />
          <span>Presidential Decision Log ({decisionLog.length})</span>
        </div>
        {decisionLog.length === 0 ? (
          <p className="text-xs text-slate-400">No executive decisions recorded yet.</p>
        ) : (
          <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
            {decisionLog.map((d) => (
              <div key={d.id} className="rounded-xl bg-[#0c111b] border border-white/8 px-4 py-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-100">{d.sceneTitle}</span>
                  <span className="font-mono-tech text-[10px] text-amber-400/90">
                    Ch. {d.chapter} · Turn {d.turn}
                  </span>
                </div>
                <div className="text-xs text-slate-300 mt-1">{d.summary}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
