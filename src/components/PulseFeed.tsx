import { Radio, AlertCircle, CheckCircle } from 'lucide-react';
import { useGameStore } from '../store/gameStore';

export function PulseFeed() {
  const { pulsePosts, metrics } = useGameStore();
  const gap = metrics.narrative - metrics.reality;

  return (
    <section className="max-w-3xl mx-auto animate-scene space-y-5">
      <div className="surface-panel rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-amber-400 mb-1">
            <Radio className="w-3.5 h-3.5" />
            <span>The Pulse · Live National Feed</span>
          </div>
          <h1 className="font-editorial text-2xl font-semibold text-slate-50">
            Reality vs. Narrative Monitor
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="font-mono-tech text-[10px] uppercase text-slate-400">Material Reality</div>
            <div className="font-mono-tech text-lg font-semibold text-emerald-400">{metrics.reality}</div>
          </div>
          <div className="h-8 w-px bg-white/10" />
          <div className="text-right">
            <div className="font-mono-tech text-[10px] uppercase text-slate-400">Media Narrative</div>
            <div className="font-mono-tech text-lg font-semibold text-amber-300">{metrics.narrative}</div>
          </div>
        </div>
      </div>

      {gap >= 20 && (
        <div className="rounded-xl border border-rose-500/35 bg-rose-950/25 px-4 py-3 flex items-start gap-3 text-xs text-rose-200">
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold">Credibility Divergence Warning:</span> Your Media Narrative
            exceeds Material Reality by {gap} points. If public services keep slipping, a backlash on
            Pulse will hit hard before Election Day.
          </div>
        </div>
      )}

      <div className="space-y-3">
        {pulsePosts.map((post) => (
          <article
            key={post.id}
            className={`surface-dossier rounded-2xl p-5 ${
              post.sentiment === 'breaking' ? 'border-amber-500/35' : ''
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-sm font-semibold text-slate-100 truncate">{post.author}</span>
                {post.verified && <CheckCircle className="w-3.5 h-3.5 text-sky-400 shrink-0" />}
                <span className="font-mono-tech text-xs text-slate-400 truncate">{post.handle}</span>
              </div>
              <span className="font-mono-tech text-[11px] text-slate-500 shrink-0">
                {post.timestamp}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-200">{post.content}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
