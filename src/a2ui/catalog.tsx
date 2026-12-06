import type { ReactNode } from 'react';
import { AlertTriangle, ArrowUpRight, CheckCircle2, Info } from 'lucide-react';
import type { A2UIComponentNode, A2UIUserAction } from './schema';

function isPointerObject(val: unknown): val is { path: string } {
  return (
    typeof val === 'object' &&
    val !== null &&
    !Array.isArray(val) &&
    typeof (val as { path?: unknown }).path === 'string'
  );
}

/**
 * Resolves literal primitives or JSON-pointer `{ path: '/a/b' }` bindings against `dataModel`.
 */
export function resolveValue(val: unknown, dataModel: Record<string, unknown>): unknown {
  if (!isPointerObject(val)) {
    return val;
  }

  const rawPath = val.path.trim();
  if (!rawPath) return undefined;

  const normalized = rawPath.startsWith('/') ? rawPath.slice(1) : rawPath;
  if (!normalized) return dataModel;

  const segments = normalized.split('/');
  let current: unknown = dataModel;

  for (const rawSeg of segments) {
    if (current === null || current === undefined) {
      return undefined;
    }
    const seg = rawSeg.replace(/~1/g, '/').replace(/~0/g, '~');
    if (Array.isArray(current)) {
      const idx = Number.parseInt(seg, 10);
      if (!Number.isInteger(idx) || idx < 0 || idx >= current.length) {
        return undefined;
      }
      current = current[idx];
    } else if (typeof current === 'object') {
      current = (current as Record<string, unknown>)[seg];
    } else {
      return undefined;
    }
  }

  return current;
}

function resolveText(val: unknown, dataModel: Record<string, unknown>, fallback = ''): string {
  const resolved = resolveValue(val, dataModel);
  if (resolved === null || resolved === undefined) return fallback;
  if (typeof resolved === 'string' || typeof resolved === 'number' || typeof resolved === 'boolean') {
    return String(resolved);
  }
  return fallback;
}

function resolveContextObject(
  context: unknown,
  dataModel: Record<string, unknown>
): Record<string, unknown> | undefined {
  if (typeof context !== 'object' || context === null || Array.isArray(context)) {
    return undefined;
  }
  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(context as Record<string, unknown>)) {
    result[key] = resolveValue(value, dataModel);
  }
  return result;
}

export interface RenderWidgetContext {
  surfaceId: string;
  dataModel: Record<string, unknown>;
  children: ReactNode[];
  onUserAction?: (action: A2UIUserAction) => void;
}

const GAP_CLASS_MAP: Record<string, string> = {
  sm: 'gap-2.5',
  md: 'gap-4',
  lg: 'gap-6',
};

const BADGE_TONE_MAP: Record<string, string> = {
  blue: 'border-[#0e7490]/25 bg-[#0e7490]/[0.07] text-[#0e7490]',
  cyan: 'border-[#0e7490]/30 bg-[#00b4d8]/10 text-[#0e7490]',
  uv: 'border-[#6d5ef6]/25 bg-[#6d5ef6]/[0.08] text-[#6d5ef6]',
  emerald: 'border-emerald-700/20 bg-emerald-500/[0.08] text-emerald-800',
  amber: 'border-amber-700/20 bg-amber-500/[0.08] text-amber-900',
  slate: 'border-[#dce0d9] bg-[#f4f5f2] text-[#0b0f17]',
};

const METRIC_TONE_MAP: Record<string, string> = {
  blue: 'border-[#0e7490]/25 bg-[#0e7490]/[0.04] text-[#0e7490]',
  cyan: 'border-[#0e7490]/25 bg-[#00b4d8]/[0.06] text-[#0e7490]',
  uv: 'border-[#6d5ef6]/25 bg-[#6d5ef6]/[0.05] text-[#6d5ef6]',
  emerald: 'border-emerald-700/20 bg-emerald-500/[0.05] text-emerald-800',
  amber: 'border-amber-700/20 bg-amber-500/[0.05] text-amber-800',
  slate: 'border-[#dce0d9] bg-[#f4f5f2] text-[#0b0f17]',
};

const CALLOUT_TONE_MAP: Record<
  string,
  { container: string; icon: string; title: string; body: string; Icon: typeof Info }
> = {
  info: {
    container: 'border-[#0e7490]/25 bg-[#0e7490]/[0.05]',
    icon: 'text-[#0e7490]',
    title: 'text-[#0b0f17]',
    body: 'text-[#4a5260]',
    Icon: Info,
  },
  uv: {
    container: 'border-[#6d5ef6]/25 bg-[#6d5ef6]/[0.06]',
    icon: 'text-[#6d5ef6]',
    title: 'text-[#0b0f17]',
    body: 'text-[#4a5260]',
    Icon: Info,
  },
  success: {
    container: 'border-emerald-700/20 bg-emerald-500/[0.06]',
    icon: 'text-emerald-700',
    title: 'text-[#0b0f17]',
    body: 'text-[#4a5260]',
    Icon: CheckCircle2,
  },
  warning: {
    container: 'border-amber-700/20 bg-amber-500/[0.07]',
    icon: 'text-amber-700',
    title: 'text-[#0b0f17]',
    body: 'text-[#4a5260]',
    Icon: AlertTriangle,
  },
};

const GRID_COL_MAP: Record<number, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
};

export function renderCatalogWidget(
  node: A2UIComponentNode,
  ctx: RenderWidgetContext
): ReactNode {
  const props = node.props ?? {};
  const { surfaceId, dataModel, children, onUserAction } = ctx;

  switch (node.type) {
    case 'Stack': {
      const direction = resolveText(props.direction, dataModel, 'vertical');
      const gapKey = resolveText(props.gap, dataModel, 'md');
      const wrap = Boolean(resolveValue(props.wrap, dataModel));
      const gapClass = GAP_CLASS_MAP[gapKey] ?? GAP_CLASS_MAP.md;

      if (direction === 'horizontal') {
        return (
          <div
            className={`flex flex-row items-center ${wrap ? 'flex-wrap' : ''} ${gapClass}`}
          >
            {children}
          </div>
        );
      }
      return <div className={`flex flex-col ${gapClass}`}>{children}</div>;
    }

    case 'Grid': {
      const rawCols = Number(resolveValue(props.columns, dataModel) ?? 2);
      const cols = Math.min(4, Math.max(1, Number.isFinite(rawCols) ? rawCols : 2));
      const gapKey = resolveText(props.gap, dataModel, 'md');
      const gapClass = GAP_CLASS_MAP[gapKey] ?? GAP_CLASS_MAP.md;
      return <div className={`grid ${GRID_COL_MAP[cols] ?? GRID_COL_MAP[2]} ${gapClass}`}>{children}</div>;
    }

    case 'Card': {
      const title = resolveText(props.title, dataModel);
      const subtitle = resolveText(props.subtitle, dataModel);
      const variant = resolveText(props.variant, dataModel, 'default');
      const variantClass =
        variant === 'optical'
          ? 'border-[#dce0d9] bg-gradient-to-br from-white via-[#f4f5f2]/70 to-[#0e7490]/[0.04]'
          : variant === 'elevated'
            ? 'border-[#dce0d9] bg-white shadow-sm'
            : 'border-[#dce0d9] bg-white';

      return (
        <div className={`rounded-xl border p-4 sm:p-5 ${variantClass}`}>
          {(title || subtitle) && (
            <div className="mb-3 space-y-0.5">
              {title && (
                <h4 className="font-display text-base font-semibold tracking-tight text-[#0b0f17]">
                  {title}
                </h4>
              )}
              {subtitle && <p className="text-xs leading-relaxed text-[#4a5260]">{subtitle}</p>}
            </div>
          )}
          {children}
        </div>
      );
    }

    case 'Heading': {
      const text = resolveText(props.text, dataModel);
      const level = Number(resolveValue(props.level, dataModel) ?? 3);
      if (level === 1) {
        return (
          <h1 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#0b0f17]">
            {text}
          </h1>
        );
      }
      if (level === 2) {
        return (
          <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-[#0b0f17]">
            {text}
          </h2>
        );
      }
      if (level === 4) {
        return <h4 className="font-display text-sm font-semibold text-[#0b0f17]">{text}</h4>;
      }
      return <h3 className="font-display text-lg font-semibold text-[#0b0f17]">{text}</h3>;
    }

    case 'Text': {
      const text = resolveText(props.text, dataModel);
      const tone = resolveText(props.tone, dataModel, 'default');
      const size = resolveText(props.size, dataModel, 'sm');
      const sizeClass =
        size === 'xs' ? 'text-xs' : size === 'base' ? 'text-base' : 'text-sm';
      const toneClass =
        tone === 'mono'
          ? 'font-mono text-[#0b0f17] tabular-nums'
          : tone === 'muted'
            ? 'text-[#4a5260]'
            : 'text-[#0b0f17]/90';

      return <p className={`leading-relaxed ${sizeClass} ${toneClass}`}>{text}</p>;
    }

    case 'MetricTile': {
      const label = resolveText(props.label, dataModel);
      const value = resolveText(props.value, dataModel, '—');
      const unit = resolveText(props.unit, dataModel);
      const note = resolveText(props.note, dataModel);
      const tone = resolveText(props.tone, dataModel, 'blue');
      const toneClass = METRIC_TONE_MAP[tone] ?? METRIC_TONE_MAP.blue;

      return (
        <div className={`rounded-xl border p-3.5 ${toneClass}`}>
          <p className="font-mono text-[11px] font-medium tracking-wide text-[#4a5260] uppercase">
            {label}
          </p>
          <div className="mt-1.5 flex items-baseline gap-1">
            <span className="font-mono text-xl font-semibold tabular-nums">{value}</span>
            {unit && <span className="font-mono text-xs text-[#4a5260]">{unit}</span>}
          </div>
          {note && <p className="mt-1 text-xs text-[#4a5260]">{note}</p>}
        </div>
      );
    }

    case 'Badge': {
      const label = resolveText(props.label, dataModel);
      const tone = resolveText(props.tone, dataModel, 'blue');
      const toneClass = BADGE_TONE_MAP[tone] ?? BADGE_TONE_MAP.blue;
      return (
        <span
          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${toneClass}`}
        >
          {label}
        </span>
      );
    }

    case 'KeyValueList': {
      const rawItems = resolveValue(props.items, dataModel);
      const items = Array.isArray(rawItems) ? rawItems : [];
      return (
        <dl className="divide-y divide-[#e2e5df] rounded-xl border border-[#dce0d9] bg-[#f4f5f2]/65">
          {items.map((entry, idx) => {
            const item =
              typeof entry === 'object' && entry !== null ? (entry as Record<string, unknown>) : {};
            const label = resolveText(item.label, dataModel);
            const value = resolveText(item.value, dataModel, '—');
            const mono = Boolean(resolveValue(item.mono, dataModel));
            return (
              <div
                key={`${node.id}-kv-${idx}`}
                className="flex flex-col gap-1 px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <dt className="text-xs font-medium text-[#4a5260]">{label}</dt>
                <dd
                  className={`text-xs font-semibold text-[#0b0f17] ${
                    mono ? 'font-mono tabular-nums' : ''
                  }`}
                >
                  {value}
                </dd>
              </div>
            );
          })}
        </dl>
      );
    }

    case 'Divider': {
      const label = resolveText(props.label, dataModel);
      if (!label) {
        return <hr className="border-t border-[#dce0d9]" />;
      }
      return (
        <div className="flex items-center gap-3">
          <span className="h-px flex-1 bg-[#dce0d9]" />
          <span className="font-mono text-[11px] font-medium tracking-wider text-[#4a5260] uppercase">
            {label}
          </span>
          <span className="h-px flex-1 bg-[#dce0d9]" />
        </div>
      );
    }

    case 'Callout': {
      const title = resolveText(props.title, dataModel);
      const body = resolveText(props.body, dataModel);
      const tone = resolveText(props.tone, dataModel, 'info');
      const spec = CALLOUT_TONE_MAP[tone] ?? CALLOUT_TONE_MAP.info;
      const Icon = spec.Icon;
      return (
        <div className={`flex items-start gap-3 rounded-xl border p-3.5 ${spec.container}`}>
          <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${spec.icon}`} aria-hidden="true" />
          <div className="space-y-1">
            {title && <p className={`text-xs font-semibold ${spec.title}`}>{title}</p>}
            {body && <p className={`text-xs leading-relaxed ${spec.body}`}>{body}</p>}
          </div>
        </div>
      );
    }

    case 'ActionButton': {
      const label = resolveText(props.label, dataModel, 'Action');
      const actionName = resolveText(props.actionName ?? props.name, dataModel, 'action');
      const variant = resolveText(props.variant, dataModel, 'primary');
      const resolvedContext = resolveContextObject(props.context, dataModel);

      const variantClass =
        variant === 'secondary'
          ? 'border border-[#dce0d9] bg-white text-[#0b0f17] hover:border-[#0e7490]/50 hover:bg-[#f4f5f2] hover:text-[#0e7490] active:scale-[0.97]'
          : variant === 'ghost'
            ? 'border border-transparent bg-[#f4f5f2] text-[#0b0f17] hover:bg-[#e2e5df] active:scale-[0.97]'
            : 'border border-[#0b0f17] bg-[#0b0f17] text-[#f4f6f9] hover:bg-[#111622] active:scale-[0.97]';

      return (
        <button
          type="button"
          onClick={() =>
            onUserAction?.({
              surfaceId,
              componentId: node.id,
              name: actionName,
              context: resolvedContext,
            })
          }
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-[background-color,border-color,color,transform] duration-150 ${variantClass}`}
        >
          <span>{label}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      );
    }
  }
}
