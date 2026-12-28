import { useEffect } from 'react';
import { BookOpen, Map, Radio, MessageSquareLock, Landmark, Shield, ArrowRight } from 'lucide-react';
import { useGameStore } from './store/gameStore';
import { TopHud } from './components/TopHud';
import { DialogueStage } from './components/DialogueStage';
import { CabinetFormation } from './components/CabinetFormation';
import { StrategicMap } from './components/StrategicMap';
import { PulseFeed } from './components/PulseFeed';
import { EncryptedChat } from './components/EncryptedChat';
import { PowerLedger } from './components/PowerLedger';
import type { ActiveTab } from './types/game';

export function App() {
  const {
    started,
    startNewGame,
    activeTab,
    setActiveTab,
    currentNodeId,
    cabinetMode,
    ending,
    unreadPulse,
    unreadComms,
  } = useGameStore();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentNodeId, cabinetMode, activeTab, ending, started]);

  if (!started) {
    return (
      <main className="min-h-screen bg-[#0a0d13] text-slate-100 flex items-center justify-center p-5 sm:p-8">
        <div className="max-w-2xl w-full surface-dossier rounded-2xl p-8 sm:p-11 shadow-2xl animate-scene">
          <div className="flex items-center gap-2.5 font-mono-tech text-xs uppercase tracking-[0.22em] text-amber-400 mb-5">
            <Shield className="w-4 h-4" />
            <span>The Pinnacle · Executive Story Mode</span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-slate-50 mb-4">
            Republic of Valen
          </h1>

          <p className="font-editorial text-lg leading-relaxed text-slate-300 mb-8">
            Step into <span className="text-amber-300">Echelon</span>, take command of{' '}
            <span className="text-amber-300">The Pinnacle</span>, appoint your eight Cabinet
            Ministers, and survive four turbulent years of technology battles, oligarch leverage,
            regional conflict, global summits, and fragile loyalties inside your closest circle.
          </p>

          <div className="grid sm:grid-cols-3 gap-3 mb-9 text-xs text-slate-300">
            <div className="rounded-xl bg-slate-900/70 border border-white/8 p-4">
              <div className="font-mono-tech text-[10px] uppercase tracking-wider text-amber-400 mb-1">
                4 Chapters · 12 Turns
              </div>
              <p className="leading-relaxed text-slate-400">
                Branching Suzerain-style dialogue where every decree carries short and long-term consequences.
              </p>
            </div>
            <div className="rounded-xl bg-slate-900/70 border border-white/8 p-4">
              <div className="font-mono-tech text-[10px] uppercase tracking-wider text-amber-400 mb-1">
                8 Ministries &amp; Oligarchs
              </div>
              <p className="leading-relaxed text-slate-400">
                Appoint your Cabinet, hold incompetent officials accountable, and navigate corporate titans.
              </p>
            </div>
            <div className="rounded-xl bg-slate-900/70 border border-white/8 p-4">
              <div className="font-mono-tech text-[10px] uppercase tracking-wider text-amber-400 mb-1">
                Offline PWA Autosave
              </div>
              <p className="leading-relaxed text-slate-400">
                Your presidency saves automatically on mobile and desktop—installable right from your browser.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={startNewGame}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition-colors cursor-pointer"
          >
            <span>Enter The Pinnacle</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </main>
    );
  }

  const navItems: { id: ActiveTab; label: string; icon: typeof BookOpen; badge?: number }[] = [
    { id: 'story', label: 'Story', icon: BookOpen },
    { id: 'map', label: 'Map', icon: Map },
    { id: 'pulse', label: 'Pulse', icon: Radio, badge: unreadPulse },
    { id: 'comms', label: 'Comms', icon: MessageSquareLock, badge: unreadComms },
    { id: 'ledger', label: 'Ledger', icon: Landmark },
  ];

  return (
    <div className="min-h-screen bg-[#0a0d13] text-slate-100 flex flex-col">
      <TopHud />

      <div className="flex-1 max-w-6xl w-full mx-auto px-4 pt-5 pb-24 md:pb-10 md:flex md:gap-6">
        {/* Desktop Navigation Rail */}
        <aside className="hidden md:flex md:flex-col md:sticky md:top-28 md:self-start w-48 shrink-0 gap-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-amber-500/14 text-amber-300 border border-amber-500/35'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/70 border border-transparent'
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <Icon className="w-4 h-4" />
                  {item.label}
                </span>
                {item.badge && item.badge > 0 ? (
                  <span className="font-mono-tech text-[10px] px-1.5 py-0.5 rounded-full bg-amber-500 text-slate-950 font-bold">
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </aside>

        {/* Main Content Viewport */}
        <main className="flex-1 min-w-0">
          {activeTab === 'story' && (cabinetMode ? <CabinetFormation /> : <DialogueStage />)}
          {activeTab === 'map' && <StrategicMap />}
          {activeTab === 'pulse' && <PulseFeed />}
          {activeTab === 'comms' && <EncryptedChat />}
          {activeTab === 'ledger' && <PowerLedger />}
        </main>
      </div>

      {/* Mobile PWA Bottom Tab Bar */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-white/10 bg-[#0b0f17]/95 backdrop-blur-md px-2 py-1.5">
        <div className="grid grid-cols-5 gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`relative flex flex-col items-center justify-center py-1.5 rounded-lg text-[10px] font-medium cursor-pointer ${
                  active ? 'text-amber-300 bg-amber-500/10' : 'text-slate-400'
                }`}
              >
                <Icon className="w-4 h-4 mb-0.5" />
                <span>{item.label}</span>
                {item.badge && item.badge > 0 ? (
                  <span className="absolute top-1 right-3 w-2 h-2 rounded-full bg-amber-400" />
                ) : null}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default App;
