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
      <main className="min-h-screen bg-[#0c0e13] text-[#f3ede2] flex items-center justify-center p-5 sm:p-8">
        <div className="max-w-xl w-full surface-dossier rounded-2xl p-8 sm:p-11 shadow-2xl animate-scene">
          <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.24em] text-amber-400 mb-5">
            <Shield className="w-4 h-4" />
            <span>The Pinnacle · Interactive Political Drama</span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-[#f3ede2] mb-4">
            Republic of Valen
          </h1>

          <p className="font-editorial text-lg leading-relaxed text-[#cfc8ba] mb-9">
            Step into <span className="text-amber-300">Echelon</span>, take command of{' '}
            <span className="text-amber-300">The Pinnacle</span>, appoint your eight Cabinet
            Ministers, and navigate four years of technology battles, oligarch leverage,
            regional conflict, global summits, and fragile loyalties inside your closest circle.
          </p>

          <button
            type="button"
            onClick={startNewGame}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold text-sm transition-colors cursor-pointer"
          >
            <span>Enter The Pinnacle</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="mt-8 pt-5 border-t border-white/8 flex flex-wrap gap-x-5 gap-y-1 font-mono-tech text-[10px] uppercase tracking-wider text-stone-500">
            <span>4 Chapters · 12 Turns</span>
            <span>8 Ministries</span>
            <span>Offline PWA Autosave</span>
          </div>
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
    <div className="min-h-screen bg-[#0c0e13] text-[#f3ede2] flex flex-col">
      <TopHud />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 pt-6 pb-24 md:pb-12">
        {activeTab === 'story' && (cabinetMode ? <CabinetFormation /> : <DialogueStage />)}
        {activeTab === 'map' && <StrategicMap />}
        {activeTab === 'pulse' && <PulseFeed />}
        {activeTab === 'comms' && <EncryptedChat />}
        {activeTab === 'ledger' && <PowerLedger />}
      </main>

      {/* Mobile PWA Bottom Tab Bar */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-white/10 bg-[#0c0e13]/95 backdrop-blur-md px-2 py-1.5">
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
                  active ? 'text-amber-300 bg-amber-500/10' : 'text-stone-400'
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
