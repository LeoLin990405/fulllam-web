import { Plus, Trash2 } from 'lucide-react';
import { SectionCard, Field, StringListEditor, ImagePickerField, INPUT_CLASS, ADD_ACTION_CLASS, DELETE_ICON_CLASS } from '../DrawerPrimitives';
import { DRAWER_EXTRA_TEXT } from '../drawerText';
import { IMAGE_CATALOG } from '../../../data/imageCatalog';
import { makeId } from '../drawerHelpers';
import type { ApplicationItem } from '../../../types/siteData';
import type { DrawerTabProps } from './types';

export function ApplicationsTab({ locale, messages, data, updateSection, showToast }: DrawerTabProps) {
  const drawerMsgs = messages.drawer;
  const extra = DRAWER_EXTRA_TEXT[locale];
    const handleApplicationChange = (index: number, patch: Partial<ApplicationItem>) => {
      updateSection(
        'applications',
        data.applications.map((item, idx) => (idx === index ? { ...item, ...patch } : item))
      );
    };

    const handleAddApplication = () => {
      const preset = IMAGE_CATALOG.heroShowcase;
      updateSection('applications', [
        ...data.applications,
        {
          id: makeId('app'),
          title: messages.applications.defaultNewTitle,
          category: messages.applications.defaultNewCategory,
          description: messages.applications.defaultNewDesc,
          highlights: [messages.applications.defaultNewTag],
          imageUrl: preset.url,
          imageAlt: preset.alt,
        },
      ]);
    };

  return (
    <>
            <SectionCard
              title={`${drawerMsgs.applicationsSectionTitle} (${data.applications.length})`}
              action={
                <button
                  type="button"
                  onClick={handleAddApplication}
                  className={ADD_ACTION_CLASS}
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{drawerMsgs.addApplicationBtn}</span>
                </button>
              }
            >
              <div className="space-y-4">
                {data.applications.map((app, idx) => (
                  <div
                    key={app.id}
                    className="space-y-3 rounded-xl border border-rule bg-silica/60 p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-ink">
                        {`${extra.appIndexPrefix}${idx + 1} · ${app.title}`}
                      </span>
                      {data.applications.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            updateSection(
                              'applications',
                              data.applications.filter((_, i) => i !== idx)
                            )
                          }
                          className={DELETE_ICON_CLASS}
                          aria-label={drawerMsgs.commonLabels.delete}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>

                    <ImagePickerField
                      imageUrl={app.imageUrl}
                      imageAlt={app.imageAlt}
                      messages={messages}
                      extra={extra}
                      onChange={(url, alt) =>
                        handleApplicationChange(idx, { imageUrl: url, imageAlt: alt })
                      }
                      onToast={showToast}
                    />

                    <div className="grid gap-2 sm:grid-cols-2">
                      <Field label={drawerMsgs.commonLabels.title}>
                        <input
                          type="text"
                          value={app.title}
                          onChange={(e) =>
                            handleApplicationChange(idx, { title: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </Field>
                      <Field label={drawerMsgs.commonLabels.category}>
                        <input
                          type="text"
                          value={app.category}
                          onChange={(e) =>
                            handleApplicationChange(idx, { category: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </Field>
                    </div>

                    <Field label={drawerMsgs.commonLabels.description}>
                      <textarea
                        rows={2}
                        value={app.description}
                        onChange={(e) =>
                          handleApplicationChange(idx, { description: e.target.value })
                        }
                        className={INPUT_CLASS}
                      />
                    </Field>

                    <StringListEditor
                      label={drawerMsgs.commonLabels.label}
                      items={app.highlights}
                      placeholder={messages.applications.defaultNewTag}
                      addLabel={messages.applications.addTagButton}
                      deleteAriaLabel={drawerMsgs.commonLabels.delete}
                      onChange={(highlights) => handleApplicationChange(idx, { highlights })}
                    />
                  </div>
                ))}
              </div>
            </SectionCard>
    </>
  );
}
