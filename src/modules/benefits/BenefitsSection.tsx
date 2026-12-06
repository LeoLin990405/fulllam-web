import { useState } from 'react';
import {
  CheckCircle2,
  Droplets,
  Eye,
  Hand,
  Layers,
  Plus,
  Shield,
  Sparkles,
  Sun,
  Trash2,
  XCircle,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { useSiteData } from '../../store/SiteDataContext';
import type { BenefitItem, ComparisonSide } from '../../types/siteData';
import { EditableText } from '../../components/common/EditableText';
import { OpticalReveal } from '../../components/common/MotionPrimitives';
import { SectionShell } from '../../components/common/SectionShell';
import {
  FresnelAngleToolbar,
  FresnelCrossSectionSvg,
} from '../../components/diagrams/FresnelOpticalComparisonDiagram';

const ICON_MAP: Record<BenefitItem['icon'], LucideIcon> = {
  eye: Eye,
  hand: Hand,
  shield: Shield,
  layers: Layers,
  sun: Sun,
  droplets: Droplets,
  sparkles: Sparkles,
  zap: Zap,
};

export function BenefitsSection() {
  const { messages, data, editMode, updateSection, showToast } = useSiteData();
  const { benefits, comparison } = data;
  const [angleDeg, setAngleDeg] = useState(35);

  const handleUpdateBenefit = (id: string, patch: Partial<BenefitItem>) => {
    updateSection(
      'benefits',
      benefits.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const handleDeleteBenefit = (id: string) => {
    if (benefits.length <= 1) return;
    updateSection(
      'benefits',
      benefits.filter((item) => item.id !== id)
    );
    showToast(messages.benefits.toastDeleted);
  };

  const handleAddBenefit = () => {
    const newItem: BenefitItem = {
      id: `benefit-${Date.now()}`,
      icon: 'sparkles',
      title: messages.benefits.defaultNewTitle,
      metric: messages.benefits.defaultNewMetric,
      description: messages.benefits.defaultNewDesc,
    };
    updateSection('benefits', [...benefits, newItem]);
    showToast(messages.benefits.toastAdded);
  };

  const handleUpdateComparisonSide = (
    sideKey: 'conventional' | 'fullLamination',
    nextSide: ComparisonSide
  ) => {
    updateSection('comparison', {
      ...comparison,
      [sideKey]: nextSide,
    });
  };

  const handleUpdatePoint = (
    sideKey: 'conventional' | 'fullLamination',
    idx: number,
    value: string
  ) => {
    const side = comparison[sideKey];
    const nextPoints = side.points.map((pt, i) => (i === idx ? value : pt));
    handleUpdateComparisonSide(sideKey, { ...side, points: nextPoints });
  };

  const handleRemovePoint = (sideKey: 'conventional' | 'fullLamination', idx: number) => {
    const side = comparison[sideKey];
    if (side.points.length <= 1) return;
    handleUpdateComparisonSide(sideKey, {
      ...side,
      points: side.points.filter((_, i) => i !== idx),
    });
  };

  const handleAddPoint = (sideKey: 'conventional' | 'fullLamination') => {
    const side = comparison[sideKey];
    handleUpdateComparisonSide(sideKey, {
      ...side,
      points: [...side.points, messages.benefits.defaultNewBullet],
    });
  };

  return (
    <SectionShell
      id="benefits"
      surface="crown"
      indexLabel="01"
      tag={messages.benefits.sectionTag}
      title={messages.benefits.sectionTitle}
      subtitle={messages.benefits.sectionSubtitle}
    >
      <OpticalReveal>
        {/* Swiss Architectural 3x2 Hairline Grid */}
        <div className="grid grid-cols-1 border-t border-l border-[#dce0d9] bg-white md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((item, index) => {
            const IconComponent = ICON_MAP[item.icon] ?? Sparkles;
            const indexMarker = String(index + 1).padStart(2, '0');
            return (
              <article
                key={item.id}
                className="group relative flex min-w-0 flex-col border-r border-b border-[#dce0d9] p-7 transition-colors hover:bg-[#fafbf9]"
              >
                {editMode && benefits.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleDeleteBenefit(item.id)}
                    title={messages.benefits.deleteTitle}
                    aria-label={`${messages.benefits.deleteTitle}: ${item.title}`}
                    className="absolute top-3.5 right-3.5 rounded-md p-1.5 text-[#4a5260] transition-colors hover:bg-rose-50 hover:text-rose-600 focus-visible:ring-2 focus-visible:ring-rose-500"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}

                <div className="mb-5 flex items-center justify-between gap-3 pr-7">
                  <div className="flex items-center gap-2.5">
                    <IconComponent className="h-5 w-5 text-[#0b0f17]" aria-hidden="true" />
                    <span className="font-mono text-xs font-medium tabular-nums text-[#4a5260]">
                      {indexMarker}
                    </span>
                  </div>

                  <EditableText
                    as="span"
                    value={item.metric}
                    onChange={(val) => handleUpdateBenefit(item.id, { metric: val })}
                    className="font-mono text-xs font-semibold tabular-nums text-[#0e7490]"
                    ariaLabel={messages.common.editableAria}
                  />
                </div>

                <EditableText
                  as="h3"
                  value={item.title}
                  onChange={(val) => handleUpdateBenefit(item.id, { title: val })}
                  className="font-display text-lg font-bold tracking-tight text-[#0b0f17]"
                  ariaLabel={messages.common.editableAria}
                />

                <EditableText
                  as="p"
                  multiline
                  value={item.description}
                  onChange={(val) => handleUpdateBenefit(item.id, { description: val })}
                  className="mt-2.5 max-w-[54ch] text-sm leading-relaxed text-[#4a5260]"
                  ariaLabel={messages.common.editMultiAria}
                />
              </article>
            );
          })}

          {editMode && (
            <button
              type="button"
              onClick={handleAddBenefit}
              className="flex min-h-[210px] flex-col items-center justify-center gap-2 border-r border-b border-dashed border-[#0e7490]/50 bg-[#f4f5f2]/60 p-7 text-[#0e7490] transition-colors hover:bg-[#0e7490]/[0.06] focus-visible:ring-2 focus-visible:ring-[#0e7490]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#0e7490]/30 bg-white text-[#0e7490]">
                <Plus className="h-4 w-4" />
              </span>
              <span className="text-sm font-semibold">+ {messages.benefits.addButton}</span>
            </button>
          )}
        </div>

        {/* High-Contrast Light vs Obsidian Optical Comparison */}
        <div className="mt-14 rounded-xl border border-[#dce0d9] bg-[#f4f5f2] p-6 sm:p-8">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0e7490]">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#0e7490]" />
                Optical Interface Comparison
              </span>
              <h3 className="font-display mt-1.5 text-xl font-bold tracking-tight text-[#0b0f17] sm:text-2xl">
                {messages.benefits.comparisonHeading}
              </h3>
            </div>
            <p className="font-mono text-xs text-[#4a5260]">{messages.benefits.bondedDiagramLabel}</p>
          </div>

          <div className="mb-5">
            <FresnelAngleToolbar angleDeg={angleDeg} onAngleChange={setAngleDeg} />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Conventional Air-Gap Panel */}
            <div className="flex flex-col rounded-xl border border-[#dce0d9] bg-[#eceee9] p-6 text-[#0b0f17]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <EditableText
                  as="h4"
                  value={comparison.conventional.title}
                  onChange={(val) =>
                    handleUpdateComparisonSide('conventional', {
                      ...comparison.conventional,
                      title: val,
                    })
                  }
                  className="font-display text-base font-bold text-[#0b0f17]"
                  ariaLabel={messages.common.editableAria}
                />
                <EditableText
                  as="span"
                  value={comparison.conventional.badge}
                  onChange={(val) =>
                    handleUpdateComparisonSide('conventional', {
                      ...comparison.conventional,
                      badge: val,
                    })
                  }
                  className="rounded border border-[#dce0d9] bg-white px-2.5 py-0.5 font-mono text-xs font-medium text-[#4a5260]"
                  ariaLabel={messages.common.editableAria}
                />
              </div>

              <div className="my-5">
                <FresnelCrossSectionSvg mode="conventional" angleDeg={angleDeg} />
              </div>

              <ul className="space-y-2.5 text-sm text-[#4a5260]">
                {comparison.conventional.points.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <XCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-rose-600"
                      aria-hidden="true"
                    />
                    <div className="flex flex-1 items-start justify-between gap-2">
                      <EditableText
                        as="span"
                        value={point}
                        onChange={(val) => handleUpdatePoint('conventional', idx, val)}
                        className="flex-1 leading-relaxed"
                        ariaLabel={messages.common.editableAria}
                      />
                      {editMode && comparison.conventional.points.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemovePoint('conventional', idx)}
                          title={messages.benefits.removeBulletTitle}
                          aria-label={messages.benefits.removeBulletTitle}
                          className="rounded p-1 text-[#4a5260] transition-colors hover:bg-rose-50 hover:text-rose-600 focus-visible:ring-2 focus-visible:ring-rose-500"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              {editMode && (
                <button
                  type="button"
                  onClick={() => handleAddPoint('conventional')}
                  className="mt-4 inline-flex items-center gap-1 self-start rounded-lg border border-dashed border-[#0b0f17]/25 bg-white/70 px-3 py-1.5 text-xs font-medium text-[#4a5260] transition-colors hover:border-[#0e7490] hover:text-[#0e7490] focus-visible:ring-2 focus-visible:ring-[#0e7490]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{messages.benefits.addBulletLabel}</span>
                </button>
              )}
            </div>

            {/* Full Lamination Obsidian Panel */}
            <div className="flex flex-col rounded-xl border border-white/[0.09] bg-[#090c12] p-6 text-[#f4f6f9]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <EditableText
                  as="h4"
                  value={comparison.fullLamination.title}
                  onChange={(val) =>
                    handleUpdateComparisonSide('fullLamination', {
                      ...comparison.fullLamination,
                      title: val,
                    })
                  }
                  className="font-display text-base font-bold text-[#f4f6f9] hover:!bg-white/10"
                  ariaLabel={messages.common.editableAria}
                />
                <EditableText
                  as="span"
                  value={comparison.fullLamination.badge}
                  onChange={(val) =>
                    handleUpdateComparisonSide('fullLamination', {
                      ...comparison.fullLamination,
                      badge: val,
                    })
                  }
                  className="rounded border border-[#00b4d8]/40 bg-[#00b4d8]/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#00b4d8] hover:!bg-white/10"
                  ariaLabel={messages.common.editableAria}
                />
              </div>

              <div className="my-5">
                <FresnelCrossSectionSvg mode="bonded" angleDeg={angleDeg} />
              </div>

              <ul className="space-y-2.5 text-sm text-[#cbd5e1]">
                {comparison.fullLamination.points.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#00b4d8]"
                      aria-hidden="true"
                    />
                    <div className="flex flex-1 items-start justify-between gap-2">
                      <EditableText
                        as="span"
                        value={point}
                        onChange={(val) => handleUpdatePoint('fullLamination', idx, val)}
                        className="flex-1 leading-relaxed hover:!bg-white/10"
                        ariaLabel={messages.common.editableAria}
                      />
                      {editMode && comparison.fullLamination.points.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemovePoint('fullLamination', idx)}
                          title={messages.benefits.removeBulletTitle}
                          aria-label={messages.benefits.removeBulletTitle}
                          className="rounded p-1 text-[#9ba4b5] transition-colors hover:bg-rose-500/20 hover:text-rose-300 focus-visible:ring-2 focus-visible:ring-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              {editMode && (
                <button
                  type="button"
                  onClick={() => handleAddPoint('fullLamination')}
                  className="mt-4 inline-flex items-center gap-1 self-start rounded-lg border border-dashed border-white/20 px-3 py-1.5 text-xs font-medium text-[#00b4d8] transition-colors hover:border-[#00b4d8]/60 hover:bg-white/[0.05] focus-visible:ring-2 focus-visible:ring-[#00b4d8]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{messages.benefits.addBulletLabel}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </OpticalReveal>
    </SectionShell>
  );
}
