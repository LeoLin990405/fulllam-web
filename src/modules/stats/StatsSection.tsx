import { useEffect, useRef, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useSiteData } from '../../store/SiteDataContext';
import type { Locale, StatItem } from '../../types/siteData';
import { EditableText } from '../../components/common/EditableText';
import { OpticalReveal } from '../../components/common/MotionPrimitives';

const STATS_HEADER_BY_LOCALE: Record<
  Locale,
  { tag: string; title: string; subtitle: string }
> = {
  'zh-CN': {
    tag: 'Precision Metrics',
    title: '全贴合量化光学表现',
    subtitle: '实验室分光光度测试与产线百级洁净室可靠性验证的关键核心指标。',
  },
  en: {
    tag: 'Precision Metrics',
    title: 'Quantified Optical Performance',
    subtitle:
      'Key laboratory spectrophotometer benchmarks and Class-100 cleanroom reliability verification metrics.',
  },
  ja: {
    tag: 'Precision Metrics',
    title: '定量化された光学パフォーマンス',
    subtitle:
      '分光光度計によるラボ評価およびクラス100クリーンルームでの信頼性検証に基づく主要指標。',
  },
};

function AnimatedStatValue({
  target,
  active,
}: {
  target: number;
  active: boolean;
}) {
  const [display, setDisplay] = useState(0);
  const hasCompletedInitialRef = useRef(false);

  useEffect(() => {
    if (!active) return;

    if (hasCompletedInitialRef.current) {
      setDisplay(target);
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      hasCompletedInitialRef.current = true;
      setDisplay(target);
      return;
    }

    const duration = 850;
    const startTime = performance.now();
    let frameId = 0;

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextVal = Math.round(target * eased);
      setDisplay(nextVal);
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        hasCompletedInitialRef.current = true;
        setDisplay(target);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [active, target]);

  return <span>{active ? display : 0}</span>;
}

export function StatsSection() {
  const { locale, messages, data, editMode, updateSection, showToast } = useSiteData();
  const { stats } = data;
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);

  const headerCopy = STATS_HEADER_BY_LOCALE[locale];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHasEntered(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleUpdateStat = (id: string, patch: Partial<StatItem>) => {
    updateSection(
      'stats',
      stats.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const handleDeleteStat = (id: string) => {
    if (stats.length <= 1) return;
    updateSection(
      'stats',
      stats.filter((item) => item.id !== id)
    );
    showToast(messages.stats.toastDeleted);
  };

  const handleAddStat = () => {
    const newStat: StatItem = {
      id: `stat-${Date.now()}`,
      value: 95,
      suffix: '%',
      label: messages.stats.defaultNewLabel,
      note: messages.stats.defaultNewNote,
    };
    updateSection('stats', [...stats, newStat]);
    showToast(messages.stats.toastAdded);
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.08] bg-obsidian py-16 text-ink-on-dark obsidian-grid-bg sm:py-20"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <OpticalReveal>
          <header className="mb-10 border-t border-hairline-on-dark pt-6">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="font-mono text-xs font-medium tracking-wider tabular-nums text-ink-muted-on-dark">
                05
              </span>
              <span aria-hidden="true" className="h-3 w-px bg-white/15" />
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-cyan">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-cyan" />
                {headerCopy.tag}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end lg:gap-8">
              <h2 className="font-display text-2xl font-bold leading-[1.1] tracking-[-0.028em] text-ink-on-dark sm:text-3xl lg:col-span-7">
                {headerCopy.title}
              </h2>
              <p className="max-w-[54ch] text-sm leading-relaxed text-ink-muted-on-dark lg:col-span-5">
                {headerCopy.subtitle}
              </p>
            </div>
          </header>

          <div
            className={`grid grid-cols-1 divide-y divide-white/[0.09] border-y border-hairline-on-dark md:divide-y-0 md:divide-x ${
              stats.length >= 4
                ? 'md:grid-cols-4'
                : stats.length === 3
                  ? 'md:grid-cols-3'
                  : stats.length === 2
                    ? 'md:grid-cols-2'
                    : 'md:grid-cols-1'
            }`}
          >
            {stats.map((stat, index) => (
              <div
                key={stat.id}
                className="relative flex min-w-0 flex-col py-7 transition-colors hover:bg-white/[0.02] md:px-6 md:first:pl-0 md:last:pr-0"
              >
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold tracking-widest tabular-nums text-ink-muted-on-dark">
                    CH-{String(index + 1).padStart(2, '0')}
                  </span>

                  {editMode && stats.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleDeleteStat(stat.id)}
                      aria-label={`${messages.stats.deleteTitle}: ${stat.label}`}
                      title={messages.stats.deleteTitle}
                      className="rounded p-1.5 text-ink-muted-on-dark transition-colors hover:bg-rose-500/20 hover:text-rose-300 focus-visible:ring-2 focus-visible:ring-rose-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <div className="flex items-baseline gap-1 font-display text-4xl font-bold tracking-tight tabular-nums text-ink-on-dark sm:text-5xl">
                  {editMode ? (
                    <input
                      type="number"
                      value={Number.isFinite(stat.value) ? stat.value : 0}
                      aria-label={`${messages.common.editableAria}: ${stat.label}`}
                      onChange={(e) => {
                        const parsed = Number(e.target.value);
                        handleUpdateStat(stat.id, {
                          value: Number.isFinite(parsed) ? parsed : 0,
                        });
                      }}
                      className="w-24 rounded border border-cyan/50 bg-obsidian-elevated px-2 py-0.5 font-mono text-3xl font-bold tabular-nums text-ink-on-dark focus:border-cyan focus-visible:ring-2 focus-visible:ring-cyan"
                    />
                  ) : (
                    <AnimatedStatValue target={stat.value} active={hasEntered} />
                  )}

                  <EditableText
                    as="span"
                    value={stat.suffix}
                    allowEmpty
                    onChange={(val) => handleUpdateStat(stat.id, { suffix: val })}
                    className="font-mono text-2xl font-bold tabular-nums text-cyan hover:!bg-white/10"
                    ariaLabel={messages.common.editableAria}
                  />
                </div>

                <EditableText
                  as="h3"
                  value={stat.label}
                  onChange={(val) => handleUpdateStat(stat.id, { label: val })}
                  className="mt-3 text-base font-semibold text-ink-on-dark hover:!bg-white/10"
                  ariaLabel={messages.common.editableAria}
                />

                <EditableText
                  as="p"
                  multiline
                  value={stat.note}
                  onChange={(val) => handleUpdateStat(stat.id, { note: val })}
                  className="mt-1.5 text-xs leading-relaxed text-ink-muted-on-dark hover:!bg-white/10"
                  ariaLabel={messages.common.editMultiAria}
                />
              </div>
            ))}
          </div>

          {editMode && (
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={handleAddStat}
                className="btn-tactile inline-flex items-center gap-1.5 rounded-lg border border-dashed border-cyan/50 bg-obsidian-elevated px-4 py-2 text-xs font-semibold text-cyan transition-colors hover:border-cyan hover:bg-cyan/10 focus-visible:ring-2 focus-visible:ring-cyan"
              >
                <Plus className="h-4 w-4" />
                <span>+ {messages.stats.addButton}</span>
              </button>
            </div>
          )}
        </OpticalReveal>
      </div>
    </section>
  );
}
