import { useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  Droplets,
  Layers,
  Plus,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { EditableText } from '../../components/common/EditableText';
import { ImageEditorBadge } from '../../components/common/ImageEditorBadge';
import { SpringPillIndicator } from '../../components/common/MotionPrimitives';
import { SectionShell } from '../../components/common/SectionShell';
import { OcaOcrProcessDiagram } from '../../components/diagrams/OcaOcrProcessDiagram';
import { IMAGE_CATALOG } from '../../data/imageCatalog';
import { useSiteData } from '../../store/SiteDataContext';
import type { ComparisonRow, TechDetail } from '../../types/siteData';

type TechKey = 'oca' | 'ocr';

export function TechnologySection() {
  const { data, messages, editMode, updateData, showToast } = useSiteData();
  const [activeTab, setActiveTab] = useState<TechKey>('oca');
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const tech: TechDetail = data.technologies[activeTab];
  const fallbackAsset = IMAGE_CATALOG.technologies[activeTab];
  const resolvedImageUrl =
    failedImages[tech.imageUrl] && fallbackAsset.fallbackUrl
      ? fallbackAsset.fallbackUrl
      : tech.imageUrl || fallbackAsset.url;

  const updateTech = (updater: (current: TechDetail) => TechDetail) => {
    updateData((prev) => ({
      ...prev,
      technologies: {
        ...prev.technologies,
        [activeTab]: updater(prev.technologies[activeTab]),
      },
    }));
  };

  const handleCharacteristicChange = (index: number, nextValue: string) => {
    updateTech((current) => ({
      ...current,
      characteristics: current.characteristics.map((item, idx) =>
        idx === index ? nextValue : item
      ),
    }));
  };

  const handleAddCharacteristic = () => {
    updateTech((current) => ({
      ...current,
      characteristics: [...current.characteristics, messages.technology.defaultNewFeature],
    }));
    showToast(messages.technology.toastAddedFeature);
  };

  const handleRemoveCharacteristic = (index: number) => {
    updateTech((current) => ({
      ...current,
      characteristics: current.characteristics.filter((_, idx) => idx !== index),
    }));
  };

  const handleProcessStepChange = (
    index: number,
    field: 'title' | 'detail',
    nextValue: string
  ) => {
    updateTech((current) => ({
      ...current,
      processSteps: current.processSteps.map((step, idx) =>
        idx === index ? { ...step, [field]: nextValue } : step
      ),
    }));
  };

  const handleComparisonCellChange = (
    rowId: string,
    field: 'feature' | 'oca' | 'ocr',
    nextValue: string
  ) => {
    updateData((prev) => ({
      ...prev,
      comparisonTable: prev.comparisonTable.map((row) =>
        row.id === rowId ? { ...row, [field]: nextValue } : row
      ),
    }));
  };

  const handleAddComparisonRow = () => {
    const newRow: ComparisonRow = {
      id: `row-${Date.now()}`,
      feature: messages.technology.defaultNewRowFeature,
      oca: messages.technology.defaultNewRowOca,
      ocr: messages.technology.defaultNewRowOcr,
    };
    updateData((prev) => ({
      ...prev,
      comparisonTable: [...prev.comparisonTable, newRow],
    }));
    showToast(messages.technology.toastAddedRow);
  };

  const handleDeleteComparisonRow = (rowId: string) => {
    updateData((prev) => ({
      ...prev,
      comparisonTable: prev.comparisonTable.filter((row) => row.id !== rowId),
    }));
  };

  return (
    <SectionShell
      id="technology"
      surface="silica"
      indexLabel="04"
      tag={messages.technology.sectionTag}
      title={messages.technology.sectionTitle}
      subtitle={messages.technology.sectionSubtitle}
    >
      {/* Interactive Radix Tab Switcher + Animated Panel */}
      <Tabs.Root
        value={activeTab}
        onValueChange={(val) => {
          if (val === 'oca' || val === 'ocr') {
            setActiveTab(val);
            setActiveStepIndex(0);
          }
        }}
      >
        <div className="mb-10 flex justify-start">
          <Tabs.List
            aria-label={messages.technology.sectionTitle}
            className="inline-flex w-full max-w-2xl flex-col gap-1.5 rounded-xl border border-[#dce0d9] bg-[#e5e7e1] p-1.5 sm:flex-row"
          >
            {(['oca', 'ocr'] as const).map((key) => {
              const item = data.technologies[key];
              const isActive = activeTab === key;
              const Icon = key === 'oca' ? Layers : Droplets;

              return (
                <Tabs.Trigger
                  key={key}
                  value={key}
                  className={`relative flex flex-1 cursor-pointer items-center gap-3 rounded-lg px-4 py-2.5 text-left transition-colors focus-visible:ring-2 focus-visible:ring-[#0e7490] ${
                    isActive
                      ? 'text-[#f4f6f9]'
                      : 'text-[#4a5260] hover:text-[#0b0f17]'
                  }`}
                >
                  {isActive && (
                    <SpringPillIndicator
                      layoutId="tech-tab-pill"
                      className="absolute inset-0 rounded-lg bg-[#0b0f17]"
                    />
                  )}
                  <span className="relative z-10 flex w-full items-center gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md border transition-colors ${
                        isActive
                          ? 'border-white/15 bg-white/10 text-[#00b4d8]'
                          : 'border-[#dce0d9] bg-white text-[#0e7490]'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-sm font-bold tracking-tight">
                        {key === 'oca'
                          ? messages.technology.colOca
                          : messages.technology.colOcr}
                      </span>
                      <span
                        className={`block truncate text-xs transition-colors ${
                          isActive ? 'text-[#9ba4b5]' : 'text-[#4a5260]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    </span>
                  </span>
                </Tabs.Trigger>
              );
            })}
          </Tabs.List>
        </div>

        {/* Active Technology Detail Panel */}
        <AnimatePresence mode="wait">
          <Tabs.Content key={activeTab} value={activeTab} forceMount asChild>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12"
            >
              {/* Left: Description, Characteristics & 4-Step Timeline */}
              <div className="space-y-8 rounded-xl border border-[#dce0d9] bg-white p-6 sm:p-8 lg:col-span-7">
                <div>
                  <div className="mb-3 flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-[#0e7490]/25 bg-[#0e7490]/[0.06] px-2.5 py-1 text-xs font-semibold text-[#0e7490]">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <EditableText
                        as="span"
                        value={tech.badge}
                        onChange={(val) =>
                          updateTech((current) => ({ ...current, badge: val }))
                        }
                      />
                    </span>
                    <span className="rounded-md border border-[#dce0d9] bg-[#f4f5f2] px-2.5 py-1 font-mono text-[11px] font-medium text-[#4a5260]">
                      {tech.shortName}
                    </span>
                  </div>

                  <EditableText
                    as="h3"
                    value={tech.fullName}
                    onChange={(val) =>
                      updateTech((current) => ({ ...current, fullName: val }))
                    }
                    className="font-display text-xl font-bold tracking-tight text-[#0b0f17] sm:text-2xl"
                  />

                  <EditableText
                    as="p"
                    multiline
                    value={tech.description}
                    onChange={(val) =>
                      updateTech((current) => ({ ...current, description: val }))
                    }
                    className="mt-3 text-sm leading-relaxed text-[#4a5260] sm:text-base"
                  />
                </div>

                {/* Core Characteristics */}
                <div>
                  <div className="mb-3.5 flex items-center justify-between gap-2">
                    <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#0b0f17]">
                      <ShieldCheck className="h-4 w-4 text-[#0e7490]" aria-hidden="true" />
                      <span>{messages.technology.featuresHeading}</span>
                    </h4>
                    {editMode && (
                      <button
                        type="button"
                        onClick={handleAddCharacteristic}
                        className="btn-tactile inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#0e7490]/30 bg-[#0e7490]/[0.07] px-2.5 py-1 text-xs font-medium text-[#0e7490] transition-colors hover:bg-[#0e7490]/15"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{messages.technology.addFeatureBtn}</span>
                      </button>
                    )}
                  </div>

                  <ul className="space-y-2.5">
                    {tech.characteristics.map((item, idx) => (
                      <li
                        key={`${activeTab}-char-${idx}`}
                        className="flex items-start gap-2.5 rounded-lg border border-[#e2e5df] bg-[#f4f5f2]/65 px-3.5 py-2.5 text-sm text-[#0b0f17]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0e7490]"
                          aria-hidden="true"
                        />
                        <div className="min-w-0 flex-1">
                          <EditableText
                            as="span"
                            value={item}
                            onChange={(val) => handleCharacteristicChange(idx, val)}
                            className="leading-relaxed"
                          />
                        </div>
                        {editMode && (
                          <button
                            type="button"
                            onClick={() => handleRemoveCharacteristic(idx)}
                            title={messages.technology.removeFeatureTitle}
                            aria-label={`${messages.technology.removeFeatureTitle} ${idx + 1}`}
                            className="shrink-0 cursor-pointer rounded-md p-1 text-[#4a5260] transition-colors hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </li>
                    ))}
                    {tech.characteristics.length === 0 && (
                      <li className="rounded-lg border border-dashed border-[#dce0d9] px-4 py-3 text-center text-xs text-[#4a5260]">
                        —
                      </li>
                    )}
                  </ul>
                </div>

                {/* 4-Step Process Timeline */}
                <div>
                  <h4 className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#0b0f17]">
                    {messages.technology.processHeading}
                  </h4>
                  <div className="relative space-y-4 before:absolute before:top-3 before:bottom-3 before:left-[15px] before:w-px before:bg-[#dce0d9]">
                    {tech.processSteps.map((step, idx) => {
                      const isActive = activeStepIndex === idx;
                      return (
                        <div
                          key={`${activeTab}-step-${step.step}-${idx}`}
                          onClick={() => setActiveStepIndex(idx)}
                          onMouseEnter={() => setActiveStepIndex(idx)}
                          className="relative flex cursor-pointer items-start gap-4 pl-10"
                        >
                          <button
                            type="button"
                            onClick={() => setActiveStepIndex(idx)}
                            aria-pressed={isActive}
                            aria-label={`${String(step.step).padStart(2, '0')} ${step.title}`}
                            className={`absolute top-1 left-0 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border font-mono text-xs font-semibold tabular-nums transition-colors focus-visible:ring-2 focus-visible:ring-[#0e7490] ${
                              isActive
                                ? 'border-[#0e7490] bg-[#0e7490] text-white'
                                : 'border-[#0e7490] bg-white text-[#0e7490]'
                            }`}
                          >
                            {String(step.step).padStart(2, '0')}
                          </button>
                          <div
                            className={`flex-1 rounded-lg border p-3.5 transition-colors ${
                              isActive
                                ? 'border-[#0e7490] bg-[#0e7490]/[0.05]'
                                : 'border-[#e2e5df] bg-[#f4f5f2]/55 hover:border-[#0e7490]/40'
                            }`}
                          >
                            <EditableText
                              as="h4"
                              value={step.title}
                              onChange={(val) => handleProcessStepChange(idx, 'title', val)}
                              className="font-display text-sm font-semibold text-[#0b0f17]"
                            />
                            <EditableText
                              as="p"
                              multiline
                              value={step.detail}
                              onChange={(val) => handleProcessStepChange(idx, 'detail', val)}
                              className="mt-1 text-xs leading-relaxed text-[#4a5260] sm:text-sm"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right: Clean Framed Process Photo + Optical Stack Schematic */}
              <div className="space-y-6 lg:col-span-5">
                {/* Clean #dce0d9-framed photo (NO text overlays on photo) */}
                <div className="overflow-hidden rounded-xl border border-[#dce0d9] bg-white">
                  <div className="relative aspect-[5/3] w-full overflow-hidden bg-[#090c12]">
                    <img
                      src={resolvedImageUrl}
                      alt={tech.imageAlt}
                      width={900}
                      height={540}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => {
                        if (
                          tech.imageUrl &&
                          fallbackAsset.fallbackUrl &&
                          !failedImages[tech.imageUrl]
                        ) {
                          setFailedImages((prev) => ({
                            ...prev,
                            [tech.imageUrl]: true,
                          }));
                        }
                      }}
                      className="h-full w-full object-cover"
                    />
                    <ImageEditorBadge
                      imageUrl={tech.imageUrl}
                      imageAlt={tech.imageAlt}
                      onChange={(url, alt) =>
                        updateTech((current) => ({
                          ...current,
                          imageUrl: url,
                          imageAlt: alt ?? current.imageAlt,
                        }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-[#e2e5df] bg-white px-4 py-2.5">
                    <span className="truncate text-xs text-[#4a5260]">
                      {tech.imageAlt}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] font-semibold text-[#0e7490]">
                      {tech.shortName}
                    </span>
                  </div>
                </div>

                {/* Interactive OCA / OCR Process Cross-Section Diagram */}
                <OcaOcrProcessDiagram
                  mode={activeTab}
                  activeStepIndex={activeStepIndex}
                  onSelectStep={setActiveStepIndex}
                />
              </div>
            </motion.div>
          </Tabs.Content>
        </AnimatePresence>
      </Tabs.Root>

      {/* Technology Comparison Table */}
      <div className="mt-12 overflow-hidden rounded-xl border border-[#dce0d9] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e2e5df] px-6 py-4">
          <div>
            <h3 className="font-display text-base font-bold text-[#0b0f17] sm:text-lg">
              {messages.technology.tableTitle}
            </h3>
            {editMode && (
              <p className="mt-0.5 text-xs text-[#4a5260]">
                {messages.editBanner.activeMessage}
              </p>
            )}
          </div>
          {editMode && (
            <button
              type="button"
              onClick={handleAddComparisonRow}
              className="btn-tactile inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#0b0f17] px-3 py-1.5 text-xs font-medium text-[#f4f6f9] transition-colors hover:bg-[#111622]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{messages.technology.addRowBtn}</span>
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm tabular-nums">
            <thead>
              <tr className="border-b border-[#dce0d9] bg-[#f4f5f2] font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4a5260]">
                <th className="w-1/4 px-6 py-3.5">{messages.technology.colDimension}</th>
                <th className="w-[34%] px-6 py-3.5 text-[#0b0f17]">
                  {messages.technology.colOca}
                </th>
                <th className="w-[34%] px-6 py-3.5 text-[#0e7490]">
                  {messages.technology.colOcr}
                </th>
                {editMode && (
                  <th className="w-16 px-4 py-3.5 text-center">
                    {messages.spectrum.colAction}
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#dce0d9]">
              {data.comparisonTable.map((row) => (
                <tr
                  key={row.id}
                  className="transition-colors hover:bg-[#f4f5f2]/60"
                >
                  <td className="px-6 py-3.5 font-semibold text-[#0b0f17]">
                    <EditableText
                      as="span"
                      value={row.feature}
                      onChange={(val) =>
                        handleComparisonCellChange(row.id, 'feature', val)
                      }
                    />
                  </td>
                  <td className="px-6 py-3.5 text-[#4a5260]">
                    <EditableText
                      as="span"
                      value={row.oca}
                      onChange={(val) =>
                        handleComparisonCellChange(row.id, 'oca', val)
                      }
                    />
                  </td>
                  <td className="px-6 py-3.5 text-[#4a5260]">
                    <EditableText
                      as="span"
                      value={row.ocr}
                      onChange={(val) =>
                        handleComparisonCellChange(row.id, 'ocr', val)
                      }
                    />
                  </td>
                  {editMode && (
                    <td className="px-4 py-3.5 text-center">
                      <button
                        type="button"
                        onClick={() => handleDeleteComparisonRow(row.id)}
                        title={messages.technology.deleteRowTitle}
                        aria-label={`${messages.technology.deleteRowTitle}: ${row.feature}`}
                        className="inline-flex cursor-pointer rounded-md p-1.5 text-[#4a5260] transition-colors hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </td>
                  )}
                </tr>
              ))}
              {data.comparisonTable.length === 0 && (
                <tr>
                  <td
                    colSpan={editMode ? 4 : 3}
                    className="px-6 py-8 text-center text-sm text-[#4a5260]"
                  >
                    —
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </SectionShell>
  );
}
