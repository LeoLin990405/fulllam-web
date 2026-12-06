# FullLam Design System — Obsidian & Optical Silica

Architectural design specification for the **FullLam Optical Bonding & UV-Cut Spectrum Workbench**. The visual language bridges a **dark cleanroom optical bench (`Obsidian`)** and **high-precision optical crown glass / silica technical datasheets (`Optical Silica`)**, avoiding generic SaaS cobalt-blue defaults in favor of physical light, refractive clarity, and Swiss editorial structure.

---

## 1. Color Roles (Hex + OKLCH)

### Dark Obsidian Optical Bench
Reserved for high-precision instrument environments (Hero stack explorer, Navigation header, Spectrum workbench, Footer).

| Token | Role | Hex / RGBA | OKLCH | Usage |
| :--- | :--- | :--- | :--- | :--- |
| `--bg-obsidian` | Primary dark canvas | `#090c12` | `oklch(0.153 0.015 262)` | Obsidian optical bench background |
| `--bg-obsidian-elevated` | Elevated bench surface | `#111622` | `oklch(0.201 0.021 262)` | Cards, instrument panels, interactive layers |
| `--border-obsidian-hairline` | Dark hairline border | `rgba(255, 255, 255, 0.09)` | `oklch(1 0 0 / 9%)` | 1px structural dividers & instrument frames |
| `--ink-obsidian-primary` | Primary light ink | `#f4f6f9` | `oklch(0.971 0.004 248)` | Display headings, primary copy, dark-surface CTA fill |
| `--ink-obsidian-secondary` | Secondary slate ink | `#9ba4b5` | `oklch(0.714 0.024 259)` | Subtitles, technical specs, axis metadata |

### Light Optical Silica Paper
Reserved for scannable engineering specifications, benefits, applications, product matrices, and contact forms.

| Token | Role | Hex | OKLCH | Usage |
| :--- | :--- | :--- | :--- | :--- |
| `--bg-silica` | Primary light canvas | `#f4f5f2` | `oklch(0.967 0.004 110)` | Warm mineral silica paper canvas |
| `--bg-crown` | Elevated crown-glass card | `#ffffff` | `oklch(1 0 0)` | Clean crown-glass cards, tables, modals |
| `--border-silica-hairline` | Primary light rule | `#dce0d9` | `oklch(0.901 0.008 118)` | Card frames, section top rules |
| `--border-silica-subtle` | Secondary light divider | `#e2e5df` | `oklch(0.917 0.007 115)` | Table rows, key-value dividers |
| `--ink-obsidian` | Primary dark ink | `#0b0f17` | `oklch(0.165 0.018 262)` | Headings, key specs, light-surface CTA fill |
| `--ink-muted` | Secondary editorial ink | `#4a5260` | `oklch(0.433 0.023 259)` | Body copy, subtitles, captions |

### High-Contrast Monochromatic CTAs
Primary actions use crisp polarity inversion rather than saturated blue buttons:
- **On Dark Obsidian (`#090c12` / `#111622`)**: `#f4f6f9` fill with `#090c12` ink, tactile `active:scale-[0.97]` press.
- **On Light Silica / Crown (`#f4f5f2` / `#ffffff`)**: `#0b0f17` fill with `#f4f6f9` ink, hover `#111622`, tactile `active:scale-[0.97]` press.

### Rare Physical Spectral Accents
Used sparingly as optical signal markers — never as full-bleed background wallpaper:

| Token | Role | Hex | OKLCH | Usage |
| :--- | :--- | :--- | :--- | :--- |
| `--accent-cyan` | Optical Teal-Cyan (dark) | `#00b4d8` | `oklch(0.715 0.143 215)` | Dark-mode indicator dots, `:focus-visible` ring, default spectrum trace |
| `--accent-teal` | Optical Teal (light, WCAG AA+) | `#0e7490` | `oklch(0.517 0.096 213)` | Light-mode indicator dots, active edit outlines, links & selected states |
| `--accent-uv` | UV-Violet (380–400 nm) | `#6d5ef6` | `oklch(0.562 0.214 277)` | Strictly reserved for UV 380–400 nm cut-off shielding & scroll progress accent |
| `--accent-uv-bright` | UV-Violet (dark highlight) | `#8b7cff` | `oklch(0.648 0.193 280)` | UV shielding markers on `#090c12` / `#111622` dark backgrounds |

---

## 2. Typography Scale & Font Stack

| Role | Font Family | Weights | Sizing & Tracking |
| :--- | :--- | :--- | :--- |
| **Display** (`--font-display`) | `"Space Grotesk", "Noto Sans SC", "Noto Sans JP", sans-serif` | `500`, `600`, `700` | Section titles: `text-3xl sm:text-4xl lg:text-[2.6rem] leading-[1.08] tracking-[-0.028em]`, `text-wrap: balance` |
| **Sans Body** (`--font-sans`) | `"DM Sans", "Noto Sans SC", "Noto Sans JP", -apple-system, sans-serif` | `400`, `500`, `600` | Subtitles constrained to `max-w-[54ch]`, `leading-relaxed` |
| **Monospace / Telemetry** (`--font-mono`) | `"JetBrains Mono", ui-monospace, monospace` | `400`, `500`, `600` | Section index (`01`, `02`), wavelengths (`nm`), thickness (`μm`), refractive index (`n`), paired with `.tabular-nums` |

---

## 3. Dark / Light Surface Polarity Map

Alternating surface polarity creates visual cadence across the landing page and guarantees unambiguous contrast for every component:

1. **Navbar**: `.obsidian-glass` (`rgba(9, 12, 18, 0.84)`, `backdrop-filter: blur(16px)`), `border-b border-white/[0.09]`.
2. **Hero (`#home`)**: `obsidian` (`#090c12`) with `.obsidian-grid-bg` + `.optical-sheen`.
3. **Benefits (`#benefits`)**: `crown` (`#ffffff`) — light high-legibility engineering cards.
4. **Applications (`#applications`)**: `silica` (`#f4f5f2`) — warm mineral stone contrast band.
5. **Product Portfolio (`#products`)**: `crown` (`#ffffff`) — crisp datasheet & specification matrix.
6. **Technology (`#technology`)**: `silica` (`#f4f5f2`) — OCA vs OCR comparison & cleanroom process.
7. **Stats / Spectrum (`#spectrum`)**: `obsidian` (`#090c12`) — dark instrument bench for spectrophotometer curve & KPIs.
8. **Contact (`#contact`)**: `silica` (`#f4f5f2`) — clean form & engineering inquiry sheet.
9. **Footer**: `obsidian` (`#090c12`) — anchored dark terminal band.

`SectionShell` enforces this via `surface?: 'silica' | 'crown' | 'obsidian'`, switching top hairline borders, indicator dot polarity (`#00b4d8` vs `#0e7490`), title ink, and subtitle ink automatically.

---

## 4. Motion Discipline

- **Compositor-Only Primitives**: All scroll reveals (`OpticalReveal`), spring pill indicators (`SpringPillIndicator`), and card lifts (`OpticalSurfaceCard`) animate strictly `transform`, `opacity`, and `scaleX`.
- **Tactile Press**: Primary and secondary interactive buttons apply `.btn-tactile` (`transition: transform 150ms cubic-bezier(0.22, 1, 0.36, 1)` + `active:scale-[0.97]`).
- **Eased Radial Sheen**: `.optical-sheen` uses multi-stop alpha decay down to `0` at `88%` so light dispersion never produces hard circular edges.
- **Reduced Motion**: `prefers-reduced-motion: reduce` disables smooth scroll and respects user OS motion settings.

---

## 5. Anti-Slop Checklist

- [x] **No generic `#2563eb` / `blue-600` SaaS defaults** in CSS tokens, links, buttons, badges, favicons, or default chart traces.
- [x] **No loud rounded-full blue eyebrow pills** above centered headings — every `SectionShell` uses a left-aligned Swiss 12-column editorial header (`border-t` top hairline rule, mono `indexLabel`, 6px optical indicator dot + `tag`, 7-col display title, 5-col `max-w-[54ch]` subtitle).
- [x] **No heavy drop-shadow soup** — structural hierarchy relies on 1px hairline rules (`#dce0d9`, `rgba(255,255,255,0.09)`) and surface polarity shifts.
- [x] **UV-Violet discipline** — `#6d5ef6` / `#8b7cff` appears strictly for UV 380–400 nm cut-off shielding data, never as decorative chrome.
- [x] **Monochromatic CTA contrast** — `#0b0f17` on light, `#f4f6f9` on dark.
- [x] **Tabular numeric alignment** — `.tabular-nums` + `JetBrains Mono` on all spectral, thickness, and metric values.
