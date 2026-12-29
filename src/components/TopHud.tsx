import { BookOpen, Map, Radio, MessageSquareLock, Landmark, RotateCcw, Shield } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { STORY_NODES } from '../data/storyNodes';
import type { ActiveTab } from '../types/game';

export function TopHud() {
  const {
    metrics,
    currentNodeId,
    cabinetMode,
    ending,
    resetGame,
    activeTab,
    setActiveTab,
    unreadPulse,
    unreadComms,
  } = useGameStore();
  const node = STORY_NODES[currentNodeId];

  const chapterText = ending
    ? 'Term Complete · Epilogue'
    : cabinetMode
      ? 'Chapter I · Forming the Cabinet'
      : node?.chapterLabel ?? 'The Pinnacle';

  const navItems: { id: ActiveTab; label: string; icon: typeof BookOpen; badge?: number }[] = [
    { id: 'story', label: 'Story', icon: BookOpen },
    { id: 'map', label: 'Map', icon: Map },
    { id: 'pulse', label: 'Pulse', icon: Radio, badge: unreadPulse },
    { id: 'comms', label: 'Comms', icon: MessageSquareLock, badge: unreadComms },
    { id: 'ledger', label: 'Ledger', icon: Landmark },
  ];

  const statItems = [
    { label: 'Services', value: metrics.reality, color: metrics.reality < 40 ? 'text-rose-400' : 'text-emerald-400' },
    { label: 'Narrative', value: metrics.narrative, color: 'text-amber-300' },
    { label: 'Economy', value: metrics.economy, color: metrics.economy < 40 ? 'text-rose-400' : 'text-[#f3ede2]' },
    { label: 'Democracy', value: metrics.democracy, color: metrics.democracy < 40 ? 'text-rose-400' : 'text-sky-300' },
    { label: 'Tech', value: metrics.techSovereignty, color: 'text-[#f3ede2]' },
    { label: 'Parliament', value: `${metrics.parliamentSupport}%`, color: metrics.parliamentSupport < 50 ? 'text-amber-400' : 'text-emerald-400' },
    { label: 'Treasury', value: `${metrics.treasury}`, color: metrics.treasury <= 1 ? 'text-rose-400' : 'text-amber-300' },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0c0e13]/95 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-4 py-2.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0">
            <Shield className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="min-w-0">
            <div className="font-editorial text-sm sm:text-base font-semibold tracking-tight text-[#f3ede2] truncate">
              Republic of Valen
            </div>
            <div className="font-mono-tech text-[10px] text-stone-400 truncate">{chapterText}</div>
          </div>
        </div>

        {/* Clean Desktop Top Tabs */}
        <nav className="hidden md:flex items-center gap-1 bg-[#13161f] border border-white/8 rounded-xl p-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-amber-500/16 text-amber-300'
                    : 'text-stone-400 hover:text-[#f3ede2]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
                {item.badge && item.badge > 0 ? (
                  <span className="font-mono-tech text-[9px] px-1.5 py-0.2 rounded-full bg-amber-500 text-stone-950 font-bold">
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => {
            if (window.confirm('Start a new presidential term? Your current autosave will be cleared.')) {
              resetGame();
            }
          }}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs text-stone-400 hover:text-[#f3ede2] border border-white/10 hover:border-amber-500/35 bg-[#13161f] transition-colors cursor-pointer shrink-0"
          title="New Term"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>

      {/* Slim National Telemetry Strip */}
      <div className="border-t border-white/5 bg-[#0f1219]/90 overflow-x-auto">
        <div className="max-w-5xl mx-auto px-4 py-1.5 flex items-center justify-between gap-4 min-w-max">
          {statItems.map((item) => (
            <div key={item.label} className="flex items-baseline gap-1.5">
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-stone-500">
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
