import { useId, useState } from 'react';
import { motion } from 'motion/react';
import { useSiteData } from '../../store/SiteDataContext';
import { PALETTE } from '../../styles/palette';

export interface OcaOcrProcessDiagramProps {
  mode: 'oca' | 'ocr';
  activeStepIndex?: number;
  onSelectStep?: (idx: number) => void;
}

/**
 * Interactive engineering cross-section diagram illustrating OCA vacuum lamination
 * vs. OCR curved liquid dispensing & 365 nm UV curing with 4-step zone highlighting.
 */
export function OcaOcrProcessDiagram({
  mode,
  activeStepIndex,
  onSelectStep,
}: OcaOcrProcessDiagramProps) {
  const { data, messages } = useSiteData();
  const copy = messages.diagrams.ocaOcr;
  const uid = useId().replace(/:/g, '');
  const [localStep, setLocalStep] = useState(0);

  const currentStep =
    typeof activeStepIndex === 'number' ? Math.max(0, Math.min(3, activeStepIndex)) : localStep;

  const steps = data.technologies[mode].processSteps.slice(0, 4);

  const handleSelect = (idx: number) => {
    setLocalStep(idx);
    onSelectStep?.(idx);
  };

  return (
    <div className="rounded-xl border border-rule bg-white p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h4 className="font-display text-sm font-bold text-ink">
          {mode === 'oca' ? copy.ocaTitle : copy.ocrTitle}
        </h4>
        <span className="font-mono text-[11px] font-medium text-teal tabular-nums">
          {mode === 'oca' ? copy.uniformityLabel : copy.gapFillLabel}
        </span>
      </div>

      <div className="overflow-hidden rounded-lg border border-rule-subtle bg-[#0d121c]">
        <svg
          viewBox="0 0 480 265"
          role="img"
          aria-label={mode === 'oca' ? copy.ocaAria : copy.ocrAria}
          className="h-auto w-full select-none"
        >
          <defs>
            <marker
              id={`${uid}-force-arrow`}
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
              id={`${uid}-uv-arrow`}
              viewBox="0 0 10 10"
              refX="7"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={PALETTE.uvBright} />
            </marker>
            <linearGradient id={`${uid}-oca-film`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={PALETTE.teal} stopOpacity="0.6" />
              <stop offset="50%" stopColor={PALETTE.cyan} stopOpacity="0.72" />
              <stop offset="100%" stopColor={PALETTE.teal} stopOpacity="0.6" />
            </linearGradient>
            <linearGradient id={`${uid}-ocr-resin`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={PALETTE.cyan} stopOpacity="0.72" />
              <stop offset="100%" stopColor={PALETTE.uvBright} stopOpacity="0.45" />
            </linearGradient>
          </defs>

          {/* Subtle Cleanroom Bench Grid */}
          <rect x="0" y="0" width="480" height="265" fill="#0d121c" />
          <g stroke="rgba(255,255,255,0.04)" strokeWidth="1">
            {[60, 120, 180, 240, 300, 360, 420].map((gx) => (
              <line key={gx} x1={gx} y1={0} x2={gx} y2={265} />
            ))}
            {[55, 110, 165, 220].map((gy) => (
              <line key={gy} x1={0} y1={gy} x2={480} y2={gy} />
            ))}
          </g>

          {mode === 'oca' ? (
            <>
              {/* Step 1 Zone: Downward Vacuum Lamination Force Arrows (P_vac) */}
              <motion.g
                animate={{ opacity: currentStep === 1 ? 1 : 0.35 }}
                transition={{ duration: 0.25 }}
              >
                {[145, 210, 275, 340].map((ax) => (
                  <line
                    key={ax}
                    x1={ax}
                    y1={24}
                    x2={ax}
                    y2={62}
                    stroke={PALETTE.cyan}
                    strokeWidth={currentStep === 1 ? 2 : 1.3}
                    markerEnd={`url(#${uid}-force-arrow)`}
                  />
                ))}
                <rect
                  x={178}
                  y={10}
                  width={130}
                  height={18}
                  rx={4}
                  fill="rgba(0,180,216,0.14)"
                  stroke="rgba(0,180,216,0.45)"
                  strokeWidth="0.8"
                />
                <text
                  x={243}
                  y={22}
                  textAnchor="middle"
                  fill="#67e8f9"
                  fontSize="9.5"
                  fontWeight="600"
                  fontFamily="var(--font-mono)"
                >
                  {copy.vacuumForce}
                </text>
              </motion.g>

              {/* Flat Cover Glass + BM Black Ink Steps */}
              <rect
                x="62"
                y="72"
                width="356"
                height="24"
                rx="3"
                fill="rgba(226,232,240,0.18)"
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="1"
              />
              <text
                x="240"
                y="87"
                textAnchor="middle"
                fill={PALETTE.inkOnDark}
                fontSize="9.5"
                fontWeight="600"
                fontFamily="var(--font-mono)"
              >
                {messages.diagrams.fresnel.coverGlassShort}
              </text>

              {/* BM Ink Bezels (Left & Right) */}
              <rect x="62" y="96" width="54" height="10" fill="#05070b" stroke="#334155" strokeWidth="0.8" />
              <rect x="364" y="96" width="54" height="10" fill="#05070b" stroke="#334155" strokeWidth="0.8" />
              <text
                x="62"
                y="65"
                fill={PALETTE.inkMutedOnDark}
                fontSize="8.8"
                fontFamily="var(--font-mono)"
              >
                {copy.inkStepLabel}
              </text>

              {/* Precision Die-Cut OCA Film (25–250 μm) */}
              <rect
                x="76"
                y="106"
                width="328"
                height="26"
                rx="2"
                fill={`url(#${uid}-oca-film)`}
                stroke={PALETTE.cyan}
                strokeWidth={currentStep === 0 ? 1.8 : 1.1}
              />
              <text
                x="240"
                y="122"
                textAnchor="middle"
                fill="#ecfeff"
                fontSize="9.5"
                fontWeight="600"
                fontFamily="var(--font-mono)"
                className="tabular-nums"
              >
                OCA Film · 25–250 μm (n≈1.48)
              </text>

              {/* Display + Sensor Substrate */}
              <rect
                x="62"
                y="138"
                width="356"
                height="34"
                rx="3"
                fill={PALETTE.obsidianElevated}
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1"
              />
              <text
                x="240"
                y="158"
                textAnchor="middle"
                fill="#cbd5e1"
                fontSize="9.5"
                fontFamily="var(--font-mono)"
              >
                {messages.diagrams.fresnel.touchShort} + {messages.diagrams.fresnel.panelShort}
              </text>

              {/* Step 0 Zone: Release Liner Peel Corner (rendered above substrate & clear of autoclave waves) */}
              <motion.g
                animate={{ opacity: currentStep === 0 ? 1 : 0.55 }}
                transition={{ duration: 0.25 }}
              >
                <path
                  d="M 352 132 Q 386 132 418 154 L 404 162 Q 376 140 342 132 Z"
                  fill="rgba(139,124,255,0.34)"
                  stroke={PALETTE.uvBright}
                  strokeWidth="1.2"
                />
                <polyline
                  points="409,158 424,173 468,173"
                  fill="none"
                  stroke={PALETTE.uvBright}
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
                <text
                  x="468"
                  y="185"
                  textAnchor="end"
                  fill="#c4b5fd"
                  fontSize="9"
                  fontWeight="600"
                  fontFamily="var(--font-mono)"
                >
                  {copy.releaseLiner}
                </text>
              </motion.g>

              {/* Step 2 Zone: Autoclave Pressure Waves */}
              <motion.g
                animate={{ opacity: currentStep === 2 ? 1 : 0.35 }}
                transition={{ duration: 0.25 }}
              >
                <path
                  d="M 36 104 Q 24 120 36 136 M 24 98 Q 10 120 24 142"
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 444 104 Q 456 120 444 136 M 456 98 Q 470 120 456 142"
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <rect
                  x="22"
                  y="194"
                  width="174"
                  height="24"
                  rx="4"
                  fill="rgba(52,211,153,0.12)"
                  stroke="rgba(52,211,153,0.42)"
                  strokeWidth="0.9"
                />
                <text
                  x="109"
                  y="209.5"
                  textAnchor="middle"
                  fill="#6ee7b7"
                  fontSize="9.2"
                  fontWeight="600"
                  fontFamily="var(--font-mono)"
                >
                  {copy.autoclaveLabel} · 0.5 MPa
                </text>
              </motion.g>

              {/* Step 3 Zone: ±2 μm Thickness Gauge & AOI Scan */}
              <motion.g
                animate={{ opacity: currentStep === 3 ? 1 : 0.45 }}
                transition={{ duration: 0.25 }}
              >
                <line
                  x1="120"
                  y1="106"
                  x2="120"
                  y2="132"
                  stroke="#f59e0b"
                  strokeWidth="1.6"
                />
                <line x1="115" y1="106" x2="125" y2="106" stroke="#f59e0b" strokeWidth="1.3" />
                <line x1="115" y1="132" x2="125" y2="132" stroke="#f59e0b" strokeWidth="1.3" />
                <rect
                  x="284"
                  y="194"
                  width="174"
                  height="24"
                  rx="4"
                  fill="rgba(245,158,11,0.12)"
                  stroke="rgba(245,158,11,0.45)"
                  strokeWidth="0.9"
                />
                <text
                  x="371"
                  y="209.5"
                  textAnchor="middle"
                  fill="#fcd34d"
                  fontSize="9.2"
                  fontWeight="600"
                  fontFamily="var(--font-mono)"
                  className="tabular-nums"
                >
                  {copy.uniformityLabel}
                </text>
              </motion.g>
            </>
          ) : (
            <>
              {/* Mode === 'ocr': 3D Curved Cover Lens + Dispense Nozzle + 365 nm UV-LED Array */}
              {/* Step 2 Zone: Overhead 365 nm UV-LED Curing Array */}
              <motion.g
                animate={{ opacity: currentStep === 2 ? 1 : 0.36 }}
                transition={{ duration: 0.25 }}
              >
                <rect
                  x="130"
                  y="14"
                  width="220"
                  height="16"
                  rx="3"
                  fill="rgba(139,124,255,0.22)"
                  stroke={PALETTE.uvBright}
                  strokeWidth="1.1"
                />
                <text
                  x="240"
                  y="25"
                  textAnchor="middle"
                  fill="#ddd6fe"
                  fontSize="9"
                  fontWeight="600"
                  fontFamily="var(--font-mono)"
                  className="tabular-nums"
                >
                  {copy.uvCureLamp}
                </text>
                {[160, 200, 280, 320].map((ux) => (
                  <line
                    key={ux}
                    x1={ux}
                    y1={32}
                    x2={ux}
                    y2={84}
                    stroke={PALETTE.uvBright}
                    strokeWidth={currentStep === 2 ? 1.8 : 1.1}
                    strokeDasharray="3 2.5"
                    markerEnd={`url(#${uid}-uv-arrow)`}
                  />
                ))}
              </motion.g>

              {/* Step 0 Zone: Precision Dispense Nozzle */}
              <motion.g
                animate={{ opacity: currentStep === 0 ? 1 : 0.42 }}
                transition={{ duration: 0.25 }}
              >
                <path
                  d="M 232 34 L 248 34 L 244 64 L 236 64 Z"
                  fill="#94a3b8"
                  stroke="#e2e8f0"
                  strokeWidth="0.9"
                />
                <circle cx="240" cy="72" r="3.5" fill={PALETTE.cyan} />
                <text
                  x="258"
                  y="54"
                  fill="#67e8f9"
                  fontSize="9"
                  fontWeight="600"
                  fontFamily="var(--font-mono)"
                >
                  {copy.dispenseNozzle}
                </text>
              </motion.g>

              {/* Curved 3D Cover Lens */}
              <path
                d="M 52 126 Q 64 78 134 78 L 346 78 Q 416 78 428 126 L 408 130 Q 398 96 346 96 L 134 96 Q 82 96 72 130 Z"
                fill="rgba(226,232,240,0.2)"
                stroke="rgba(255,255,255,0.34)"
                strokeWidth="1.1"
              />
              <text
                x="240"
                y="90"
                textAnchor="middle"
                fill={PALETTE.inkOnDark}
                fontSize="9.2"
                fontWeight="600"
                fontFamily="var(--font-mono)"
              >
                {copy.curvedGlass}
              </text>

              {/* High Bezel BM Ink Steps on Curved Cover */}
              <path
                d="M 72 130 Q 80 100 122 97 L 122 109 Q 90 112 84 134 Z"
                fill="#05070b"
                stroke="#475569"
                strokeWidth="0.8"
              />
              <path
                d="M 408 130 Q 400 100 358 97 L 358 109 Q 390 112 396 134 Z"
                fill="#05070b"
                stroke="#475569"
                strokeWidth="0.8"
              />

              {/* Conformal Liquid OCR Resin Filling Ink-Step Corners & Curved Cavity */}
              <motion.path
                animate={{ opacity: currentStep === 1 || currentStep === 3 ? 1 : 0.85 }}
                d="M 84 134 Q 92 110 122 109 L 122 97 L 358 97 L 358 109 Q 388 110 396 134 L 396 146 L 84 146 Z"
                fill={`url(#${uid}-ocr-resin)`}
                stroke={PALETTE.cyan}
                strokeWidth={currentStep === 1 ? 1.8 : 1.1}
              />
              <text
                x="240"
                y="128"
                textAnchor="middle"
                fill="#ecfeff"
                fontSize="9.5"
                fontWeight="600"
                fontFamily="var(--font-mono)"
              >
                OCR Resin · {copy.gapFillLabel}
              </text>

              {/* Flow Vectors during Step 1 */}
              <motion.g
                animate={{ opacity: currentStep === 1 ? 1 : 0.3 }}
                transition={{ duration: 0.25 }}
              >
                <line
                  x1="215"
                  y1="114"
                  x2="145"
                  y2="114"
                  stroke="#a5f3fc"
                  strokeWidth="1.4"
                  markerEnd={`url(#${uid}-force-arrow)`}
                />
                <line
                  x1="265"
                  y1="114"
                  x2="335"
                  y2="114"
                  stroke="#a5f3fc"
                  strokeWidth="1.4"
                  markerEnd={`url(#${uid}-force-arrow)`}
                />
              </motion.g>

              {/* Curved Display Panel Base */}
              <path
                d="M 74 146 L 406 146 L 406 178 L 74 178 Z"
                fill={PALETTE.obsidianElevated}
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1"
              />
              <text
                x="240"
                y="165"
                textAnchor="middle"
                fill="#cbd5e1"
                fontSize="9.5"
                fontFamily="var(--font-mono)"
              >
                {messages.diagrams.fresnel.panelShort} (100–350 μm OCR)
              </text>

              {/* BM Ink Step Callout (unoccluded outside left panel edge) */}
              <polyline
                points="82,126 42,126 42,182"
                fill="none"
                stroke={PALETTE.inkMutedOnDark}
                strokeWidth="0.9"
                strokeDasharray="2 2"
              />
              <circle cx="82" cy="126" r="2" fill={PALETTE.inkMutedOnDark} />
              <text
                x="18"
                y="194"
                fill="#cbd5e1"
                fontSize="8.8"
                fontFamily="var(--font-mono)"
              >
                {copy.inkStepLabel}
              </text>

              {/* Step 3 Reliability Callout */}
              <motion.g
                animate={{ opacity: currentStep === 3 ? 1 : 0.45 }}
                transition={{ duration: 0.25 }}
              >
                <rect
                  x="130"
                  y="196"
                  width="220"
                  height="24"
                  rx="4"
                  fill="rgba(0,180,216,0.14)"
                  stroke="rgba(0,180,216,0.48)"
                  strokeWidth="0.9"
                />
                <text
                  x="240"
                  y="211.5"
                  textAnchor="middle"
                  fill="#67e8f9"
                  fontSize="9.2"
                  fontWeight="600"
                  fontFamily="var(--font-mono)"
                >
                  {copy.gapFillLabel} · ΔYI &lt; 0.5
                </text>
              </motion.g>
            </>
          )}

          {/* Bottom Guidance Caption Inside SVG */}
          <text
            x="240"
            y="252"
            textAnchor="middle"
            fill={PALETTE.inkMutedOnDark}
            fontSize="8.8"
            fontFamily="var(--font-mono)"
          >
            {copy.stepHint}
          </text>
        </svg>
      </div>

      {/* Interactive 4-Pill Process Step Bar */}
      <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {steps.map((step, idx) => {
          const isActive = idx === currentStep;
          return (
            <button
              key={`${mode}-pill-${step.step}-${idx}`}
              type="button"
              aria-pressed={isActive}
              onClick={() => handleSelect(idx)}
              className={`btn-tactile flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-2 text-left transition-colors ${
                isActive
                  ? 'border-teal bg-teal/[0.09] text-ink'
                  : 'border-rule-subtle bg-silica/65 text-ink-muted hover:border-teal/40 hover:text-ink'
              }`}
            >
              <span
                className={`font-mono text-[10px] font-bold tabular-nums ${
                  isActive ? 'text-teal' : 'text-ink-muted'
                }`}
              >
                {String(step.step).padStart(2, '0')}
              </span>
              <span className="truncate text-[11px] font-semibold">{step.title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
