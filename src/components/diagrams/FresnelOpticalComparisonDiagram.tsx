import { useId, useState } from 'react';
import { useSiteData } from '../../store/SiteDataContext';
import { PALETTE } from '../../styles/palette';

const N_AIR = 1.0;
const N_GLASS = 1.52;
const N_OCA = 1.48;
const N_SENSOR = 1.5;
const AIR_GAP_MM = 0.65;

export interface FresnelMetrics {
  convTotalPct: number;
  convInternalPct: number;
  convParallaxMm: number;
  bondedTotalPct: number;
  bondedInternalPct: number;
  bondedParallaxMm: number;
}

/**
 * Unpolarized Fresnel reflectance at interface n1 -> n2 for incident angle cosThetaI.
 */
function fresnelUnpolarized(n1: number, n2: number, cosI: number): number {
  const sinISq = Math.max(0, 1 - cosI * cosI);
  const ratio = n1 / n2;
  const sinTSq = ratio * ratio * sinISq;
  if (sinTSq >= 1) return 1;
  const cosT = Math.sqrt(1 - sinTSq);

  const rsNum = n1 * cosI - n2 * cosT;
  const rsDen = n1 * cosI + n2 * cosT;
  const rpNum = n1 * cosT - n2 * cosI;
  const rpDen = n1 * cosT + n2 * cosI;

  const rs = (rsNum / rsDen) ** 2;
  const rp = (rpNum / rpDen) ** 2;
  return 0.5 * (rs + rp);
}

/**
 * Computes exact unpolarized Fresnel reflection losses and geometric touch parallax
 * for conventional air-gap vs. index-matched full lamination across incidence angles.
 */
export function computeFresnelMetrics(angleDeg: number): FresnelMetrics {
  const clamped = Math.min(80, Math.max(0, angleDeg));
  const rad = (clamped * Math.PI) / 180;
  const sin0 = Math.sin(rad);
  const cos0 = Math.cos(rad);

  const cosGlass = Math.sqrt(Math.max(0, 1 - (sin0 / N_GLASS) ** 2));
  const cosOca = Math.sqrt(Math.max(0, 1 - (sin0 / N_OCA) ** 2));

  // Front air -> cover glass interface (shared by both architectures)
  const r1 = fresnelUnpolarized(N_AIR, N_GLASS, cos0);

  // Conventional air-gap internal interfaces: glass -> air, air -> sensor
  const r2Conv = fresnelUnpolarized(N_GLASS, N_AIR, cosGlass);
  const r3Conv = fresnelUnpolarized(N_AIR, N_SENSOR, cos0);

  const convInternal = 1 - (1 - r2Conv) * (1 - r3Conv);
  const convTotal = 1 - (1 - r1) * (1 - r2Conv) * (1 - r3Conv);
  const convParallaxMm = AIR_GAP_MM * Math.tan(rad);

  // Index-matched full lamination internal interfaces: glass -> OCA, OCA -> sensor
  const r2Bonded = fresnelUnpolarized(N_GLASS, N_OCA, cosGlass);
  const r3Bonded = fresnelUnpolarized(N_OCA, N_SENSOR, cosOca);

  const bondedInternal = 1 - (1 - r2Bonded) * (1 - r3Bonded);
  const bondedTotal = 1 - (1 - r1) * (1 - r2Bonded) * (1 - r3Bonded);

  return {
    convTotalPct: Number((convTotal * 100).toFixed(2)),
    convInternalPct: Number((convInternal * 100).toFixed(2)),
    convParallaxMm: Number(convParallaxMm.toFixed(2)),
    bondedTotalPct: Number((bondedTotal * 100).toFixed(2)),
    bondedInternalPct: Number((bondedInternal * 100).toFixed(2)),
    bondedParallaxMm: 0,
  };
}

export interface FresnelAngleToolbarProps {
  angleDeg: number;
  onAngleChange: (deg: number) => void;
}

/**
 * Interactive incidence angle toolbar (15 deg - 65 deg) with live comparative delta readout.
 */
export function FresnelAngleToolbar({
  angleDeg,
  onAngleChange,
}: FresnelAngleToolbarProps) {
  const { messages } = useSiteData();
  const copy = messages.diagrams.fresnel;
  const sliderId = useId();
  const metrics = computeFresnelMetrics(angleDeg);
  const internalSaved = Math.max(0, metrics.convInternalPct - metrics.bondedInternalPct);

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-rule bg-white px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 flex-wrap items-center gap-3">
        <label
          htmlFor={sliderId}
          className="font-mono text-xs font-semibold text-ink"
        >
          {copy.angleLabel}
        </label>
        <input
          id={sliderId}
          type="range"
          min={15}
          max={65}
          step={1}
          value={angleDeg}
          onChange={(e) => onAngleChange(Number(e.target.value))}
          className="h-1.5 w-40 cursor-pointer accent-teal sm:w-52"
        />
        <span className="inline-flex min-w-[3.2rem] items-center justify-center rounded border border-teal/30 bg-teal/[0.08] px-2 py-0.5 font-mono text-xs font-semibold text-teal tabular-nums">
          {angleDeg}°
        </span>
      </div>

      {/* Live Comparative Delta Summary */}
      <div className="flex flex-wrap items-center gap-3 font-mono text-xs tabular-nums">
        <span className="inline-flex items-center gap-1.5 rounded border border-rose-200 bg-rose-50 px-2.5 py-1 text-rose-700">
          <span>{copy.internalLossLabel}:</span>
          <strong>
            {metrics.convInternalPct.toFixed(2)}% → {metrics.bondedInternalPct.toFixed(2)}%
          </strong>
        </span>
        <span className="inline-flex items-center gap-1.5 rounded border border-teal/25 bg-teal/[0.08] px-2.5 py-1 text-teal">
          <span>Δ:</span>
          <strong>-{internalSaved.toFixed(2)}%</strong>
          <span className="text-ink-muted">|</span>
          <span>Δx: {metrics.convParallaxMm.toFixed(2)} → 0.00 mm</span>
        </span>
      </div>
    </div>
  );
}

export interface FresnelCrossSectionSvgProps {
  mode: 'conventional' | 'bonded';
  angleDeg: number;
}

/**
 * Physically accurate optical cross-section SVG comparing multi-interface Fresnel
 * reflections (conventional air-gap) against index-matched full lamination.
 */
export function FresnelCrossSectionSvg({
  mode,
  angleDeg,
}: FresnelCrossSectionSvgProps) {
  const { messages } = useSiteData();
  const copy = messages.diagrams.fresnel;
  const uid = useId().replace(/:/g, '');
  const metrics = computeFresnelMetrics(angleDeg);

  const clampedAngle = Math.min(65, Math.max(15, angleDeg));
  const rad = (clampedAngle * Math.PI) / 180;
  const tanAir = Math.tan(rad);
  const tanGlass = Math.tan(Math.asin(Math.sin(rad) / N_GLASS));
  const tanOca = Math.tan(Math.asin(Math.sin(rad) / N_OCA));
  const tanSensor = Math.tan(Math.asin(Math.sin(rad) / N_SENSOR));

  if (mode === 'conventional') {
    // Layer Y boundaries in 440x220 viewBox
    const yGlassTop = 42;
    const yGlassBot = 80;
    const yGapBot = 124;
    const ySensorBot = 154;
    const yPanelBot = 192;

    const x1 = 136;
    const xEntry = x1 - 32 * tanAir;
    const yEntry = yGlassTop - 32;

    const xR1End = x1 + 32 * tanAir;
    const x2 = x1 + (yGlassBot - yGlassTop) * tanGlass;
    const xR2Mid = x2 + (yGlassBot - yGlassTop) * tanGlass;
    const xR2End = xR2Mid + 28 * tanAir;

    const x3 = x2 + (yGapBot - yGlassBot) * tanAir;
    const xR3Gap = x3 + (yGapBot - yGlassBot) * tanAir;
    const xR3Glass = xR3Gap + (yGlassBot - yGlassTop) * tanGlass;
    const xR3End = xR3Glass + 24 * tanAir;

    const x4 = x3 + (ySensorBot - yGlassBot - (yGapBot - yGlassBot)) * tanSensor;
    const parallaxOffsetPx = Math.max(8, (x3 - x2) * 0.45);

    return (
      <div className="space-y-3">
        <div className="overflow-hidden rounded-lg border border-rule bg-white">
          <svg
            viewBox="0 0 440 220"
            role="img"
            aria-label={copy.conventionalAria}
            className="h-auto w-full select-none"
          >
            <defs>
              <marker
                id={`${uid}-rose-arrow`}
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto"
              >
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#e11d48" />
              </marker>
              <marker
                id={`${uid}-ink-arrow`}
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto"
              >
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={PALETTE.teal} />
              </marker>
              <pattern
                id={`${uid}-air-hatch`}
                width="10"
                height="10"
                patternTransform="rotate(35 0 0)"
                patternUnits="userSpaceOnUse"
              >
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="10"
                  stroke="#e11d48"
                  strokeOpacity="0.14"
                  strokeWidth="1"
                />
              </pattern>
            </defs>

            {/* Ambient Background */}
            <rect x="0" y="0" width="440" height="220" fill="#ffffff" />

            {/* Cover Glass (n=1.52) */}
            <rect
              x="24"
              y={yGlassTop}
              width="392"
              height={yGlassBot - yGlassTop}
              fill="#f1f5f9"
              stroke="#cbd5e1"
              strokeWidth="1"
            />
            <text
              x="32"
              y={yGlassTop + 15}
              fill="#334155"
              fontSize="9.5"
              fontWeight="600"
              fontFamily="var(--font-mono)"
              className="tabular-nums"
            >
              {copy.coverGlassShort}
            </text>

            {/* Air Gap Cavity + Perimeter Frame Spacers */}
            <rect
              x="54"
              y={yGlassBot}
              width="332"
              height={yGapBot - yGlassBot}
              fill={`url(#${uid}-air-hatch)`}
              stroke="#fecdd3"
              strokeWidth="0.9"
            />
            <rect
              x="24"
              y={yGlassBot}
              width="30"
              height={yGapBot - yGlassBot}
              fill="#334155"
            />
            <rect
              x="386"
              y={yGlassBot}
              width="30"
              height={yGapBot - yGlassBot}
              fill="#334155"
            />
            <text
              x="62"
              y={yGlassBot + 15}
              fill="#be123c"
              fontSize="9.5"
              fontWeight="600"
              fontFamily="var(--font-mono)"
              className="tabular-nums"
            >
              {copy.airGapLabel}
            </text>

            {/* Touch Sensor (n=1.50) */}
            <rect
              x="24"
              y={yGapBot}
              width="392"
              height={ySensorBot - yGapBot}
              fill="#e2e8f0"
              stroke="#cbd5e1"
              strokeWidth="1"
            />
            <text
              x="32"
              y={yGapBot + 18}
              fill="#334155"
              fontSize="9.5"
              fontWeight="600"
              fontFamily="var(--font-mono)"
              className="tabular-nums"
            >
              {copy.touchShort}
            </text>

            {/* Display Panel (#111622) */}
            <rect
              x="24"
              y={ySensorBot}
              width="392"
              height={yPanelBot - ySensorBot}
              fill={PALETTE.obsidianElevated}
            />
            <text
              x="32"
              y={ySensorBot + 22}
              fill="#cbd5e1"
              fontSize="9.5"
              fontWeight="600"
              fontFamily="var(--font-mono)"
            >
              {copy.panelShort}
            </text>

            {/* Normal Reference Line at Incidence Point */}
            <line
              x1={x1}
              y1={12}
              x2={x1}
              y2={yGlassTop + 18}
              stroke="#94a3b8"
              strokeWidth="0.9"
              strokeDasharray="2.5 2.5"
            />
            <text
              x={x1 + 4}
              y={22}
              fill="#475569"
              fontSize="9"
              fontFamily="var(--font-mono)"
              className="tabular-nums"
            >
              θᵢ={clampedAngle}°
            </text>

            {/* Incident & Transmitted Primary Ray */}
            <line
              x1={xEntry}
              y1={yEntry}
              x2={x1}
              y2={yGlassTop}
              stroke={PALETTE.teal}
              strokeWidth="2"
              markerEnd={`url(#${uid}-ink-arrow)`}
            />
            <polyline
              points={`${x1},${yGlassTop} ${x2},${yGlassBot} ${x3},${yGapBot} ${x4},${ySensorBot}`}
              fill="none"
              stroke={PALETTE.teal}
              strokeWidth="1.7"
              strokeOpacity="0.72"
              strokeDasharray="4 2.5"
              markerEnd={`url(#${uid}-ink-arrow)`}
            />

            {/* 3 Rose-Red Fresnel Reflection Rays: R1 (Air->Glass), R2 (Glass->Air), R3 (Air->Sensor) */}
            <line
              x1={x1}
              y1={yGlassTop}
              x2={xR1End}
              y2={yEntry}
              stroke="#e11d48"
              strokeWidth="1.8"
              markerEnd={`url(#${uid}-rose-arrow)`}
            />
            <text
              x={xR1End + 3}
              y={yEntry + 4}
              fill="#e11d48"
              fontSize="8.8"
              fontWeight="700"
              fontFamily="var(--font-mono)"
            >
              R1
            </text>

            <polyline
              points={`${x2},${yGlassBot} ${xR2Mid},${yGlassTop} ${xR2End},${yGlassTop - 28}`}
              fill="none"
              stroke="#e11d48"
              strokeWidth="1.9"
              markerEnd={`url(#${uid}-rose-arrow)`}
            />
            <text
              x={xR2End + 3}
              y={yGlassTop - 24}
              fill="#e11d48"
              fontSize="8.8"
              fontWeight="700"
              fontFamily="var(--font-mono)"
            >
              R2
            </text>

            <polyline
              points={`${x3},${yGapBot} ${xR3Gap},${yGlassBot} ${xR3Glass},${yGlassTop} ${xR3End},${yGlassTop - 24}`}
              fill="none"
              stroke="#e11d48"
              strokeWidth="1.9"
              markerEnd={`url(#${uid}-rose-arrow)`}
            />
            <text
              x={xR3End + 3}
              y={yGlassTop - 20}
              fill="#e11d48"
              fontSize="8.8"
              fontWeight="700"
              fontFamily="var(--font-mono)"
            >
              R3
            </text>

            {/* Touch Parallax Δx Offset Indicator */}
            <line
              x1={x2}
              y1={ySensorBot + 8}
              x2={x2}
              y2={208}
              stroke="#f43f5e"
              strokeWidth="1"
              strokeDasharray="2 2"
            />
            <line
              x1={x2 + parallaxOffsetPx}
              y1={ySensorBot + 8}
              x2={x2 + parallaxOffsetPx}
              y2={208}
              stroke="#f43f5e"
              strokeWidth="1"
              strokeDasharray="2 2"
            />
            <line
              x1={x2}
              y1={203}
              x2={x2 + parallaxOffsetPx}
              y2={203}
              stroke="#e11d48"
              strokeWidth="1.5"
            />
            <text
              x={x2 + parallaxOffsetPx + 6}
              y={206}
              fill="#be123c"
              fontSize="9.2"
              fontWeight="600"
              fontFamily="var(--font-mono)"
              className="tabular-nums"
            >
              Δx ≈ {metrics.convParallaxMm.toFixed(2)} mm
            </text>

            {/* Ray Legend in Bottom Right */}
            <text
              x="416"
              y="206"
              textAnchor="end"
              fill="#e11d48"
              fontSize="8.8"
              fontWeight="600"
              fontFamily="var(--font-mono)"
            >
              R1+R2+R3 {copy.reflectedRay}
            </text>
          </svg>
        </div>

        {/* Live Telemetry Strip */}
        <div className="grid grid-cols-3 gap-2 rounded-lg border border-rule-subtle bg-silica px-3 py-2 font-mono text-[11px] tabular-nums">
          <div>
            <div className="text-[10px] text-ink-muted">{copy.totalReflectionLabel}</div>
            <div className="font-semibold text-rose-700">{metrics.convTotalPct.toFixed(2)}%</div>
          </div>
          <div>
            <div className="text-[10px] text-ink-muted">{copy.internalLossLabel}</div>
            <div className="font-semibold text-rose-700">{metrics.convInternalPct.toFixed(2)}%</div>
          </div>
          <div>
            <div className="text-[10px] text-ink-muted">{copy.parallaxLabel}</div>
            <div className="font-semibold text-ink">
              {metrics.convParallaxMm.toFixed(2)} mm
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Mode === 'bonded' (Deep Obsidian #0d121c SVG)
  const yGlassTop = 50;
  const yGlassBot = 86;
  const yOcaBot = 104;
  const ySensorBot = 130;
  const yPanelBot = 166;

  const x1 = 138;
  const xEntry = x1 - 36 * tanAir;
  const yEntry = yGlassTop - 36;
  const xR1End = x1 + 36 * tanAir;

  const x2 = x1 + (yGlassBot - yGlassTop) * tanGlass;
  const x3 = x2 + (yOcaBot - yGlassBot) * tanOca;
  const x4 = x3 + (ySensorBot - yOcaBot) * tanSensor;

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-lg border border-white/[0.1] bg-[#0d121c]">
        <svg
          viewBox="0 0 440 220"
          role="img"
          aria-label={copy.bondedAria}
          className="h-auto w-full select-none"
        >
          <defs>
            <marker
              id={`${uid}-cyan-arrow`}
              viewBox="0 0 10 10"
              refX="7"
              refY="5"
              markerWidth="5.5"
              markerHeight="5.5"
              orient="auto"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={PALETTE.cyan} />
            </marker>
            <marker
              id={`${uid}-muted-arrow`}
              viewBox="0 0 10 10"
              refX="7"
              refY="5"
              markerWidth="4.5"
              markerHeight="4.5"
              orient="auto"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={PALETTE.inkMutedOnDark} />
            </marker>
            <linearGradient id={`${uid}-oca-glow`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={PALETTE.teal} stopOpacity="0.45" />
              <stop offset="50%" stopColor={PALETTE.cyan} stopOpacity="0.55" />
              <stop offset="100%" stopColor={PALETTE.teal} stopOpacity="0.45" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="440" height="220" fill="#0d121c" />

          {/* Cover Glass (n=1.52) */}
          <rect
            x="24"
            y={yGlassTop}
            width="392"
            height={yGlassBot - yGlassTop}
            fill="rgba(226,232,240,0.12)"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1"
          />
          <text
            x="32"
            y={yGlassTop + 15}
            fill="#e2e8f0"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="var(--font-mono)"
            className="tabular-nums"
          >
            {copy.coverGlassShort}
          </text>

          {/* Continuous Glowing OCA/OCR Layer (n=1.48) */}
          <rect
            x="24"
            y={yGlassBot}
            width="392"
            height={yOcaBot - yGlassBot}
            fill={`url(#${uid}-oca-glow)`}
            stroke={PALETTE.cyan}
            strokeWidth="1"
          />
          <text
            x="32"
            y={yGlassBot + 12}
            fill="#a5f3fc"
            fontSize="9.2"
            fontWeight="600"
            fontFamily="var(--font-mono)"
            className="tabular-nums"
          >
            {copy.ocaLayerLabel}
          </text>

          {/* Touch Sensor (n=1.50) */}
          <rect
            x="24"
            y={yOcaBot}
            width="392"
            height={ySensorBot - yOcaBot}
            fill="rgba(30,41,59,0.75)"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="0.9"
          />
          <text
            x="32"
            y={yOcaBot + 16}
            fill="#cbd5e1"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="var(--font-mono)"
            className="tabular-nums"
          >
            {copy.touchShort}
          </text>

          {/* Display Panel */}
          <rect
            x="24"
            y={ySensorBot}
            width="392"
            height={yPanelBot - ySensorBot}
            fill="#070a0f"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="0.9"
          />
          <text
            x="32"
            y={ySensorBot + 22}
            fill={PALETTE.inkMutedOnDark}
            fontSize="9.5"
            fontWeight="600"
            fontFamily="var(--font-mono)"
          >
            {copy.panelShort}
          </text>

          {/* Normal Reference Line */}
          <line
            x1={x1}
            y1={14}
            x2={x1}
            y2={yGlassTop + 16}
            stroke="rgba(155,164,181,0.45)"
            strokeWidth="0.9"
            strokeDasharray="2.5 2.5"
          />
          <text
            x={x1 + 5}
            y={24}
            fill={PALETTE.inkMutedOnDark}
            fontSize="9"
            fontFamily="var(--font-mono)"
            className="tabular-nums"
          >
            θᵢ={clampedAngle}°
          </text>

          {/* Incident Ray + Subtle Front Reflection R1 Only */}
          <line
            x1={xEntry}
            y1={yEntry}
            x2={x1}
            y2={yGlassTop}
            stroke={PALETTE.cyan}
            strokeWidth="2.1"
            markerEnd={`url(#${uid}-cyan-arrow)`}
          />
          <line
            x1={x1}
            y1={yGlassTop}
            x2={xR1End}
            y2={yEntry + 4}
            stroke={PALETTE.inkMutedOnDark}
            strokeOpacity="0.65"
            strokeWidth="1.2"
            strokeDasharray="3 2"
            markerEnd={`url(#${uid}-muted-arrow)`}
          />
          <text
            x={xR1End + 4}
            y={yEntry + 8}
            fill={PALETTE.inkMutedOnDark}
            fontSize="8.8"
            fontFamily="var(--font-mono)"
          >
            R1
          </text>

          {/* Uninterrupted Cyan Transmitted Ray Reaching Display Pixels */}
          <polyline
            points={`${x1},${yGlassTop} ${x2},${yGlassBot} ${x3},${yOcaBot} ${x4},${ySensorBot}`}
            fill="none"
            stroke={PALETTE.cyan}
            strokeWidth="2.4"
            markerEnd={`url(#${uid}-cyan-arrow)`}
          />
          <circle cx={x4} cy={ySensorBot + 3} r="4" fill={PALETTE.cyan} fillOpacity="0.35" />
          <circle cx={x4} cy={ySensorBot + 3} r="2.2" fill="#67e8f9" />

          {/* Zero Parallax Alignment Callout */}
          <line
            x1={x4}
            y1={ySensorBot + 8}
            x2={x4}
            y2={198}
            stroke={PALETTE.cyan}
            strokeOpacity="0.55"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
          <text
            x={x4 + 8}
            y={194}
            fill="#67e8f9"
            fontSize="9.4"
            fontWeight="600"
            fontFamily="var(--font-mono)"
            className="tabular-nums"
          >
            Δx = 0.00 mm · {copy.transmittedRay}
          </text>
        </svg>
      </div>

      {/* Live Telemetry Strip */}
      <div className="grid grid-cols-3 gap-2 rounded-lg border border-white/[0.1] bg-obsidian-elevated px-3 py-2 font-mono text-[11px] tabular-nums text-ink-on-dark">
        <div>
          <div className="text-[10px] text-ink-muted-on-dark">{copy.totalReflectionLabel}</div>
          <div className="font-semibold text-[#67e8f9]">{metrics.bondedTotalPct.toFixed(2)}%</div>
        </div>
        <div>
          <div className="text-[10px] text-ink-muted-on-dark">{copy.internalLossLabel}</div>
          <div className="font-semibold text-[#67e8f9]">
            ~{metrics.bondedInternalPct.toFixed(2)}%
          </div>
        </div>
        <div>
          <div className="text-[10px] text-ink-muted-on-dark">{copy.contrastAdvantageLabel}</div>
          <div className="font-semibold text-emerald-400">
            +{(metrics.convInternalPct - metrics.bondedInternalPct).toFixed(1)}%
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Standalone combined Fresnel optical comparison diagram with angle slider toolbar
 * and side-by-side Conventional vs. Bonded cross-sections.
 */
export function FresnelOpticalComparisonDiagram() {
  const [angleDeg, setAngleDeg] = useState(30);

  return (
    <div className="space-y-4">
      <FresnelAngleToolbar angleDeg={angleDeg} onAngleChange={setAngleDeg} />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <FresnelCrossSectionSvg mode="conventional" angleDeg={angleDeg} />
        <FresnelCrossSectionSvg mode="bonded" angleDeg={angleDeg} />
      </div>
    </div>
  );
}

export default FresnelOpticalComparisonDiagram;
