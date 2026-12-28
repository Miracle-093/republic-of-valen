import { Lock, ShieldAlert } from 'lucide-react';
import { useGameStore } from '../store/gameStore';

export function EncryptedChat() {
  const { encryptedMessages, relationships } = useGameStore();

  return (
    <section className="max-w-3xl mx-auto animate-scene space-y-5">
      <div className="surface-panel rounded-2xl p-5">
        <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-amber-400 mb-1">
          <Lock className="w-3.5 h-3.5" />
          <span>Pinnacle End-to-End Encrypted Channel</span>
        </div>
        <h1 className="font-editorial text-2xl font-semibold text-slate-50">
          Inner Circle Comms
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Direct messages from Arthur Kestrel, Clara Mbeki, Nadia Lind, First Lady Miriam, and Echelon driver Mateo Silva.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mt-4">
          {Object.values(relationships).map((rel) => (
            <div key={rel.id} className="rounded-xl bg-slate-900/80 border border-white/8 p-2.5">
              <div className="text-xs font-medium text-slate-100 truncate mb-1.5">{rel.name}</div>
              <div className="space-y-0.5 font-mono-tech text-[10px]">
                <div className="flex justify-between text-slate-400">
                  <span>Loyalty</span>
                  <span className="text-slate-200">{rel.loyalty}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Trust</span>
                  <span className="text-emerald-300">{rel.trust}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {encryptedMessages.map((msg) => (
          <div
            key={msg.id}
            className={`surface-dossier rounded-2xl p-4 sm:p-5 ${
              msg.isPrivateThread ? 'border-rose-500/30' : ''
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-slate-100">{msg.senderName}</span>
                <span className="font-mono-tech text-[11px] text-slate-400">{msg.senderRole}</span>
              </div>
              <span className="font-mono-tech text-[11px] text-slate-500">{msg.timestamp}</span>
            </div>
            {msg.isPrivateThread && (
              <div className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-rose-300 mb-2">
                <ShieldAlert className="w-3 h-3" />
                <span>Private Direct Thread · High Sensitivity</span>
              </div>
            )}
            <p className="text-sm leading-relaxed text-slate-200">{msg.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
