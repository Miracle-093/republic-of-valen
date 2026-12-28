import { useState } from 'react';
import { Zap, Users, AlertTriangle } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import type { RegionId } from '../types/game';

type MapLayer = 'voterSupport' | 'gridHealth' | 'unrest';

const REGION_SHAPES: Record<RegionId, { path: string; cx: number; cy: number }> = {
  northwatch: {
    path: 'M 140 42 L 350 38 L 372 112 L 245 130 L 126 105 Z',
    cx: 250,
    cy: 84,
  },
  highland_reach: {
    path: 'M 126 105 L 245 130 L 235 235 L 112 224 L 96 155 Z',
    cx: 170,
    cy: 172,
  },
  aurelia_metro: {
    path: 'M 245 130 L 372 112 L 408 205 L 304 238 L 235 235 Z',
    cx: 318,
    cy: 178,
  },
  ironcoast: {
    path: 'M 304 238 L 408 205 L 430 318 L 298 330 L 266 276 Z',
    cx: 356,
    cy: 274,
  },
  sunvale_plains: {
    path: 'M 112 224 L 235 235 L 304 238 L 266 276 L 298 330 L 136 336 L 94 282 Z',
    cx: 196,
    cy: 284,
  },
};

function getRegionFill(layer: MapLayer, value: number) {
  if (layer === 'unrest') {
    if (value >= 50) return 'rgba(207, 83, 83, 0.45)';
    if (value >= 30) return 'rgba(200, 164, 93, 0.35)';
    return 'rgba(68, 160, 120, 0.28)';
  }
  if (value >= 60) return 'rgba(68, 160, 120, 0.42)';
  if (value >= 45) return 'rgba(200, 164, 93, 0.34)';
  return 'rgba(207, 83, 83, 0.42)';
}

export function StrategicMap() {
  const { regions } = useGameStore();
  const [layer, setLayer] = useState<MapLayer>('voterSupport');
  const [selectedId, setSelectedId] = useState<RegionId>('aurelia_metro');

  const selected = regions[selectedId];
  const avgVoters = Math.round(
    Object.values(regions).reduce((sum, r) => sum + r.voterSupport, 0) / 5,
  );

  return (
    <section className="max-w-5xl mx-auto animate-scene space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-editorial text-2xl font-semibold text-slate-50">
            Strategic Map — Republic of Valen
          </h1>
          <p className="text-xs text-slate-400">
            5 Provincial Voter Blocs · National Re-Election Projection:{' '}
            <span className="font-mono-tech text-amber-300 font-semibold">{avgVoters}%</span>
          </p>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-900/90 border border-white/10 rounded-xl p-1">
          {[
            { id: 'voterSupport' as MapLayer, label: 'Voters', icon: Users },
            { id: 'gridHealth' as MapLayer, label: 'Power Grid', icon: Zap },
            { id: 'unrest' as MapLayer, label: 'Unrest', icon: AlertTriangle },
          ].map((btn) => {
            const Icon = btn.icon;
            const active = layer === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => setLayer(btn.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  active ? 'bg-amber-500/20 text-amber-300' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {btn.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 surface-dossier rounded-2xl p-4 sm:p-5">
          <svg viewBox="0 0 520 380" className="w-full h-auto select-none">
            <text
              x="250"
              y="22"
              textAnchor="middle"
              className="fill-rose-400/80 text-[10px] font-mono-tech uppercase"
              letterSpacing="2.4"
            >
              ▲ Republic of Korrath (Hostile Frontier)
            </text>
            <text
              x="466"
              y="180"
              textAnchor="middle"
              className="fill-sky-400/60 text-[10px] font-mono-tech uppercase"
              transform="rotate(90 466 180)"
              letterSpacing="2"
            >
              Valen Maritime Strait
            </text>

            {(Object.keys(REGION_SHAPES) as RegionId[]).map((rid) => {
              const r = regions[rid];
              const shape = REGION_SHAPES[rid];
              const val = r[layer];
              const isSelected = selectedId === rid;

              return (
                <g
                  key={rid}
                  role="button"
                  tabIndex={0}
                  aria-label={`${r.name}: ${val}%`}
                  onClick={() => setSelectedId(rid)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(rid);
                    }
                  }}
                  className="cursor-pointer transition-opacity hover:opacity-95 focus:outline-none"
                >
                  <path
                    d={shape.path}
                    fill={getRegionFill(layer, val)}
                    stroke={isSelected ? '#e4c687' : 'rgba(226,232,240,0.35)'}
                    strokeWidth={isSelected ? 2.5 : 1.2}
                  />
                  <text
                    x={shape.cx}
                    y={shape.cy - 4}
                    textAnchor="middle"
                    className="fill-slate-100 text-[11px] font-semibold pointer-events-none"
                  >
                    {r.name}
                  </text>
                  <text
                    x={shape.cx}
                    y={shape.cy + 13}
                    textAnchor="middle"
                    className="fill-amber-200 text-[11px] font-mono-tech font-semibold pointer-events-none"
                  >
                    {val}%
                  </text>
                </g>
              );
            })}
          </svg>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-2 pt-2 border-t border-white/8 font-mono-tech text-[10px] text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500/45 border border-emerald-400/50" />
              {layer === 'unrest' ? 'Calm (<30%)' : 'Strong (60%+)'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-amber-500/40 border border-amber-400/50" />
              {layer === 'unrest' ? 'Tense (30–49%)' : 'Contested (45–59%)'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-rose-500/45 border border-rose-400/50" />
              {layer === 'unrest' ? 'Critical (50%+)' : 'Critical (<45%)'}
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 surface-panel rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-amber-400 mb-1">
              Provincial Telemetry · Pop. {selected.population}
            </div>
            <h2 className="font-editorial text-2xl font-semibold text-slate-50">{selected.name}</h2>
            <p className="text-xs text-slate-400 mt-0.5">{selected.subtitle}</p>

            <div className="grid grid-cols-3 gap-2.5 mt-5">
              <div className="rounded-xl bg-slate-900/80 border border-white/8 p-3">
                <div className="text-[10px] font-mono-tech uppercase text-slate-400">Voters</div>
                <div className="font-mono-tech text-lg font-semibold text-amber-300 mt-0.5">
                  {selected.voterSupport}%
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/80 border border-white/8 p-3">
                <div className="text-[10px] font-mono-tech uppercase text-slate-400">Grid</div>
                <div className="font-mono-tech text-lg font-semibold text-emerald-300 mt-0.5">
                  {selected.gridHealth}%
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/80 border border-white/8 p-3">
                <div className="text-[10px] font-mono-tech uppercase text-slate-400">Unrest</div>
                <div className="font-mono-tech text-lg font-semibold text-rose-300 mt-0.5">
                  {selected.unrest}%
                </div>
              </div>
            </div>

            {selected.crisisTitle && (
              <div className="mt-5 rounded-xl bg-[#0c111b] border border-amber-500/25 p-4">
                <div className="font-mono-tech text-[10px] uppercase tracking-wider text-amber-400 mb-1">
                  Active Regional Brief
                </div>
                <div className="text-sm font-semibold text-slate-100">{selected.crisisTitle}</div>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  {selected.crisisDetail}
                </p>
              </div>
            )}
          </div>

          <div className="text-[11px] text-slate-400 border-t border-white/8 pt-3">
            Tip: Click any province on the map to inspect its voter mood, power grid health, and active security brief.
          </div>
        </div>
      </div>
    </section>
  );
}
