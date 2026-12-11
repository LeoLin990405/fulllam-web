import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Layers } from 'lucide-react';
import { useSiteData } from '../../store/SiteDataContext';
import { IMAGE_CATALOG } from '../../data/imageCatalog';
import type { HeroLayer } from '../../types/siteData';
import { EditableText } from '../../components/common/EditableText';
import { ImageEditorBadge } from '../../components/common/ImageEditorBadge';
import { HeroOpticalStackDiagram } from '../../components/diagrams/HeroOpticalStackDiagram';

export function HeroSection() {
  const { messages, data, editMode, updateSection } = useSiteData();
  const { hero } = data;

  const [imgSrc, setImgSrc] = useState(hero.imageUrl);
  const [didFallback, setDidFallback] = useState(false);
  const [selectedLayerId, setSelectedLayerId] = useState<string>(
    () => hero.layers[1]?.id ?? hero.layers[0]?.id ?? ''
  );

  useEffect(() => {
    setImgSrc(hero.imageUrl);
    setDidFallback(false);
  }, [hero.imageUrl]);

  useEffect(() => {
    if (!hero.layers.some((layer) => layer.id === selectedLayerId)) {
      setSelectedLayerId(hero.layers[0]?.id ?? '');
    }
  }, [hero.layers, selectedLayerId]);

  const activeLayer =
    hero.layers.find((layer) => layer.id === selectedLayerId) ?? hero.layers[0];

  const handleHeroField = <K extends keyof typeof hero>(key: K, value: (typeof hero)[K]) => {
    updateSection('hero', {
      ...hero,
      [key]: value,
    });
  };

  const handleLayerUpdate = (layerId: string, patch: Partial<HeroLayer>) => {
    const nextLayers = hero.layers.map((layer) =>
      layer.id === layerId ? { ...layer, ...patch } : layer
    );
    updateSection('hero', {
      ...hero,
      layers: nextLayers,
    });
  };

  const handleImageError = () => {
    if (didFallback) return;
    const fallback = IMAGE_CATALOG.heroShowcase.fallbackUrl ?? IMAGE_CATALOG.heroShowcase.url;
    if (fallback && imgSrc !== fallback) {
      setDidFallback(true);
      setImgSrc(fallback);
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/[0.08] bg-obsidian py-16 text-ink-on-dark obsidian-grid-bg sm:py-22"
    >
      <div className="pointer-events-none absolute inset-0 optical-sheen" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 6 cols: Editorial Optical Typography & Tactile Monochromatic CTAs */}
          <div className="lg:col-span-6 lg:pt-2">
            <div className="mb-5 inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-cyan">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan"
              />
              <EditableText
                as="span"
                value={hero.badge}
                onChange={(val) => handleHeroField('badge', val)}
                className="hover:!bg-white/10"
                ariaLabel={messages.common.editableAria}
              />
            </div>

            <EditableText
              as="h1"
              value={hero.title}
              onChange={(val) => handleHeroField('title', val)}
              className="font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-ink-on-dark hover:!bg-white/10 sm:text-5xl lg:text-[3.4rem]"
              ariaLabel={messages.common.editableAria}
            />

            <EditableText
              as="p"
              value={hero.subtitle}
              onChange={(val) => handleHeroField('subtitle', val)}
              className="mt-4 text-lg font-medium text-[#cbd5e1] hover:!bg-white/10 sm:text-xl"
              ariaLabel={messages.common.editableAria}
            />

            <EditableText
              as="p"
              multiline
              value={hero.description}
              onChange={(val) => handleHeroField('description', val)}
              className="mt-4 max-w-[54ch] text-base leading-relaxed text-ink-muted-on-dark hover:!bg-white/10"
              ariaLabel={messages.common.editMultiAria}
            />

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#technology"
                onClick={(e) => {
                  if (editMode) e.preventDefault();
                }}
                className="btn-tactile inline-flex items-center gap-2 rounded-lg bg-ink-on-dark px-6 py-3 text-sm font-semibold text-obsidian transition-colors hover:bg-white focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
              >
                <EditableText
                  as="span"
                  value={hero.primaryCta}
                  onChange={(val) => handleHeroField('primaryCta', val)}
                  className={editMode ? 'hover:!bg-obsidian/10' : ''}
                  ariaLabel={messages.common.editableAria}
                />
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#benefits"
                onClick={(e) => {
                  if (editMode) e.preventDefault();
                }}
                className="btn-tactile inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-ink-on-dark transition-colors hover:bg-white/[0.09] focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
              >
                <EditableText
                  as="span"
                  value={hero.secondaryCta}
                  onChange={(val) => handleHeroField('secondaryCta', val)}
                  className={editMode ? 'hover:!bg-white/10' : ''}
                  ariaLabel={messages.common.editableAria}
                />
              </a>
            </div>

            {/* Subtle Hairline Quick-Jump Links */}
            <div className="mt-5 flex flex-wrap items-center gap-5">
              <a
                href="#products"
                onClick={(e) => {
                  if (editMode) e.preventDefault();
                }}
                className="inline-flex items-center gap-1.5 border-b border-white/[0.12] pb-0.5 font-mono text-xs font-medium text-ink-muted-on-dark transition-colors hover:border-cyan/60 hover:text-cyan focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
              >
                <span>{messages.hero.quickJumpProducts}</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href="#spectrum"
                onClick={(e) => {
                  if (editMode) e.preventDefault();
                }}
                className="inline-flex items-center gap-1.5 border-b border-white/[0.12] pb-0.5 font-mono text-xs font-medium text-ink-muted-on-dark transition-colors hover:border-cyan/60 hover:text-cyan focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
              >
                <span>{messages.hero.quickJumpSpectrum}</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-hairline-on-dark pt-6">
              <div>
                <p className="font-mono text-xl font-bold tabular-nums text-ink-on-dark sm:text-2xl">
                  &gt;92%
                </p>
                <p className="mt-1 text-xs text-ink-muted-on-dark">{messages.hero.metricLabels[0]}</p>
              </div>
              <div>
                <p className="font-mono text-xl font-bold tabular-nums text-ink-on-dark sm:text-2xl">
                  n≈1.48
                </p>
                <p className="mt-1 text-xs text-ink-muted-on-dark">{messages.hero.metricLabels[1]}</p>
              </div>
              <div>
                <p className="font-mono text-xl font-bold tabular-nums text-ink-on-dark sm:text-2xl">
                  0 mm
                </p>
                <p className="mt-1 text-xs text-ink-muted-on-dark">{messages.hero.metricLabels[2]}</p>
              </div>
            </div>
          </div>

          {/* Right 6 cols: Clean Optical Photograph + Dark-Glass 4-Layer Optical Stack Inspector */}
          <div className="space-y-4 lg:col-span-6">
            <div className="relative overflow-hidden rounded-xl border border-white/[0.12] bg-obsidian-elevated">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-obsidian-elevated">
                <img
                  src={imgSrc}
                  alt={hero.imageAlt}
                  width={1200}
                  height={675}
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  onError={handleImageError}
                  className="h-full w-full object-cover"
                />

                {editMode && (
                  <ImageEditorBadge
                    imageUrl={hero.imageUrl}
                    imageAlt={hero.imageAlt}
                    onChange={(url, alt) =>
                      updateSection('hero', {
                        ...hero,
                        imageUrl: url,
                        imageAlt: alt ?? hero.imageAlt,
                      })
                    }
                    position="top-right"
                  />
                )}
              </div>
            </div>

            <div className="rounded-xl border border-hairline-on-dark bg-obsidian-elevated/95 p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-cyan" aria-hidden="true" />
                  <h2 className="font-display text-sm font-semibold text-ink-on-dark">
                    {messages.hero.stackTitle}
                  </h2>
                </div>
                <span className="font-mono text-[11px] font-medium text-ink-muted-on-dark">
                  {messages.hero.stackHint}
                </span>
              </div>

              <HeroOpticalStackDiagram
                layers={hero.layers}
                activeLayerId={activeLayer?.id ?? ''}
                onSelectLayer={setSelectedLayerId}
              />

              <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                {hero.layers.map((layer, index) => {
                  const isSelected = activeLayer?.id === layer.id;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedLayerId(layer.id)}
                      onMouseEnter={() => setSelectedLayerId(layer.id)}
                      className={`group relative flex min-w-0 cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-1 focus-visible:ring-offset-obsidian-elevated ${
                        isSelected
                          ? 'border-transparent bg-transparent'
                          : 'border-white/[0.08] bg-white/[0.02] hover:border-white/[0.18] hover:bg-white/[0.05]'
                      }`}
                    >
                      {isSelected && (
                        <motion.div
                          layoutId="hero-layer-active"
                          aria-hidden="true"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          className="pointer-events-none absolute inset-0 rounded-lg border border-cyan/70 bg-white/[0.06]"
                        />
                      )}

                      <span
                        className="relative z-10 h-4 w-1 shrink-0 rounded-full"
                        style={{ backgroundColor: layer.color }}
                        aria-hidden="true"
                      />
                      <div className="relative z-10 min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-mono text-[11px] font-semibold tabular-nums text-cyan">
                            L{index + 1}
                          </span>
                          <span className="truncate font-mono text-[10px] tabular-nums text-ink-muted-on-dark">
                            {layer.thickness}
                          </span>
                        </div>
                        <p className="truncate text-[11px] font-medium text-ink-on-dark">
                          {layer.name.split('(')[0].trim()}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                {activeLayer && (
                  <motion.div
                    key={activeLayer.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-3 rounded-lg border border-hairline-on-dark bg-obsidian/80 p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-2.5">
                      <div className="flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: activeLayer.color }}
                          aria-hidden="true"
                        />
                        <EditableText
                          as="h3"
                          value={activeLayer.name}
                          onChange={(val) => handleLayerUpdate(activeLayer.id, { name: val })}
                          className="font-display text-sm font-semibold text-ink-on-dark hover:!bg-white/10"
                          ariaLabel={messages.common.editableAria}
                        />
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-[11px] font-medium text-ink-muted-on-dark">
                          {messages.hero.layerFields.thickness}:
                        </span>
                        <EditableText
                          as="span"
                          value={activeLayer.thickness}
                          onChange={(val) =>
                            handleLayerUpdate(activeLayer.id, { thickness: val })
                          }
                          className="rounded border border-cyan/35 bg-cyan/10 px-2 py-0.5 font-mono text-xs font-semibold tabular-nums text-cyan hover:!bg-white/10"
                          ariaLabel={messages.common.editableAria}
                        />
                      </div>
                    </div>

                    <dl className="mt-3 space-y-2 text-xs">
                      <div className="grid grid-cols-1 gap-1 sm:grid-cols-12">
                        <dt className="font-mono font-medium text-ink-muted-on-dark sm:col-span-3">
                          {messages.hero.layerFields.material}
                        </dt>
                        <dd className="text-ink-on-dark sm:col-span-9">
                          <EditableText
                            as="span"
                            value={activeLayer.material}
                            onChange={(val) =>
                              handleLayerUpdate(activeLayer.id, { material: val })
                            }
                            className="hover:!bg-white/10"
                            ariaLabel={messages.common.editableAria}
                          />
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 sm:grid-cols-12">
                        <dt className="font-mono font-medium text-ink-muted-on-dark sm:col-span-3">
                          {messages.hero.layerFields.role}
                        </dt>
                        <dd className="leading-relaxed text-ink-muted-on-dark sm:col-span-9">
                          <EditableText
                            as="span"
                            multiline
                            value={activeLayer.role}
                            onChange={(val) => handleLayerUpdate(activeLayer.id, { role: val })}
                            className="hover:!bg-white/10"
                            ariaLabel={messages.common.editMultiAria}
                          />
                        </dd>
                      </div>
                    </dl>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
