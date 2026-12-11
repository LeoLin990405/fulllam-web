import { useId, useState, type KeyboardEvent } from 'react';
import { motion } from 'motion/react';
import { useSiteData } from '../../store/SiteDataContext';
import type { HeroLayer } from '../../types/siteData';
import { PALETTE } from '../../styles/palette';

export interface HeroOpticalStackDiagramProps {
  layers: HeroLayer[];
  activeLayerId: string;
  onSelectLayer: (id: string) => void;
}

const LAYER_CODES = ['L1', 'L2', 'L3', 'L4'] as const;

const EXPLODED_Y = [66, 118, 170, 222] as const;
const BONDED_Y = [118, 129, 138, 149] as const;
const SLAB_THICKNESS = [8, 5, 5, 11] as const;

const PLATE_CX = 266;
const PLATE_RX = 104;
const PLATE_RY = 31;

function buildIsoPaths(cx: number, cy: number, rx: number, ry: number, t: number) {
  const top = `M ${cx} ${cy - ry} L ${cx + rx} ${cy} L ${cx} ${cy + ry} L ${cx - rx} ${cy} Z`;
  const leftEdge = `M ${cx - rx} ${cy} L ${cx} ${cy + ry} L ${cx} ${cy + ry + t} L ${cx - rx} ${cy + t} Z`;
  const rightEdge = `M ${cx} ${cy + ry} L ${cx + rx} ${cy} L ${cx + rx} ${cy + t} L ${cx} ${cy + ry + t} Z`;
  return { top, leftEdge, rightEdge };
}

function truncateText(value: string, maxLen: number): string {
  if (value.length <= maxLen) return value;
  return `${value.slice(0, maxLen - 1)}…`;
}

/**
 * Interactive isometric 4-layer optical bonding stack with Exploded/Bonded spring
 * transition and dual 380 nm UV-A / 550 nm Visible light-path simulation.
 */
export function HeroOpticalStackDiagram({
  layers,
  activeLayerId,
  onSelectLayer,
}: HeroOpticalStackDiagramProps) {
  const { messages } = useSiteData();
  const copy = messages.diagrams.heroStack;
  const uid = useId().replace(/:/g, '');
  const [viewMode, setViewMode] = useState<'exploded' | 'bonded'>('exploded');

  const isExploded = viewMode === 'exploded';
  const resolvedLayers = layers.slice(0, 4);

  const yCoords = isExploded ? EXPLODED_Y : BONDED_Y;
  const l1Y = yCoords[0];
  const l2Y = yCoords[1];
  const l4Y = yCoords[3];

  const handleLayerKeyDown = (e: KeyboardEvent<SVGGElement>, layerId: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectLayer(layerId);
    }
  };

  // Callout anchors: L1/L3 left, L2/L4 right — fixed Y slots prevent label overlap in both states
  const calloutSlots = [
    { side: 'left' as const, labelY: 50, plateEdgeX: PLATE_CX - PLATE_RX + 14 },
    { side: 'right' as const, labelY: 96, plateEdgeX: PLATE_CX + PLATE_RX - 14 },
    { side: 'left' as const, labelY: 186, plateEdgeX: PLATE_CX - PLATE_RX + 14 },
    { side: 'right' as const, labelY: 230, plateEdgeX: PLATE_CX + PLATE_RX - 14 },
  ];

  const uvEntryX = 218;
  const uvHitL1Y = l1Y - 6;
  const uvStopL2Y = l2Y - 2;

  const visEntryX = 304;
  const visHitL1Y = l1Y - 4;
  const visHitL4Y = l4Y + 1;

  return (
    <div className="rounded-xl border border-hairline-on-dark bg-[#0d121c] p-3.5 text-ink-on-dark">
      {/* Top Instrument Toolbar */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2.5 border-b border-white/[0.08] pb-2.5">
        <div
          role="group"
          aria-label={messages.hero.stackTitle}
          className="inline-flex rounded-lg border border-white/[0.1] bg-obsidian p-0.5"
        >
          <button
            type="button"
            aria-pressed={isExploded}
            onClick={() => setViewMode('exploded')}
            className={`btn-tactile cursor-pointer rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
              isExploded
                ? 'bg-ink-on-dark text-obsidian'
                : 'text-ink-muted-on-dark hover:text-ink-on-dark'
            }`}
          >
            {copy.explodedBtn}
          </button>
          <button
            type="button"
            aria-pressed={!isExploded}
            onClick={() => setViewMode('bonded')}
            className={`btn-tactile cursor-pointer rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
              !isExploded
                ? 'bg-ink-on-dark text-obsidian'
                : 'text-ink-muted-on-dark hover:text-ink-on-dark'
            }`}
          >
            {copy.bondedBtn}
          </button>
        </div>

        {/* Wavelength & Coupling Legend */}
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tabular-nums">
          <span className="inline-flex items-center gap-1.5 text-[#c4b5fd]">
            <span className="h-2 w-2 rounded-full bg-uv-bright" aria-hidden="true" />
            <span>380 nm UV-A</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#67e8f9]">
            <span className="h-2 w-2 rounded-full bg-cyan" aria-hidden="true" />
            <span>550 nm VIS</span>
          </span>
          <span
            className={`rounded border px-2 py-0.5 text-[10px] ${
              isExploded
                ? 'border-white/[0.12] bg-white/[0.04] text-ink-muted-on-dark'
                : 'border-cyan/40 bg-cyan/12 text-cyan'
            }`}
          >
            {isExploded ? copy.airLabel : copy.indexMatchLabel}
          </span>
        </div>
      </div>

      {/* Isometric 4-Layer Optical Stack SVG */}
      <svg
        viewBox="0 0 560 280"
        role="img"
        aria-label={copy.svgAriaLabel}
        className="h-auto w-full select-none overflow-visible"
      >
        <defs>
          <marker
            id={`${uid}-uv-arrow`}
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={PALETTE.uvBright} />
          </marker>
          <marker
            id={`${uid}-vis-arrow`}
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={PALETTE.cyan} />
          </marker>

          <linearGradient id={`${uid}-l1-top`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0.34" />
            <stop offset="48%" stopColor="#94a3b8" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#f8fafc" stopOpacity="0.28" />
          </linearGradient>

          <linearGradient id={`${uid}-l2-top`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={PALETTE.uvBright} stopOpacity="0.34" />
            <stop offset="55%" stopColor={PALETTE.cyan} stopOpacity="0.32" />
            <stop offset="100%" stopColor={PALETTE.teal} stopOpacity="0.42" />
          </linearGradient>

          <linearGradient id={`${uid}-l3-top`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0.95" />
          </linearGradient>

          <linearGradient id={`${uid}-l4-top`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={PALETTE.obsidianElevated} />
            <stop offset="100%" stopColor="#070a0f" />
          </linearGradient>

          <radialGradient id={`${uid}-uv-absorb`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={PALETTE.uvBright} stopOpacity="0.7" />
            <stop offset="65%" stopColor={PALETTE.uv} stopOpacity="0.24" />
            <stop offset="100%" stopColor={PALETTE.uv} stopOpacity="0" />
          </radialGradient>

          <pattern
            id={`${uid}-ito-grid`}
            width="14"
            height="8.5"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 7 0 L 14 4.25 L 7 8.5 L 0 4.25 Z"
              fill="none"
              stroke={PALETTE.cyan}
              strokeOpacity="0.24"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>

        {/* Subtle Optical Bench Axis Guide */}
        <line
          x1={PLATE_CX}
          y1={14}
          x2={PLATE_CX}
          y2={268}
          stroke="rgba(255,255,255,0.06)"
          strokeDasharray="3 4"
          strokeWidth="1"
        />

        {/* Render L4 -> L1 bottom-to-top so upper plates naturally overlap lower plates when Bonded */}
        {[3, 2, 1, 0].map((idx) => {
          const layer = resolvedLayers[idx];
          if (!layer) return null;

          const baseExplodedY = EXPLODED_Y[idx];
          const deltaY = isExploded ? 0 : BONDED_Y[idx] - baseExplodedY;
          const t = SLAB_THICKNESS[idx];
          const iso = buildIsoPaths(PLATE_CX, baseExplodedY, PLATE_RX, PLATE_RY, t);
          const isActive = layer.id === activeLayerId;

          const fillTop =
            idx === 0
              ? `url(#${uid}-l1-top)`
              : idx === 1
                ? `url(#${uid}-l2-top)`
                : idx === 2
                  ? `url(#${uid}-l3-top)`
                  : `url(#${uid}-l4-top)`;

          const leftEdgeFill =
            idx === 0
              ? 'rgba(203,213,225,0.22)'
              : idx === 1
                ? 'rgba(0,180,216,0.42)'
                : idx === 2
                  ? 'rgba(14,116,144,0.36)'
                  : PALETTE.ink;

          const rightEdgeFill =
            idx === 0
              ? 'rgba(148,163,184,0.16)'
              : idx === 1
                ? 'rgba(139,124,255,0.38)'
                : idx === 2
                  ? 'rgba(15,23,42,0.88)'
                  : '#05070b';

          const strokeColor = isActive
            ? idx === 1
              ? PALETTE.uvBright
              : PALETTE.cyan
            : idx === 1
              ? 'rgba(0,180,216,0.58)'
              : 'rgba(255,255,255,0.2)';

          return (
            <motion.g
              key={layer.id}
              role="button"
              tabIndex={0}
              aria-pressed={isActive}
              aria-label={`${LAYER_CODES[idx]} ${layer.name} (${layer.thickness})`}
              onClick={() => onSelectLayer(layer.id)}
              onMouseEnter={() => onSelectLayer(layer.id)}
              onKeyDown={(e) => handleLayerKeyDown(e, layer.id)}
              initial={false}
              animate={{ y: deltaY }}
              transition={{ type: 'spring', stiffness: 280, damping: 28 }}
              className="cursor-pointer outline-none"
            >
              {/* Active Halo */}
              {isActive && (
                <path
                  d={iso.top}
                  fill="none"
                  stroke={idx === 1 ? PALETTE.uvBright : PALETTE.cyan}
                  strokeOpacity="0.45"
                  strokeWidth="4.5"
                />
              )}

              {/* Left & Right Extruded Slab Edges */}
              <path
                d={iso.leftEdge}
                fill={leftEdgeFill}
                stroke={strokeColor}
                strokeWidth={isActive ? 1.3 : 0.8}
              />
              <path
                d={iso.rightEdge}
                fill={rightEdgeFill}
                stroke={strokeColor}
                strokeWidth={isActive ? 1.3 : 0.8}
              />

              {/* Top Isometric Surface */}
              <path
                d={iso.top}
                fill={fillTop}
                stroke={strokeColor}
                strokeWidth={isActive ? 1.5 : 0.9}
              />

              {/* Layer-Specific Optical Micro-Details */}
              {idx === 0 && (
                <>
                  {/* Diagonal Cover Glass Specular Bevel Highlight */}
                  <polygon
                    points={`${PLATE_CX - 36},${baseExplodedY - 19} ${PLATE_CX - 14},${baseExplodedY - 26} ${PLATE_CX + 48},${baseExplodedY + 5} ${PLATE_CX + 26},${baseExplodedY + 12}`}
                    fill="rgba(255,255,255,0.16)"
                  />
                  <line
                    x1={PLATE_CX - 76}
                    y1={baseExplodedY - 6}
                    x2={PLATE_CX - 18}
                    y2={baseExplodedY - 24}
                    stroke="rgba(255,255,255,0.38)"
                    strokeWidth="0.9"
                  />
                </>
              )}

              {idx === 1 && (
                <>
                  {/* OCA/OCR Refractive Index Marker */}
                  <path
                    d={`M ${PLATE_CX - 62} ${baseExplodedY} L ${PLATE_CX} ${baseExplodedY + 18} L ${PLATE_CX + 62} ${baseExplodedY}`}
                    fill="none"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="0.7"
                    strokeDasharray="2 3"
                  />
                  <text
                    x={PLATE_CX}
                    y={baseExplodedY + 14}
                    textAnchor="middle"
                    fill="#e0f2fe"
                    fontSize="8.5"
                    fontFamily="var(--font-mono)"
                    className="tabular-nums"
                    opacity="0.92"
                  >
                    n≈1.48
                  </text>
                </>
              )}

              {idx === 2 && (
                /* Isometric ITO Diamond Micro-Grid */
                <path
                  d={iso.top}
                  fill={`url(#${uid}-ito-grid)`}
                  opacity={isActive ? 0.95 : 0.72}
                />
              )}

              {idx === 3 && (
                /* Display Panel RGB Subpixel Array */
                <g opacity="0.92">
                  {[-48, -28, -8, 12, 32].map((dx, sIdx) => {
                    const yOff = Math.abs(dx) * 0.14;
                    return (
                      <g key={sIdx}>
                        <line
                          x1={PLATE_CX + dx - 8}
                          y1={baseExplodedY + 2 - yOff * 0.3}
                          x2={PLATE_CX + dx - 2}
                          y2={baseExplodedY + 6 - yOff * 0.3}
                          stroke="#ef4444"
                          strokeWidth="2.1"
                          strokeLinecap="round"
                        />
                        <line
                          x1={PLATE_CX + dx - 2}
                          y1={baseExplodedY + 4 - yOff * 0.3}
                          x2={PLATE_CX + dx + 4}
                          y2={baseExplodedY + 8 - yOff * 0.3}
                          stroke="#22c55e"
                          strokeWidth="2.1"
                          strokeLinecap="round"
                        />
                        <line
                          x1={PLATE_CX + dx + 4}
                          y1={baseExplodedY + 6 - yOff * 0.3}
                          x2={PLATE_CX + dx + 10}
                          y2={baseExplodedY + 10 - yOff * 0.3}
                          stroke={PALETTE.cyan}
                          strokeWidth="2.1"
                          strokeLinecap="round"
                        />
                      </g>
                    );
                  })}
                </g>
              )}
            </motion.g>
          );
        })}

        {/* Leader Callout Lines & Thickness Badges (L1–L4) */}
        {resolvedLayers.map((layer, idx) => {
          const slot = calloutSlots[idx];
          const currentY = yCoords[idx];
          const isActive = layer.id === activeLayerId;
          const isLeft = slot.side === 'left';
          const elbowX = isLeft ? 132 : 400;
          const textAnchor = isLeft ? 'start' : 'end';
          const textX = isLeft ? 10 : 550;
          const accent = idx === 1 ? PALETTE.uvBright : PALETTE.cyan;

          return (
            <g
              key={`leader-${layer.id}`}
              onClick={() => onSelectLayer(layer.id)}
              className="cursor-pointer"
            >
              <motion.path
                initial={false}
                animate={{
                  d: `M ${slot.plateEdgeX} ${currentY} L ${elbowX} ${slot.labelY} L ${isLeft ? 112 : 420} ${slot.labelY}`,
                }}
                transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                fill="none"
                stroke={isActive ? accent : 'rgba(155,164,181,0.38)'}
                strokeWidth={isActive ? 1.3 : 0.9}
              />
              <motion.circle
                initial={false}
                animate={{ cy: currentY }}
                transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                cx={slot.plateEdgeX}
                r={isActive ? 3 : 2.2}
                fill={isActive ? accent : PALETTE.inkMutedOnDark}
              />

              <text
                x={textX}
                y={slot.labelY - 4}
                textAnchor={textAnchor}
                fill={isActive ? PALETTE.inkOnDark : '#cbd5e1'}
                fontSize="10"
                fontWeight="600"
                fontFamily="var(--font-mono)"
                className="tabular-nums"
              >
                {LAYER_CODES[idx]} · {truncateText(layer.name.split('(')[0].trim(), 16)}
              </text>
              <text
                x={textX}
                y={slot.labelY + 9}
                textAnchor={textAnchor}
                fill={isActive ? accent : PALETTE.inkMutedOnDark}
                fontSize="9.5"
                fontFamily="var(--font-mono)"
                className="tabular-nums"
              >
                {layer.thickness}
              </text>
            </g>
          );
        })}

        {/* Dual Light Rays Overlay (rendered above slabs for unobstructed optical telemetry) */}
        {/* 1) 380 nm UV-A Beam: enters L1 and terminates at L2 with concentric absorption ring */}
        <g>
          <motion.line
            initial={false}
            animate={{ y2: uvHitL1Y }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            x1={uvEntryX - 18}
            y1={12}
            x2={uvEntryX}
            stroke={PALETTE.uvBright}
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          <motion.line
            initial={false}
            animate={{ y1: uvHitL1Y, y2: uvStopL2Y }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            x1={uvEntryX}
            x2={uvEntryX + 6}
            stroke={PALETTE.uvBright}
            strokeWidth="2.2"
            markerEnd={`url(#${uid}-uv-arrow)`}
          />
          <motion.g
            initial={false}
            animate={{ y: uvStopL2Y }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          >
            <circle cx={uvEntryX + 6} cy={0} r={14} fill={`url(#${uid}-uv-absorb)`} />
            <circle
              cx={uvEntryX + 6}
              cy={0}
              r={8.5}
              fill="none"
              stroke={PALETTE.uvBright}
              strokeOpacity="0.65"
              strokeWidth="1"
              strokeDasharray="2 2"
            />
            <circle cx={uvEntryX + 6} cy={0} r={3.2} fill="#c4b5fd" />
          </motion.g>

          {/* UV Ray Callout Pill */}
          <rect
            x={10}
            y={8}
            width={176}
            height={19}
            rx={4}
            fill="rgba(109,94,246,0.18)"
            stroke="rgba(139,124,255,0.48)"
            strokeWidth="0.9"
          />
          <text
            x={18}
            y={20.5}
            fill="#ddd6fe"
            fontSize="9.2"
            fontWeight="600"
            fontFamily="var(--font-mono)"
            className="tabular-nums"
          >
            {copy.uvRayLabel}
          </text>
        </g>

        {/* 2) 550 nm Visible Light Beam: penetrates L1 -> L2 -> L3 -> L4 cleanly */}
        <g>
          <motion.line
            initial={false}
            animate={{ y2: visHitL1Y }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            x1={visEntryX - 16}
            y1={12}
            x2={visEntryX}
            stroke={PALETTE.cyan}
            strokeWidth="2"
            strokeDasharray="5 3"
          />
          <motion.line
            initial={false}
            animate={{ y1: visHitL1Y, y2: visHitL4Y }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            x1={visEntryX}
            x2={visEntryX + 12}
            stroke={PALETTE.cyan}
            strokeWidth="2.2"
            markerEnd={`url(#${uid}-vis-arrow)`}
          />
          <motion.circle
            initial={false}
            animate={{ cy: visHitL4Y + 2 }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            cx={visEntryX + 12}
            r={3.5}
            fill="#67e8f9"
          />

          {/* Visible Ray Callout Pill */}
          <rect
            x={366}
            y={8}
            width={184}
            height={19}
            rx={4}
            fill="rgba(0,180,216,0.15)"
            stroke="rgba(0,180,216,0.48)"
            strokeWidth="0.9"
          />
          <text
            x={374}
            y={20.5}
            fill="#a5f3fc"
            fontSize="9.2"
            fontWeight="600"
            fontFamily="var(--font-mono)"
            className="tabular-nums"
          >
            {copy.visRayLabel}
          </text>
        </g>
      </svg>
    </div>
  );
}
