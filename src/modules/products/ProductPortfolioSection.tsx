import { useMemo, useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import * as Tooltip from '@radix-ui/react-tooltip';
import {
  Activity,
  Check,
  Layers,
  Plus,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { A2UISurfaceRenderer } from '../../a2ui/A2UISurfaceRenderer';
import { buildA2UIPresets } from '../../a2ui/presets';
import type { A2UIUserAction } from '../../a2ui/schema';
import { EditableText } from '../../components/common/EditableText';
import { SpringPillIndicator } from '../../components/common/MotionPrimitives';
import { SectionShell } from '../../components/common/SectionShell';
import { BondingConfigMiniDiagram } from '../../components/diagrams/BondingConfigMiniDiagram';
import { useSiteData } from '../../store/SiteDataContext';
import type { BondingConfig, Locale, ProductGrade } from '../../types/siteData';

type AdhesiveFilter = 'ALL' | 'OCA' | 'OCR';

const VALID_LOCALES = new Set<Locale>(['zh-CN', 'en', 'ja']);

function formatPlaceholder(text: string): string {
  return text.replace(/\.\.\./g, '…');
}

export function ProductPortfolioSection() {
  const {
    data,
    locale,
    setLocale,
    messages,
    editMode,
    updateSection,
    openDrawerAt,
    showToast,
  } = useSiteData();

  const [typeFilter, setTypeFilter] = useState<AdhesiveFilter>('ALL');
  const [uvOnly, setUvOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const engineeringPresets = useMemo(() => buildA2UIPresets(data, locale), [data, locale]);
  const [activePresetId, setActivePresetId] = useState<string>('uv-compliance');

  const activePreset = useMemo(
    () => engineeringPresets.find((preset) => preset.id === activePresetId) ?? engineeringPresets[0],
    [engineeringPresets, activePresetId]
  );

  const uvTooltipText = useMemo(() => {
    if (locale === 'zh-CN') {
      return '380–400 nm UV-Cut 抗紫外阻隔：有效吸收紫外波段，抑制 OLED 发光层与偏光片老化黄变。';
    }
    if (locale === 'ja') {
      return '380–400 nm UV-Cut 遮蔽保護：紫外線帯域を吸収し、OLED や偏光板の光劣化・黄変を抑制します。';
    }
    return '380–400 nm UV-Cut blocking: attenuates UV-A/violet light to protect OLED emitters and polarizers from yellowing.';
  }, [locale]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return data.products.filter((product) => {
      if (typeFilter !== 'ALL' && product.adhesiveType !== typeFilter) {
        return false;
      }
      if (uvOnly && !product.uvCut) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        product.code,
        product.name,
        product.adhesiveType,
        product.chemistry,
        product.thicknessUm,
        product.uvSpec,
        product.applications,
        product.notes,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [data.products, typeFilter, uvOnly, searchQuery]);

  const handleUpdateConfig = (id: string, patch: Partial<BondingConfig>) => {
    updateSection(
      'bondingConfigs',
      data.bondingConfigs.map((cfg) => (cfg.id === id ? { ...cfg, ...patch } : cfg))
    );
  };

  const handleUpdateProduct = (id: string, patch: Partial<ProductGrade>) => {
    updateSection(
      'products',
      data.products.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const handleAddGrade = () => {
    const newGrade: ProductGrade = {
      id: `grade-${Date.now()}`,
      code: `FL-OCA-${String(data.products.length + 1).padStart(2, '0')}X`,
      name: messages.products.defaultNewGradeName,
      adhesiveType: 'OCA',
      chemistry: 'Optical Clear Acrylic',
      thicknessUm: '50 μm',
      transmittance: '99.2% (420–780 nm)',
      uvCut: false,
      uvSpec: messages.products.uvCutNo,
      applications: 'AMOLED / Touch Display Module',
      notes: messages.products.exemplarNote,
      linkedToSpectrum: false,
    };
    updateSection('products', [...data.products, newGrade]);
    setTypeFilter('ALL');
    setUvOnly(false);
    setSearchQuery('');
    showToast(messages.products.toastAddedGrade);
  };

  const handleDeleteGrade = (id: string) => {
    updateSection(
      'products',
      data.products.filter((item) => item.id !== id)
    );
    showToast(messages.products.toastDeletedGrade);
  };

  const handleResetFilters = () => {
    setTypeFilter('ALL');
    setUvOnly(false);
    setSearchQuery('');
  };

  const scrollToSpectrum = () => {
    document.getElementById('spectrum')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const handlePresetChange = (presetId: string) => {
    setActivePresetId(presetId);
  };

  const handleEngineeringAction = (action: A2UIUserAction) => {
    const toastMessage = messages.engineeringBrief.actionToastMap[action.name];
    switch (action.name) {
      case 'jumpToSpectrum': {
        scrollToSpectrum();
        if (toastMessage) showToast(toastMessage);
        break;
      }
      case 'openDataStudio': {
        const targetTab = String(action.context?.tab ?? 'spectrum');
        openDrawerAt(targetTab);
        if (toastMessage) showToast(toastMessage);
        break;
      }
      case 'filterProductsUvCut': {
        setTypeFilter('ALL');
        setUvOnly(true);
        document.getElementById('products')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
        if (toastMessage) showToast(toastMessage);
        break;
      }
      case 'switchTechTab': {
        document.getElementById('technology')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
        if (toastMessage) showToast(toastMessage);
        break;
      }
      case 'switchLocale': {
        const candidate = action.context?.locale;
        if (
          typeof candidate === 'string' &&
          VALID_LOCALES.has(candidate as Locale)
        ) {
          setLocale(candidate as Locale);
        } else if (toastMessage) {
          showToast(toastMessage);
        }
        break;
      }
      default: {
        if (toastMessage) showToast(toastMessage);
      }
    }
  };

  const resultCountText = messages.products.resultCountTemplate
    .replace('{count}', String(filteredProducts.length))
    .replace('{total}', String(data.products.length));

  return (
    <SectionShell
      id="products"
      surface="crown"
      indexLabel="03"
      tag={messages.products.sectionTag}
      title={messages.products.sectionTitle}
      subtitle={messages.products.sectionSubtitle}
    >
      <Tooltip.Provider delayDuration={200}>
        {/* Editorial Exemplar Note */}
        <div className="mb-10 flex items-center gap-2 border-b border-rule-subtle pb-3.5 text-xs text-ink-muted">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-teal" aria-hidden="true" />
          <span>{messages.products.exemplarNote}</span>
        </div>

        {/* Part A — Numbered Bonding Architectures (01 / 02 / 03) */}
        <div className="mb-14">
          <div className="mb-5 flex items-center gap-2">
            <Layers className="h-4 w-4 text-teal" aria-hidden="true" />
            <h3 className="font-display text-base font-bold tracking-tight text-ink sm:text-lg">
              {messages.products.configsTitle}
            </h3>
          </div>

          <div className="grid grid-cols-1 divide-y divide-rule overflow-hidden rounded-xl border border-rule bg-silica/50 md:grid-cols-3 md:divide-x md:divide-y-0">
            {data.bondingConfigs.map((cfg) => (
              <article
                key={cfg.id}
                className="flex flex-col p-6 transition-colors hover:bg-white"
              >
                <div className="mb-2 flex items-center gap-3">
                  <span className="font-mono text-sm font-semibold text-teal tabular-nums">
                    <EditableText
                      as="span"
                      value={cfg.number}
                      onChange={(val) => handleUpdateConfig(cfg.id, { number: val })}
                    />
                  </span>
                  <span aria-hidden="true" className="h-px flex-1 bg-rule" />
                </div>

                <BondingConfigMiniDiagram variant={cfg.number} />

                <EditableText
                  as="h4"
                  value={cfg.title}
                  onChange={(val) => handleUpdateConfig(cfg.id, { title: val })}
                  className="font-display text-base font-semibold leading-snug text-ink"
                />

                <EditableText
                  as="p"
                  value={cfg.subtitle}
                  onChange={(val) => handleUpdateConfig(cfg.id, { subtitle: val })}
                  className="mt-1.5 text-xs font-medium text-teal"
                />

                <EditableText
                  as="p"
                  multiline
                  value={cfg.description}
                  onChange={(val) => handleUpdateConfig(cfg.id, { description: val })}
                  className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted"
                />

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-rule-subtle pt-4">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                    {messages.products.recommendedGradeLabel}
                  </span>
                  <span className="inline-flex items-center rounded-md bg-ink px-2.5 py-1 font-mono text-xs font-semibold text-ink-on-dark">
                    <EditableText
                      as="span"
                      value={cfg.recommendedGrade}
                      onChange={(val) =>
                        handleUpdateConfig(cfg.id, { recommendedGrade: val })
                      }
                    />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Part B — Interactive Filterable OCA / OCR Product Grade Finder */}
        <div className="overflow-hidden rounded-xl border border-rule bg-white">
          {/* Toolbar */}
          <div className="space-y-4 border-b border-rule bg-silica/70 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-display text-base font-bold text-ink sm:text-lg">
                  {messages.products.finderTitle}
                </h3>
                <span className="rounded-md border border-rule bg-white px-2.5 py-0.5 font-mono text-xs font-medium text-ink-muted tabular-nums">
                  {resultCountText}
                </span>
              </div>

              {editMode && (
                <button
                  type="button"
                  onClick={handleAddGrade}
                  className="btn-tactile inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-ink px-3.5 py-1.5 text-xs font-semibold text-ink-on-dark transition-colors hover:bg-obsidian-elevated"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{messages.products.addGradeBtn}</span>
                </button>
              )}
            </div>

            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              {/* Adhesive Type Pills + UV-Cut Toggle */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-1 rounded-lg border border-rule bg-[#eceee9] p-1">
                  {(
                    [
                      { id: 'ALL', label: messages.products.filterAll },
                      { id: 'OCA', label: messages.products.filterOca },
                      { id: 'OCR', label: messages.products.filterOcr },
                    ] as const
                  ).map((pill) => {
                    const active = typeFilter === pill.id;
                    return (
                      <button
                        key={pill.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setTypeFilter(pill.id)}
                        className={`relative cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-teal ${
                          active
                            ? 'text-ink-on-dark'
                            : 'text-ink-muted hover:text-ink'
                        }`}
                      >
                        {active && (
                          <SpringPillIndicator
                            layoutId="product-filter-pill"
                            className="absolute inset-0 rounded-md bg-ink"
                          />
                        )}
                        <span className="relative z-10">{pill.label}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setUvOnly((prev) => !prev)}
                  aria-pressed={uvOnly}
                  className={`btn-tactile inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-uv ${
                    uvOnly
                      ? 'border-uv bg-uv text-white'
                      : 'border-rule bg-white text-ink-muted hover:border-uv/40 hover:text-ink'
                  }`}
                >
                  {uvOnly ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ShieldCheck className="h-3.5 w-3.5 text-uv" aria-hidden="true" />
                  )}
                  <span>{messages.products.uvOnlyLabel}</span>
                </button>
              </div>

              {/* Keyword Search */}
              <div className="relative w-full lg:w-80">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  spellCheck={false}
                  aria-label={messages.products.finderTitle}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={formatPlaceholder(messages.products.searchPlaceholder)}
                  className="w-full rounded-lg border border-rule bg-white py-2 pr-3 pl-9 text-xs text-ink transition-colors placeholder:text-ink-muted/60 focus:border-teal focus-visible:ring-2 focus-visible:ring-teal/25"
                />
              </div>
            </div>
          </div>

          {/* Product Matrix Table */}
          {filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-4 px-6 py-14 text-center">
              <p className="max-w-md text-sm text-ink-muted">
                {messages.products.emptyMessage}
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="btn-tactile inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-rule bg-silica px-4 py-2 text-xs font-semibold text-ink transition-colors hover:bg-[#eceee9]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{messages.products.resetFilters}</span>
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[960px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-rule bg-silica font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    <th className="px-5 py-3.5">{messages.products.colCode}</th>
                    <th className="px-4 py-3.5">{messages.products.colType}</th>
                    <th className="px-4 py-3.5">{messages.products.colThickness}</th>
                    <th className="px-4 py-3.5">{messages.products.colTransmittance}</th>
                    <th className="px-4 py-3.5">{messages.products.colUvSpec}</th>
                    <th className="px-4 py-3.5">{messages.products.colApplications}</th>
                    <th className="px-5 py-3.5 text-right">{messages.products.colActions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule">
                  {filteredProducts.map((product) => (
                    <tr
                      key={product.id}
                      className="align-top transition-colors hover:bg-silica/60"
                    >
                      {/* Code, Name, Chemistry */}
                      <td className="px-5 py-4">
                        <div className="font-mono text-xs font-semibold text-teal">
                          <EditableText
                            as="span"
                            value={product.code}
                            onChange={(val) =>
                              handleUpdateProduct(product.id, { code: val })
                            }
                          />
                        </div>
                        <div className="mt-1 text-sm font-semibold text-ink">
                          <EditableText
                            as="span"
                            value={product.name}
                            onChange={(val) =>
                              handleUpdateProduct(product.id, { name: val })
                            }
                          />
                        </div>
                        <div className="mt-1 text-xs text-ink-muted">
                          <EditableText
                            as="span"
                            value={product.chemistry}
                            onChange={(val) =>
                              handleUpdateProduct(product.id, { chemistry: val })
                            }
                          />
                        </div>
                      </td>

                      {/* Type Badge (OCA / OCR) */}
                      <td className="px-4 py-4">
                        {editMode ? (
                          <button
                            type="button"
                            onClick={() =>
                              handleUpdateProduct(product.id, {
                                adhesiveType:
                                  product.adhesiveType === 'OCA' ? 'OCR' : 'OCA',
                              })
                            }
                            className={`inline-flex cursor-pointer items-center rounded-md border px-2.5 py-1 font-mono text-xs font-semibold transition-colors ${
                              product.adhesiveType === 'OCA'
                                ? 'border-rule bg-silica text-ink hover:bg-[#eceee9]'
                                : 'border-teal/25 bg-teal/[0.08] text-teal hover:bg-teal/15'
                            }`}
                          >
                            {product.adhesiveType} ⇄
                          </button>
                        ) : (
                          <span
                            className={`inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-xs font-semibold ${
                              product.adhesiveType === 'OCA'
                                ? 'border-rule bg-silica text-ink'
                                : 'border-teal/25 bg-teal/[0.08] text-teal'
                            }`}
                          >
                            {product.adhesiveType}
                          </span>
                        )}
                      </td>

                      {/* Thickness */}
                      <td className="px-4 py-4 font-mono text-xs font-semibold text-ink tabular-nums">
                        <EditableText
                          as="span"
                          value={product.thicknessUm}
                          onChange={(val) =>
                            handleUpdateProduct(product.id, { thicknessUm: val })
                          }
                        />
                      </td>

                      {/* Transmittance */}
                      <td className="px-4 py-4 font-mono text-xs font-semibold text-ink tabular-nums">
                        <EditableText
                          as="span"
                          value={product.transmittance}
                          onChange={(val) =>
                            handleUpdateProduct(product.id, { transmittance: val })
                          }
                        />
                      </td>

                      {/* UV-Cut Badge + UV Spec */}
                      <td className="px-4 py-4">
                        <div className="mb-1.5">
                          <Tooltip.Root>
                            <Tooltip.Trigger asChild>
                              {editMode ? (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleUpdateProduct(product.id, {
                                      uvCut: !product.uvCut,
                                    })
                                  }
                                  className={`inline-flex cursor-pointer items-center gap-1 rounded-md border px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                                    product.uvCut
                                      ? 'border-uv/25 bg-[#f3f1ff] text-[#5b4ce6] hover:bg-[#e8e4ff]'
                                      : 'border-rule bg-silica text-ink-muted hover:bg-[#eceee9]'
                                  }`}
                                >
                                  {product.uvCut
                                    ? messages.products.uvCutYes
                                    : messages.products.uvCutNo}{' '}
                                  ⇄
                                </button>
                              ) : (
                                <span
                                  tabIndex={0}
                                  className={`inline-flex cursor-help items-center gap-1 rounded-md border px-2.5 py-0.5 text-[11px] font-semibold focus-visible:ring-2 focus-visible:ring-uv ${
                                    product.uvCut
                                      ? 'border-uv/25 bg-[#f3f1ff] text-[#5b4ce6]'
                                      : 'border-rule bg-silica text-ink-muted'
                                  }`}
                                >
                                  {product.uvCut
                                    ? messages.products.uvCutYes
                                    : messages.products.uvCutNo}
                                </span>
                              )}
                            </Tooltip.Trigger>
                            <Tooltip.Portal>
                              <Tooltip.Content
                                sideOffset={6}
                                className="z-50 max-w-xs rounded-lg border border-white/15 bg-obsidian px-3 py-2 text-xs leading-relaxed text-ink-on-dark shadow-xl"
                              >
                                <p>{uvTooltipText}</p>
                                <p className="mt-1 font-mono text-[11px] text-uv-bright">
                                  {product.uvSpec}
                                </p>
                                <Tooltip.Arrow className="fill-obsidian" />
                              </Tooltip.Content>
                            </Tooltip.Portal>
                          </Tooltip.Root>
                        </div>
                        <div className="text-xs leading-relaxed text-ink-muted">
                          <EditableText
                            as="span"
                            value={product.uvSpec}
                            onChange={(val) =>
                              handleUpdateProduct(product.id, { uvSpec: val })
                            }
                          />
                        </div>
                      </td>

                      {/* Applications + Notes */}
                      <td className="max-w-xs px-4 py-4">
                        <div className="text-xs font-medium leading-relaxed text-ink">
                          <EditableText
                            as="span"
                            value={product.applications}
                            onChange={(val) =>
                              handleUpdateProduct(product.id, { applications: val })
                            }
                          />
                        </div>
                        {(product.notes || editMode) && (
                          <div className="mt-1 text-[11px] leading-relaxed text-ink-muted">
                            <EditableText
                              as="p"
                              multiline
                              allowEmpty
                              value={product.notes}
                              onChange={(val) =>
                                handleUpdateProduct(product.id, { notes: val })
                              }
                            />
                          </div>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4 text-right">
                        <div className="inline-flex flex-col items-end gap-2">
                          {product.linkedToSpectrum && (
                            <button
                              type="button"
                              onClick={scrollToSpectrum}
                              className="btn-tactile inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-teal px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0c637a]"
                            >
                              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{messages.products.viewSpectrumBtn}</span>
                            </button>
                          )}
                          {editMode && (
                            <button
                              type="button"
                              onClick={() => handleDeleteGrade(product.id)}
                              title={messages.products.deleteGradeTitle}
                              aria-label={`${messages.products.deleteGradeTitle}: ${product.code}`}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700 transition-colors hover:bg-red-100"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{messages.drawer.commonLabels.delete}</span>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Part C — Optical Engineering Brief */}
        <div className="mt-12 overflow-hidden rounded-xl border border-rule bg-white">
          <div className="border-b border-rule bg-obsidian px-5 py-5 text-ink-on-dark sm:px-6">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan"
                />
                <span>{messages.engineeringBrief.badge}</span>
              </span>
              <h3 className="font-display text-lg font-bold tracking-tight text-ink-on-dark sm:text-xl">
                {messages.engineeringBrief.title}
              </h3>
              <p className="max-w-3xl text-xs leading-relaxed text-ink-muted-on-dark sm:text-sm">
                {messages.engineeringBrief.subtitle}
              </p>
            </div>

            {/* Report View Switcher Pills */}
            <div className="mt-5">
              <p className="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted-on-dark">
                {messages.engineeringBrief.presetLabel}
              </p>
              <Tabs.Root
                value={activePreset.id}
                onValueChange={handlePresetChange}
              >
                <Tabs.List
                  aria-label={messages.engineeringBrief.presetLabel}
                  className="grid grid-cols-1 gap-2 sm:grid-cols-3"
                >
                  {engineeringPresets.map((preset) => {
                    const isSelected = activePreset.id === preset.id;
                    return (
                      <Tabs.Trigger
                        key={preset.id}
                        value={preset.id}
                        className={`relative cursor-pointer rounded-lg border px-4 py-3 text-left transition-colors focus-visible:ring-2 focus-visible:ring-cyan ${
                          isSelected
                            ? 'border-ink-on-dark text-obsidian'
                            : 'border-white/[0.1] bg-obsidian-elevated text-ink-on-dark hover:border-white/25 hover:bg-white/[0.06]'
                        }`}
                      >
                        {isSelected && (
                          <SpringPillIndicator
                            layoutId="engineering-brief-pill"
                            className="absolute inset-0 rounded-lg bg-ink-on-dark"
                          />
                        )}
                        <span
                          className={`relative z-10 block text-xs font-bold ${
                            isSelected ? 'text-obsidian' : 'text-ink-on-dark'
                          }`}
                        >
                          {preset.label}
                        </span>
                        <span
                          className={`relative z-10 mt-1 line-clamp-2 block text-[11px] leading-relaxed ${
                            isSelected ? 'text-ink-muted' : 'text-ink-muted-on-dark'
                          }`}
                        >
                          {preset.description}
                        </span>
                      </Tabs.Trigger>
                    );
                  })}
                </Tabs.List>
              </Tabs.Root>
            </div>
          </div>

          <div className="p-5 sm:p-6">
            <A2UISurfaceRenderer
              surface={activePreset.surface}
              onUserAction={handleEngineeringAction}
            />
          </div>
        </div>
      </Tooltip.Provider>
    </SectionShell>
  );
}
