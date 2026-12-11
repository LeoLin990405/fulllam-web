/**
 * Single source of truth for colours that cannot go through Tailwind utilities:
 * Chart.js series, inline SVG fills/strokes and canvas drawing.
 *
 * Tailwind-facing colours live as `--color-*` tokens in `globals.css` (`@theme`),
 * which generate utilities such as `text-ink` or `border-rule`. The two lists must
 * stay in sync — the values below mirror those tokens.
 */
export const PALETTE = {
  obsidian: '#090c12',
  obsidianElevated: '#111622',
  silica: '#f4f5f2',
  crown: '#ffffff',
  ink: '#0b0f17',
  inkMuted: '#4a5260',
  inkOnDark: '#f4f6f9',
  inkMutedOnDark: '#9ba4b5',
  rule: '#dce0d9',
  ruleSubtle: '#e2e5df',
  teal: '#0e7490',
  cyan: '#00b4d8',
  uv: '#6d5ef6',
  uvBright: '#8b7cff',
} as const;

export type PaletteKey = keyof typeof PALETTE;
