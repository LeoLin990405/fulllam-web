import { useSiteData } from '../../store/SiteDataContext';
import { PALETTE } from '../../styles/palette';

export interface SpectrumBandRibbonProps {
  minNm: number;
  maxNm: number;
}

interface BandDef {
  id: 'uvc' | 'uvb' | 'uva' | 'vis' | 'nir';
  start: number;
  end: number;
  label: string;
  background: string;
  textColor: string;
}

const REFERENCE_TICKS = [280, 380, 400, 550, 780, 800] as const;

/**
 * Proportional electromagnetic spectrum ribbon aligned to [minNm, maxNm],
 * displaying UV-C / UV-B / UV-A / CIE Visible (380–780 nm) / NIR bands and ticks.
 */
export function SpectrumBandRibbon({ minNm, maxNm }: SpectrumBandRibbonProps) {
  const { messages } = useSiteData();
  const copy = messages.diagrams.spectrumEnhanced;

  const safeMin = Number.isFinite(minNm) ? minNm : 280;
  const safeMax = Number.isFinite(maxNm) && maxNm > safeMin ? maxNm : safeMin + 100;
  const totalSpan = safeMax - safeMin;

  const bandDefs: BandDef[] = [
    {
      id: 'uvc',
      start: 0,
      end: 280,
      label: copy.uvcBand,
      background: 'linear-gradient(90deg, #2e1065 0%, #4c1d95 100%)',
      textColor: 'text-violet-200',
    },
    {
      id: 'uvb',
      start: 280,
      end: 315,
      label: copy.uvbBand,
      background: 'linear-gradient(90deg, #4c1d95 0%, #6d28d9 100%)',
      textColor: 'text-violet-100',
    },
    {
      id: 'uva',
      start: 315,
      end: 380,
      label: copy.uvaBand,
      background: `linear-gradient(90deg, ${PALETTE.uv} 0%, ${PALETTE.uvBright} 100%)`,
      textColor: 'text-white',
    },
    {
      id: 'vis',
      start: 380,
      end: 780,
      label: copy.visBand,
      background:
        'linear-gradient(90deg, #5b21b6 0%, #3b82f6 17%, #06b6d4 35%, #22c55e 52%, #eab308 68%, #f97316 82%, #dc2626 93%, #7f1d1d 100%)',
      textColor: 'text-white',
    },
    {
      id: 'nir',
      start: 780,
      end: 2500,
      label: copy.nirBand,
      background: 'linear-gradient(90deg, #7f1d1d 0%, #2a0a0a 100%)',
      textColor: 'text-rose-200',
    },
  ];

  const segments = bandDefs
    .map((band) => {
      const overlapStart = Math.max(safeMin, band.start);
      const overlapEnd = Math.min(safeMax, band.end);
      if (overlapEnd <= overlapStart) return null;
      const pct = ((overlapEnd - overlapStart) / totalSpan) * 100;
      return { ...band, pct };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  // Filter reference ticks within [minNm, maxNm] and ensure minimum horizontal spacing
  const visibleTicks: { nm: number; pct: number }[] = [];
  for (const nm of REFERENCE_TICKS) {
    if (nm < safeMin || nm > safeMax) continue;
    const pct = ((nm - safeMin) / totalSpan) * 100;
    const prev = visibleTicks[visibleTicks.length - 1];
    if (prev && pct - prev.pct < 5.5) {
      // Keep 380 and 400 readable by nudging or keeping both if >= 3% apart
      if (pct - prev.pct < 2.8) continue;
    }
    visibleTicks.push({ nm, pct });
  }

  return (
    <div
      className="rounded-lg border border-hairline-on-dark bg-obsidian px-3.5 py-2.5"
      aria-label={copy.ribbonCaption}
    >
      <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] text-ink-muted-on-dark tabular-nums">
        <span>{copy.ribbonCaption}</span>
        <span>
          {safeMin}–{safeMax} nm
        </span>
      </div>

      {/* Proportional Spectral Band Bar */}
      <div className="flex h-5 w-full overflow-hidden rounded border border-white/[0.12]">
        {segments.map((seg) => (
          <div
            key={seg.id}
            style={{ width: `${seg.pct}%`, background: seg.background }}
            title={`${seg.label} (${seg.pct.toFixed(1)}%)`}
            className="flex items-center justify-center overflow-hidden border-r border-black/25 last:border-r-0"
          >
            {seg.pct >= 7.5 && (
              <span
                className={`truncate px-1 font-mono text-[9.5px] font-semibold drop-shadow-xs ${seg.textColor}`}
              >
                {seg.label}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Wavelength Scale Ticks */}
      <div className="relative mt-1.5 h-4 w-full font-mono text-[10px] text-ink-muted-on-dark tabular-nums">
        {visibleTicks.map((tick) => {
          const translateClass =
            tick.pct <= 4
              ? 'translate-x-0'
              : tick.pct >= 96
                ? '-translate-x-full'
                : '-translate-x-1/2';
          const isCutoffTick = tick.nm === 380 || tick.nm === 400;
          return (
            <div
              key={tick.nm}
              style={{ left: `${tick.pct}%` }}
              className={`absolute top-0 flex flex-col items-center ${translateClass}`}
            >
              <span
                className={`leading-none ${
                  isCutoffTick ? 'font-semibold text-uv-bright' : 'text-ink-muted-on-dark'
                }`}
              >
                {tick.nm}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
