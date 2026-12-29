import { useEffect, useRef, useState } from 'react';
import { MapPin, Calendar, Lock, Award, RotateCcw, FastForward, ChevronDown } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { STORY_NODES } from '../data/storyNodes';
import type { DialogueChoice, DialogueLine } from '../types/game';

const SPEAKER_STYLE: Record<
  DialogueLine['speakerId'],
  { ring: string; name: string; monogram: string }
> = {
  narrator: { ring: 'border-white/15 text-stone-400', name: 'text-stone-400', monogram: '—' },
  arthur: { ring: 'border-amber-400/50 text-amber-300', name: 'text-amber-300', monogram: 'AK' },
  clara: { ring: 'border-sky-400/50 text-sky-300', name: 'text-sky-300', monogram: 'CM' },
  nadia: { ring: 'border-rose-400/50 text-rose-300', name: 'text-rose-300', monogram: 'NL' },
  miriam: { ring: 'border-emerald-400/50 text-emerald-300', name: 'text-emerald-300', monogram: 'M' },
  mateo: { ring: 'border-stone-400/50 text-stone-200', name: 'text-stone-200', monogram: 'MS' },
  minister: { ring: 'border-amber-300/45 text-amber-200', name: 'text-amber-200', monogram: 'CAB' },
  oligarch: { ring: 'border-amber-500/60 text-amber-400', name: 'text-amber-400', monogram: 'OLG' },
  foreign: { ring: 'border-sky-300/45 text-sky-200', name: 'text-sky-200', monogram: 'DIP' },
  parliament: { ring: 'border-stone-300/40 text-stone-200', name: 'text-stone-200', monogram: 'PAR' },
  judiciary: { ring: 'border-emerald-300/45 text-emerald-200', name: 'text-emerald-200', monogram: 'CRT' },
  opposition: { ring: 'border-rose-500/60 text-rose-400', name: 'text-rose-400', monogram: 'OPP' },
};

export function DialogueStage() {
  const { currentNodeId, flags, makeChoice, ending, startNewGame, regions } = useGameStore();
  const [revealedCount, setRevealedCount] = useState(1);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const node = STORY_NODES[currentNodeId];

  const visibleLines = node
    ? node.lines.filter((line) => {
        if (line.requiredFlags && !line.requiredFlags.every((f) => flags[f])) return false;
        if (line.forbiddenFlags && line.forbiddenFlags.some((f) => flags[f])) return false;
        return true;
      })
    : [];

  const totalLines = visibleLines.length;
  const allRevealed = revealedCount >= totalLines;

  // Reset to line 1 whenever we enter a new scene
  useEffect(() => {
    setRevealedCount(1);
  }, [currentNodeId]);

  // Smoothly scroll newest line or newly unfurled choices into view
  useEffect(() => {
    if (revealedCount > 1) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [revealedCount]);

  // Support Space / Enter keyboard advance just like Suzerain
  useEffect(() => {
    if (ending || allRevealed) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'BUTTON' || tag === 'INPUT' || tag === 'TEXTAREA') return;
        e.preventDefault();
        setRevealedCount((prev) => Math.min(totalLines, prev + 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [ending, allRevealed, totalLines]);

  if (ending) {
    const avgVoters = Math.round(
      Object.values(regions).reduce((acc, r) => acc + r.voterSupport, 0) / 5,
    );
    return (
      <section className="max-w-2xl mx-auto animate-scene">
        <div className="surface-dossier rounded-2xl p-7 sm:p-10 shadow-2xl">
          <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.22em] text-amber-400 mb-3">
            <Award className="w-4 h-4" />
            <span>{ending.subtitle}</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#f3ede2] mb-3">
            {ending.title}
          </h1>
          <div className="font-mono-tech text-xs text-stone-300 border-y border-white/10 py-3 mb-6">
            {ending.verdict} · 5-Region Average: {avgVoters}%
          </div>

          <div className="space-y-4 font-editorial text-lg leading-relaxed text-[#e6dfd2] mb-8">
            {ending.epilogueParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-8">
            {Object.values(regions).map((r) => (
              <div key={r.id} className="rounded-xl bg-[#0e1017] border border-white/10 p-3">
                <div className="text-[11px] text-stone-400 truncate">{r.name}</div>
                <div className="font-mono-tech text-base font-semibold text-amber-300 mt-0.5">
                  {r.voterSupport}%
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={startNewGame}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold text-sm transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Begin a New Presidential Term</span>
          </button>
        </div>
      </section>
    );
  }

  if (!node) return null;

  const isChoiceUnlocked = (choice: DialogueChoice) => {
    if (choice.requiredFlags && !choice.requiredFlags.some((f) => flags[f])) return false;
    if (choice.forbiddenFlags && choice.forbiddenFlags.some((f) => flags[f])) return false;
    return true;
  };

  const handleAdvance = () => {
    if (!allRevealed) {
      setRevealedCount((prev) => Math.min(totalLines, prev + 1));
    }
  };

  const shownLines = visibleLines.slice(0, revealedCount);
  const activeLine = shownLines[shownLines.length - 1];

  return (
    <article key={node.id} className="max-w-2xl mx-auto animate-scene">
      {/* Minimalist Atmospheric Scene Banner */}
      <div className="mb-4 px-1 flex items-end justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-amber-400/90 mb-1">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3 h-3" />
              {node.dateLabel}
            </span>
            <span className="text-stone-600">·</span>
            <span className="inline-flex items-center gap-1.5 text-stone-400">
              <MapPin className="w-3 h-3" />
              {node.location}
            </span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-medium tracking-tight text-[#f3ede2]">
            {node.title}
          </h1>
        </div>

        {!allRevealed && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setRevealedCount(totalLines);
            }}
            className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-stone-400 hover:text-amber-300 px-2.5 py-1 rounded-lg border border-white/10 hover:border-amber-400/35 bg-[#12151e] transition-colors cursor-pointer shrink-0"
            title="Reveal remaining lines"
          >
            <FastForward className="w-3 h-3" />
            <span>Skip</span>
          </button>
        )}
      </div>

      {/* Tap-to-Advance Suzerain Dialogue Stage */}
      <div
        onClick={handleAdvance}
        role={!allRevealed ? 'button' : undefined}
        tabIndex={!allRevealed ? 0 : undefined}
        aria-label={!allRevealed ? 'Tap to reveal next dialogue line' : undefined}
        className={`surface-dossier rounded-2xl shadow-2xl overflow-hidden select-none ${
          !allRevealed ? 'cursor-pointer' : ''
        }`}
      >
        {/* Active Speaker Spotlight Bar */}
        {activeLine && activeLine.speakerId !== 'narrator' && (
          <div className="px-6 py-3 border-b border-white/8 bg-[#10131c]/90 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-9 h-9 rounded-full border bg-[#171b27] flex items-center justify-center font-mono-tech text-xs font-semibold shrink-0 ${
                  SPEAKER_STYLE[activeLine.speakerId].ring
                }`}
              >
                {SPEAKER_STYLE[activeLine.speakerId].monogram}
              </div>
              <div className="min-w-0">
                <div
                  className={`text-sm font-semibold truncate ${
                    SPEAKER_STYLE[activeLine.speakerId].name
                  }`}
                >
                  {activeLine.speakerName}
                </div>
                {activeLine.speakerRole && (
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-stone-400 truncate">
                    {activeLine.speakerRole}
                  </div>
                )}
              </div>
            </div>
            <span className="font-mono-tech text-[10px] text-stone-500 shrink-0">
              {revealedCount} / {totalLines}
            </span>
          </div>
        )}

        {/* Progressive Dialogue Beats */}
        <div className="px-6 sm:px-9 py-7 space-y-6 min-h-[260px]">
          {shownLines.map((line, index) => {
            const isLatest = index === shownLines.length - 1;
            const style = SPEAKER_STYLE[line.speakerId];

            if (line.speakerId === 'narrator') {
              return (
                <div
                  key={index}
                  className={`animate-beat transition-opacity duration-300 ${
                    isLatest ? 'opacity-100' : 'opacity-55'
                  }`}
                >
                  <p className="font-editorial text-[18px] sm:text-[19px] leading-[1.8] text-[#ddd6c8] border-l-2 border-amber-500/40 pl-4">
                    {line.text}
                  </p>
                </div>
              );
            }

            return (
              <div
                key={index}
                className={`animate-beat transition-opacity duration-300 ${
                  isLatest ? 'opacity-100' : 'opacity-55'
                }`}
              >
                <div className="flex items-baseline gap-2 mb-1.5">
                  <span className={`text-xs font-mono-tech uppercase tracking-wider font-semibold ${style.name}`}>
                    {line.speakerName}
                  </span>
                  {line.speakerRole && (
                    <span className="text-[11px] text-stone-500">— {line.speakerRole}</span>
                  )}
                </div>
                {line.stageDirection && (
                  <p className="font-editorial italic text-[15px] text-stone-400 mb-1.5">
                    {line.stageDirection}
                  </p>
                )}
                <p className="font-editorial text-[18px] sm:text-[19px] leading-[1.78] text-[#f3ede2]">
                  {line.text}
                </p>
              </div>
            );
          })}

          {/* Tap to Continue Prompt (while lines remain) */}
          {!allRevealed && (
            <div className="pt-4 flex flex-col items-center justify-center gap-1 text-amber-300/90 animate-tap-cue">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em]">
                Tap anywhere to continue
              </span>
              <ChevronDown className="w-4 h-4" />
            </div>
          )}
        </div>

        {/* Choices Unfurl ONLY After Final Dialogue Line Is Revealed */}
        {allRevealed && (
          <div
            className="px-6 sm:px-9 py-6 border-t border-white/10 bg-[#0d1018] animate-beat"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-amber-400/90 mb-4">
              Your Response
            </div>
            <div className="space-y-2.5">
              {node.choices.map((choice, idx) => {
                const unlocked = isChoiceUnlocked(choice);
                const toneClass =
                  choice.tone === 'dark'
                    ? 'suzerain-choice-dark'
                    : choice.tone === 'personal'
                      ? 'suzerain-choice-personal'
                      : '';

                return (
                  <button
                    key={choice.id}
                    type="button"
                    disabled={!unlocked}
                    onClick={() => makeChoice(choice)}
                    className={`suzerain-choice ${toneClass} w-full text-left rounded-lg px-4 py-3.5 flex items-start gap-3.5 ${
                      unlocked ? 'cursor-pointer' : 'opacity-40 cursor-not-allowed'
                    }`}
                  >
                    <span className="font-mono-tech text-xs text-amber-400/80 pt-0.5 shrink-0">
                      {unlocked ? `${idx + 1}.` : <Lock className="w-3.5 h-3.5" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="font-editorial text-[17px] leading-snug text-[#f3ede2]">
                        {choice.label}
                      </div>
                      {choice.sublabel && (
                        <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                          {choice.sublabel}
                        </p>
                      )}
                      {choice.tag && (
                        <div className="mt-2 font-mono-tech text-[10px] uppercase tracking-wider text-amber-300/85">
                          {choice.tag}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </article>
  );
}
