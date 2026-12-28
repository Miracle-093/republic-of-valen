import { MapPin, Calendar, ChevronRight, Lock, Award, RotateCcw } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { STORY_NODES } from '../data/storyNodes';
import type { DialogueChoice, DialogueLine } from '../types/game';

const SPEAKER_BADGE: Record<DialogueLine['speakerId'], { bg: string; label: string }> = {
  narrator: { bg: 'bg-slate-800 text-slate-300 border-white/10', label: 'N' },
  arthur: { bg: 'bg-slate-800 text-amber-300 border-amber-500/30', label: 'AK' },
  clara: { bg: 'bg-slate-800 text-sky-300 border-sky-400/30', label: 'CM' },
  nadia: { bg: 'bg-slate-800 text-rose-300 border-rose-400/30', label: 'NL' },
  miriam: { bg: 'bg-slate-800 text-emerald-300 border-emerald-400/30', label: 'M' },
  mateo: { bg: 'bg-slate-800 text-slate-200 border-white/20', label: 'MS' },
  minister: { bg: 'bg-slate-800 text-amber-200 border-amber-500/25', label: 'CAB' },
  oligarch: { bg: 'bg-slate-800 text-amber-400 border-amber-500/40', label: 'OLG' },
  foreign: { bg: 'bg-slate-800 text-sky-200 border-sky-400/30', label: 'DIP' },
  parliament: { bg: 'bg-slate-800 text-slate-200 border-white/20', label: 'PAR' },
  judiciary: { bg: 'bg-slate-800 text-emerald-200 border-emerald-400/30', label: 'CRT' },
  opposition: { bg: 'bg-slate-800 text-rose-400 border-rose-500/40', label: 'OPP' },
};

export function DialogueStage() {
  const { currentNodeId, flags, makeChoice, ending, startNewGame, regions } = useGameStore();

  if (ending) {
    const avgVoters = Math.round(
      Object.values(regions).reduce((acc, r) => acc + r.voterSupport, 0) / 5,
    );
    return (
      <section className="max-w-3xl mx-auto animate-scene">
        <div className="surface-dossier rounded-2xl p-6 sm:p-10 shadow-2xl">
          <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-amber-400 mb-3">
            <Award className="w-4 h-4" />
            <span>{ending.subtitle}</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-slate-50 mb-3">
            {ending.title}
          </h1>
          <div className="font-mono-tech text-xs text-slate-300 border-y border-white/10 py-3 mb-6">
            {ending.verdict} · Final 5-Region Average: {avgVoters}%
          </div>

          <div className="space-y-4 font-editorial text-lg leading-relaxed text-slate-200 mb-8">
            {ending.epilogueParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-8">
            {Object.values(regions).map((r) => (
              <div key={r.id} className="rounded-xl bg-slate-900/70 border border-white/10 p-3">
                <div className="text-[11px] text-slate-400 truncate">{r.name}</div>
                <div className="font-mono-tech text-base font-semibold text-amber-300 mt-0.5">
                  {r.voterSupport}%
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={startNewGame}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500/90 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Begin a New Presidential Term</span>
          </button>
        </div>
      </section>
    );
  }

  const node = STORY_NODES[currentNodeId];
  if (!node) return null;

  const visibleLines = node.lines.filter((line) => {
    if (line.requiredFlags && !line.requiredFlags.every((f) => flags[f])) return false;
    if (line.forbiddenFlags && line.forbiddenFlags.some((f) => flags[f])) return false;
    return true;
  });

  const isChoiceUnlocked = (choice: DialogueChoice) => {
    if (choice.requiredFlags && !choice.requiredFlags.some((f) => flags[f])) return false;
    if (choice.forbiddenFlags && choice.forbiddenFlags.some((f) => flags[f])) return false;
    return true;
  };

  return (
    <article key={node.id} className="max-w-3xl mx-auto animate-scene">
      <div className="surface-dossier rounded-2xl overflow-hidden shadow-2xl">
        {/* Scene Header */}
        <div className="px-6 sm:px-8 pt-6 pb-5 border-b border-white/10 bg-[#0d121d]/80">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-slate-400 mb-2">
            <span className="inline-flex items-center gap-1.5 text-amber-400/90">
              <Calendar className="w-3.5 h-3.5" />
              {node.dateLabel}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              {node.location}
            </span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-slate-50">
            {node.title}
          </h1>
        </div>

        {/* Suzerain-style Dialogue Stream */}
        <div className="px-6 sm:px-8 py-6 space-y-5">
          {visibleLines.map((line, index) => {
            if (line.speakerId === 'narrator') {
              return (
                <p
                  key={index}
                  className="font-editorial text-[17px] leading-[1.75] text-slate-300 border-l-2 border-amber-500/30 pl-4"
                >
                  {line.text}
                </p>
              );
            }

            const badge = SPEAKER_BADGE[line.speakerId];
            return (
              <div key={index} className="flex items-start gap-3.5">
                <div
                  className={`w-10 h-10 rounded-full border flex items-center justify-center font-mono-tech text-xs font-semibold shrink-0 mt-0.5 ${badge.bg}`}
                >
                  {badge.label}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-2 mb-1">
                    <span className="text-sm font-semibold text-slate-100">{line.speakerName}</span>
                    {line.speakerRole && (
                      <span className="font-mono-tech text-[11px] text-slate-400">
                        {line.speakerRole}
                      </span>
                    )}
                  </div>
                  {line.stageDirection && (
                    <p className="font-editorial italic text-sm text-slate-400 mb-1.5">
                      ({line.stageDirection})
                    </p>
                  )}
                  <p className="font-editorial text-[17px] leading-[1.7] text-slate-100">
                    {line.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Executive Choices */}
        <div className="px-6 sm:px-8 py-6 border-t border-white/10 bg-[#0c101a]/90">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-amber-400/90 mb-3.5">
            Presidential Decision
          </div>
          <div className="space-y-2.5">
            {node.choices.map((choice) => {
              const unlocked = isChoiceUnlocked(choice);
              return (
                <button
                  key={choice.id}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => makeChoice(choice)}
                  className={`choice-card w-full text-left rounded-xl px-4 py-3.5 flex items-start justify-between gap-3 ${
                    unlocked ? 'cursor-pointer' : 'opacity-45 cursor-not-allowed'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[15px] font-medium text-slate-100 leading-snug">
                        {choice.label}
                      </span>
                      {choice.tag && (
                        <span
                          className={`font-mono-tech text-[10px] px-2 py-0.5 rounded border ${
                            choice.tone === 'dark'
                              ? 'border-rose-500/35 text-rose-300 bg-rose-950/30'
                              : choice.tone === 'personal'
                                ? 'border-emerald-500/35 text-emerald-300 bg-emerald-950/30'
                                : 'border-amber-500/30 text-amber-300 bg-amber-950/25'
                          }`}
                        >
                          {choice.tag}
                        </span>
                      )}
                    </div>
                    {choice.sublabel && (
                      <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                        {choice.sublabel}
                      </p>
                    )}
                  </div>
                  <div className="pt-0.5 text-slate-400 shrink-0">
                    {unlocked ? <ChevronRight className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </article>
  );
}
