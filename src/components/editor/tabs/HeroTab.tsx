import { Plus, Trash2 } from 'lucide-react';
import { SectionCard, Field, ImagePickerField, INPUT_CLASS, ADD_ACTION_CLASS, DELETE_ICON_CLASS } from '../DrawerPrimitives';
import { DRAWER_EXTRA_TEXT } from '../drawerText';
import { PALETTE } from '../../../styles/palette';
import { makeId } from '../drawerHelpers';
import type { HeroLayer } from '../../../types/siteData';
import type { DrawerTabProps } from './types';

export function HeroTab({ locale, messages, data, updateData, updateSection, showToast }: DrawerTabProps) {
  const drawerMsgs = messages.drawer;
  const extra = DRAWER_EXTRA_TEXT[locale];
    const handleLayerChange = (index: number, patch: Partial<HeroLayer>) => {
      updateData((prev) => {
        const layers = prev.hero.layers.map((layer, idx) =>
          idx === index ? { ...layer, ...patch } : layer
        );
        return { ...prev, hero: { ...prev.hero, layers } };
      });
    };

    const handleAddLayer = () => {
      updateData((prev) => ({
        ...prev,
        hero: {
          ...prev.hero,
          layers: [
            ...prev.hero.layers,
            {
              id: makeId('layer'),
              name: extra.defaultLayerName,
              thickness: extra.defaultLayerThickness,
              material: extra.defaultLayerMaterial,
              role: extra.defaultLayerRole,
              color: PALETTE.cyan,
            },
          ],
        },
      }));
    };

    const handleDeleteLayer = (index: number) => {
      updateData((prev) => ({
        ...prev,
        hero: {
          ...prev.hero,
          layers: prev.hero.layers.filter((_, idx) => idx !== index),
        },
      }));
    };

  return (
    <>
              <SectionCard title={drawerMsgs.brandSectionTitle}>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label={extra.brandNameLabel}>
                    <input
                      type="text"
                      value={data.brand.name}
                      onChange={(e) =>
                        updateSection('brand', { ...data.brand, name: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                  <Field label={extra.copyrightLabel}>
                    <input
                      type="text"
                      value={data.brand.copyright}
                      onChange={(e) =>
                        updateSection('brand', { ...data.brand, copyright: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                </div>
                <Field label={extra.taglineLabel}>
                  <input
                    type="text"
                    value={data.brand.tagline}
                    onChange={(e) =>
                      updateSection('brand', { ...data.brand, tagline: e.target.value })
                    }
                    className={INPUT_CLASS}
                  />
                </Field>
              </SectionCard>

              <SectionCard title={drawerMsgs.heroSectionTitle}>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label={drawerMsgs.commonLabels.badge}>
                    <input
                      type="text"
                      value={data.hero.badge}
                      onChange={(e) =>
                        updateSection('hero', { ...data.hero, badge: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                  <Field label={extra.heroTitleLabel}>
                    <input
                      type="text"
                      value={data.hero.title}
                      onChange={(e) =>
                        updateSection('hero', { ...data.hero, title: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                </div>
                <Field label={drawerMsgs.commonLabels.subtitle}>
                  <input
                    type="text"
                    value={data.hero.subtitle}
                    onChange={(e) =>
                      updateSection('hero', { ...data.hero, subtitle: e.target.value })
                    }
                    className={INPUT_CLASS}
                  />
                </Field>
                <Field label={drawerMsgs.commonLabels.description}>
                  <textarea
                    rows={3}
                    value={data.hero.description}
                    onChange={(e) =>
                      updateSection('hero', { ...data.hero, description: e.target.value })
                    }
                    className={INPUT_CLASS}
                  />
                </Field>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label={extra.primaryCtaLabel}>
                    <input
                      type="text"
                      value={data.hero.primaryCta}
                      onChange={(e) =>
                        updateSection('hero', { ...data.hero, primaryCta: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                  <Field label={extra.secondaryCtaLabel}>
                    <input
                      type="text"
                      value={data.hero.secondaryCta}
                      onChange={(e) =>
                        updateSection('hero', { ...data.hero, secondaryCta: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                </div>
                <ImagePickerField
                  imageUrl={data.hero.imageUrl}
                  imageAlt={data.hero.imageAlt}
                  messages={messages}
                  extra={extra}
                  onChange={(url, alt) =>
                    updateSection('hero', { ...data.hero, imageUrl: url, imageAlt: alt })
                  }
                  onToast={showToast}
                />
              </SectionCard>

              <SectionCard
                title={`${drawerMsgs.layersSectionTitle} (${data.hero.layers.length})`}
                action={
                  <button
                    type="button"
                    onClick={handleAddLayer}
                    className={ADD_ACTION_CLASS}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>{drawerMsgs.addLayerBtn}</span>
                  </button>
                }
              >
                <div className="space-y-3">
                  {data.hero.layers.map((layer, idx) => (
                    <div
                      key={layer.id}
                      className="space-y-2.5 rounded-lg border border-rule bg-silica/65 p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={layer.color}
                            onChange={(e) =>
                              handleLayerChange(idx, { color: e.target.value })
                            }
                            className="h-6 w-7 cursor-pointer rounded border border-rule bg-white p-0.5 focus-visible:ring-2 focus-visible:ring-teal"
                            title={extra.layerColorTitle}
                          />
                          <span className="text-xs font-semibold text-ink">
                            {`${extra.layerIndexPrefix}${idx + 1}${extra.layerIndexSuffix}`}
                          </span>
                        </div>
                        {data.hero.layers.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleDeleteLayer(idx)}
                            className={DELETE_ICON_CLASS}
                            aria-label={drawerMsgs.commonLabels.delete}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                      <div className="grid gap-2 sm:grid-cols-2">
                        <Field label={extra.layerNameLabel}>
                          <input
                            type="text"
                            value={layer.name}
                            onChange={(e) =>
                              handleLayerChange(idx, { name: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </Field>
                        <Field label={messages.hero.layerFields.thickness}>
                          <input
                            type="text"
                            value={layer.thickness}
                            onChange={(e) =>
                              handleLayerChange(idx, { thickness: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </Field>
                      </div>
                      <Field label={messages.hero.layerFields.material}>
                        <input
                          type="text"
                          value={layer.material}
                          onChange={(e) =>
                            handleLayerChange(idx, { material: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </Field>
                      <Field label={messages.hero.layerFields.role}>
                        <input
                          type="text"
                          value={layer.role}
                          onChange={(e) =>
                            handleLayerChange(idx, { role: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </Field>
                    </div>
                  ))}
                </div>
              </SectionCard>
    </>
  );
}
