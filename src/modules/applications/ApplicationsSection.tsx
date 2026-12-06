import { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { useSiteData } from '../../store/SiteDataContext';
import { IMAGE_CATALOG } from '../../data/imageCatalog';
import type { ApplicationItem } from '../../types/siteData';
import { EditableText } from '../../components/common/EditableText';
import { ImageEditorBadge } from '../../components/common/ImageEditorBadge';
import { SectionShell } from '../../components/common/SectionShell';

function ApplicationCardImage({
  item,
  editMode,
  onImageChange,
}: {
  item: ApplicationItem;
  editMode: boolean;
  onImageChange: (url: string, alt?: string) => void;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const fallbackUrl =
    IMAGE_CATALOG.applications.smartphones.fallbackUrl ??
    IMAGE_CATALOG.heroShowcase.fallbackUrl ??
    IMAGE_CATALOG.heroShowcase.url;

  const displayUrl = failedSrc === item.imageUrl ? fallbackUrl : item.imageUrl;

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111622]">
      <img
        src={displayUrl}
        alt={item.imageAlt}
        width={800}
        height={500}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => {
          if (failedSrc !== item.imageUrl) {
            setFailedSrc(item.imageUrl);
          }
        }}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
      {editMode && (
        <ImageEditorBadge
          imageUrl={item.imageUrl}
          imageAlt={item.imageAlt}
          onChange={onImageChange}
          position="top-right"
        />
      )}
    </div>
  );
}

export function ApplicationsSection() {
  const { messages, data, editMode, updateSection, showToast } = useSiteData();
  const { applications } = data;

  const handleUpdateItem = (id: string, patch: Partial<ApplicationItem>) => {
    updateSection(
      'applications',
      applications.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const handleDeleteItem = (id: string) => {
    if (applications.length <= 1) return;
    updateSection(
      'applications',
      applications.filter((item) => item.id !== id)
    );
    showToast(messages.applications.toastDeleted);
  };

  const handleAddItem = () => {
    const preset = IMAGE_CATALOG.applications.smartphones;
    const newItem: ApplicationItem = {
      id: `app-${Date.now()}`,
      title: messages.applications.defaultNewTitle,
      category: messages.applications.defaultNewCategory,
      description: messages.applications.defaultNewDesc,
      highlights: [messages.applications.defaultNewTag],
      imageUrl: preset.url,
      imageAlt: preset.alt,
    };
    updateSection('applications', [...applications, newItem]);
    showToast(messages.applications.toastAdded);
  };

  const handleUpdateHighlight = (item: ApplicationItem, idx: number, val: string) => {
    const nextHighlights = item.highlights.map((h, i) => (i === idx ? val : h));
    handleUpdateItem(item.id, { highlights: nextHighlights });
  };

  const handleRemoveHighlight = (item: ApplicationItem, idx: number) => {
    if (item.highlights.length <= 1) return;
    handleUpdateItem(item.id, {
      highlights: item.highlights.filter((_, i) => i !== idx),
    });
  };

  const handleAddHighlight = (item: ApplicationItem) => {
    handleUpdateItem(item.id, {
      highlights: [...item.highlights, messages.applications.defaultNewTag],
    });
  };

  return (
    <SectionShell
      id="applications"
      surface="silica"
      indexLabel="02"
      tag={messages.applications.sectionTag}
      title={messages.applications.sectionTitle}
      subtitle={messages.applications.sectionSubtitle}
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {applications.map((item) => (
          <article
            key={item.id}
            className="group relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce0d9] bg-white transition-colors hover:border-[#0e7490]/50"
          >
            {editMode && applications.length > 1 && (
              <button
                type="button"
                onClick={() => handleDeleteItem(item.id)}
                title={messages.applications.deleteTitle}
                aria-label={`${messages.applications.deleteTitle}: ${item.title}`}
                className="absolute top-3 left-3 z-30 inline-flex items-center gap-1 rounded-full bg-[#090c12]/85 px-2.5 py-1 text-xs font-medium text-[#f4f6f9] backdrop-blur transition-colors hover:bg-rose-600 focus-visible:ring-2 focus-visible:ring-white"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>{messages.drawer.commonLabels.delete}</span>
              </button>
            )}

            <ApplicationCardImage
              item={item}
              editMode={editMode}
              onImageChange={(url, alt) =>
                handleUpdateItem(item.id, {
                  imageUrl: url,
                  imageAlt: alt ?? item.imageAlt,
                })
              }
            />

            <div className="flex min-w-0 flex-1 flex-col p-6">
              <div className="mb-2">
                <EditableText
                  as="span"
                  value={item.category}
                  onChange={(val) => handleUpdateItem(item.id, { category: val })}
                  className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0e7490]"
                  ariaLabel={messages.common.editableAria}
                />
              </div>

              <EditableText
                as="h3"
                value={item.title}
                onChange={(val) => handleUpdateItem(item.id, { title: val })}
                className="font-display text-lg font-bold tracking-tight text-[#0b0f17]"
                ariaLabel={messages.common.editableAria}
              />

              <EditableText
                as="p"
                multiline
                value={item.description}
                onChange={(val) => handleUpdateItem(item.id, { description: val })}
                className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[#4a5260]"
                ariaLabel={messages.common.editMultiAria}
              />

              <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-[#e2e5df] pt-4">
                {item.highlights.map((tag, idx) => (
                  <span
                    key={`${item.id}-tag-${idx}`}
                    className="inline-flex items-center gap-1 rounded border border-[#dce0d9] bg-[#f4f5f2] px-2 py-0.5 font-mono text-[11px] font-medium text-[#4a5260]"
                  >
                    <EditableText
                      as="span"
                      value={tag}
                      onChange={(val) => handleUpdateHighlight(item, idx, val)}
                      ariaLabel={messages.common.editableAria}
                    />
                    {editMode && item.highlights.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveHighlight(item, idx)}
                        title={messages.applications.removeTagTitle}
                        aria-label={messages.applications.removeTagTitle}
                        className="rounded-full p-0.5 text-[#4a5260] transition-colors hover:bg-[#dce0d9] hover:text-rose-600 focus-visible:ring-2 focus-visible:ring-rose-500"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    )}
                  </span>
                ))}

                {editMode && (
                  <button
                    type="button"
                    onClick={() => handleAddHighlight(item)}
                    className="inline-flex items-center gap-0.5 rounded border border-dashed border-[#0e7490]/50 px-2 py-0.5 font-mono text-[11px] font-medium text-[#0e7490] transition-colors hover:border-[#0e7490] hover:bg-[#0e7490]/[0.06] focus-visible:ring-2 focus-visible:ring-[#0e7490]"
                  >
                    <Plus className="h-3 w-3" />
                    <span>{messages.applications.addTagButton}</span>
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}

        {editMode && (
          <button
            type="button"
            onClick={handleAddItem}
            className="flex min-h-[340px] flex-col items-center justify-center gap-2.5 rounded-xl border-2 border-dashed border-[#0e7490]/45 bg-white/60 p-6 text-[#0e7490] transition-colors hover:border-[#0e7490] hover:bg-[#0e7490]/[0.05] focus-visible:ring-2 focus-visible:ring-[#0e7490]"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#0e7490]/30 bg-white text-[#0e7490]">
              <Plus className="h-5 w-5" />
            </span>
            <span className="text-sm font-semibold">+ {messages.applications.addButton}</span>
          </button>
        )}
      </div>
    </SectionShell>
  );
}
