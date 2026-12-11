import { useId } from 'react';
import { useSiteData } from '../../store/SiteDataContext';
import { PALETTE } from '../../styles/palette';

export interface BondingConfigMiniDiagramProps {
  variant: string;
}

function normalizeVariant(variant: string): '01' | '02' | '03' {
  const clean = variant.trim().toLowerCase();
  if (clean === '02' || clean === '2' || clean.includes('module') || clean.includes('display')) {
    return '02';
  }
  if (clean === '03' || clean === '3' || clean.includes('curved') || clean.includes('cockpit')) {
    return '03';
  }
  return '01';
}

/**
 * Miniature architectural SVG cross-sections for the 3 core bonding configurations:
 * 01 Ultra-thin UV-Cut film, 02 Ink-step gap-filling OCA, 03 3D curved conformal OCR.
 */
export function BondingConfigMiniDiagram({ variant }: BondingConfigMiniDiagramProps) {
  const { messages } = useSiteData();
  const copy = messages.diagrams.bondingMini;
  const uid = useId().replace(/:/g, '');
  const kind = normalizeVariant(variant);

  const ariaLabel =
    kind === '01' ? copy.c1Label : kind === '02' ? copy.c2Label : copy.c3Label;

  return (
    <div className="my-3 overflow-hidden rounded-lg border border-rule bg-[#0d121c] p-1.5">
      <svg
        viewBox="0 0 260 68"
        role="img"
        aria-label={ariaLabel}
        className="h-auto w-full select-none"
      >
        <defs>
          <marker
            id={`${uid}-uv`}
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="4.5"
            markerHeight="4.5"
            orient="auto"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={PALETTE.uvBright} />
          </marker>
          <marker
            id={`${uid}-vis`}
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="4.5"
            markerHeight="4.5"
            orient="auto"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={PALETTE.cyan} />
          </marker>
        </defs>

        <rect x="0" y="0" width="260" height="68" fill="#0d121c" />

        {kind === '01' && (
          <>
            {/* Cover Glass */}
            <rect
              x="16"
              y="18"
              width="228"
              height="11"
              rx="1.5"
              fill="rgba(226,232,240,0.2)"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="0.8"
            />
            {/* 25 μm UV-Cut OCA Film */}
            <rect
              x="16"
              y="29"
              width="228"
              height="9"
              fill="rgba(139,124,255,0.38)"
              stroke={PALETTE.uvBright}
              strokeWidth="0.9"
            />
            {/* ITO Sensor */}
            <rect
              x="16"
              y="38"
              width="228"
              height="12"
              rx="1.5"
              fill={PALETTE.obsidianElevated}
              stroke="rgba(0,180,216,0.35)"
              strokeWidth="0.8"
            />

            {/* Blocked 380nm UV Ray */}
            <line
              x1="62"
              y1="4"
              x2="72"
              y2="32"
              stroke={PALETTE.uvBright}
              strokeWidth="1.5"
              markerEnd={`url(#${uid}-uv)`}
            />
            <circle cx="72" cy="33" r="3" fill="#c4b5fd" />

            {/* Clear 550nm Visible Ray */}
            <line
              x1="108"
              y1="4"
              x2="120"
              y2="49"
              stroke={PALETTE.cyan}
              strokeWidth="1.5"
              markerEnd={`url(#${uid}-vis)`}
            />

            <text
              x="244"
              y="62"
              textAnchor="end"
              fill="#cbd5e1"
              fontSize="8.5"
              fontFamily="var(--font-mono)"
              className="tabular-nums"
            >
              {copy.c1Label}
            </text>
          </>
        )}

        {kind === '02' && (
          <>
            {/* Cover Glass */}
            <rect
              x="16"
              y="10"
              width="228"
              height="10"
              rx="1.5"
              fill="rgba(226,232,240,0.2)"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="0.8"
            />
            {/* Thick Black BM Ink Steps */}
            <rect x="16" y="20" width="40" height="8" fill="#05070b" stroke="#475569" strokeWidth="0.7" />
            <rect x="204" y="20" width="40" height="8" fill="#05070b" stroke="#475569" strokeWidth="0.7" />
            {/* Viscoelastic Gap-Filling OCA Conforming Around 90-deg Ink Steps */}
            <path
              d="M 16 28 L 56 28 L 56 20 L 204 20 L 204 28 L 244 28 L 244 38 L 16 38 Z"
              fill="rgba(0,180,216,0.42)"
              stroke={PALETTE.cyan}
              strokeWidth="0.9"
            />
            {/* Display Panel */}
            <rect
              x="16"
              y="38"
              width="228"
              height="13"
              rx="1.5"
              fill={PALETTE.obsidianElevated}
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="0.8"
            />
            <text
              x="244"
              y="62"
              textAnchor="end"
              fill="#67e8f9"
              fontSize="8.5"
              fontFamily="var(--font-mono)"
            >
              {copy.c2Label}
            </text>
          </>
        )}

        {kind === '03' && (
          <>
            {/* Curved 3D Cover Lens */}
            <path
              d="M 16 32 Q 26 11 72 11 L 188 11 Q 234 11 244 32 L 234 35 Q 226 19 188 19 L 72 19 Q 34 19 26 35 Z"
              fill="rgba(226,232,240,0.22)"
              stroke="rgba(255,255,255,0.32)"
              strokeWidth="0.9"
            />
            {/* Conformal OCR Resin */}
            <path
              d="M 26 35 Q 34 19 72 19 L 188 19 Q 226 19 234 35 L 234 42 Q 226 27 188 27 L 72 27 Q 34 27 26 42 Z"
              fill="rgba(0,180,216,0.48)"
              stroke={PALETTE.cyan}
              strokeWidth="0.9"
            />
            {/* Curved OLED Substrate */}
            <path
              d="M 26 42 Q 34 27 72 27 L 188 27 Q 226 27 234 42 L 234 51 Q 226 37 188 37 L 72 37 Q 34 37 26 51 Z"
              fill={PALETTE.obsidianElevated}
              stroke="rgba(139,124,255,0.45)"
              strokeWidth="0.9"
            />
            <text
              x="244"
              y="62"
              textAnchor="end"
              fill="#c4b5fd"
              fontSize="8.5"
              fontFamily="var(--font-mono)"
            >
              {copy.c3Label}
            </text>
          </>
        )}
      </svg>
    </div>
  );
}
