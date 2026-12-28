import { RotateCcw, Shield } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { STORY_NODES } from '../data/storyNodes';

export function TopHud() {
  const { metrics, currentNodeId, cabinetMode, ending, resetGame } = useGameStore();
  const node = STORY_NODES[currentNodeId];

  const chapterText = ending
    ? 'Term Complete · Epilogue'
    : cabinetMode
      ? 'Chapter I · Forming the Cabinet'
      : node?.chapterLabel ?? 'The Pinnacle';

  const statItems = [
    { label: 'Services', value: metrics.reality, color: metrics.reality < 40 ? 'text-rose-400' : 'text-emerald-400' },
    { label: 'Narrative', value: metrics.narrative, color: 'text-amber-300' },
    { label: 'Economy', value: metrics.economy, color: metrics.economy < 40 ? 'text-rose-400' : 'text-slate-100' },
    { label: 'Democracy', value: metrics.democracy, color: metrics.democracy < 40 ? 'text-rose-400' : 'text-sky-300' },
    { label: 'Tech', value: metrics.techSovereignty, color: 'text-slate-100' },
    { label: 'Parliament', value: `${metrics.parliamentSupport}%`, color: metrics.parliamentSupport < 50 ? 'text-amber-400' : 'text-emerald-400' },
    { label: 'Treasury', value: `${metrics.treasury}`, color: metrics.treasury <= 1 ? 'text-rose-400' : 'text-amber-300' },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0b0f17]/95 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 py-2.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0">
            <Shield className="w-4 h-4 text-amber-400" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-editorial text-base font-semibold tracking-tight text-slate-100 truncate">
                Republic of Valen
              </span>
              <span className="hidden sm:inline font-mono-tech text-[11px] text-amber-400/90 uppercase tracking-wider">
                The Pinnacle
              </span>
            </div>
            <div className="font-mono-tech text-[11px] text-slate-400 truncate">{chapterText}</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Start a new presidential term? Your current autosave will be cleared.')) {
                resetGame();
              }
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs text-slate-300 hover:text-slate-100 border border-white/10 hover:border-amber-500/40 bg-slate-900/70 transition-colors cursor-pointer"
            title="New Term"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">New Term</span>
          </button>
        </div>
      </div>

      <div className="border-t border-white/5 bg-[#0e131e]/90 overflow-x-auto">
        <div className="max-w-6xl mx-auto px-4 py-1.5 flex items-center justify-between gap-4 min-w-max">
          {statItems.map((item) => (
            <div key={item.label} className="flex items-baseline gap-1.5">
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-slate-400">
                {item.label}
              </span>
              <span className={`font-mono-tech text-xs font-semibold ${item.color}`}>
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
