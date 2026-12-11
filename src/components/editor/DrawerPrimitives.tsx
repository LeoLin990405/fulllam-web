import { useEffect, useRef, useState, type ChangeEvent, type ReactNode } from 'react';
import { Image as ImageIcon, Plus, Sparkles, Trash2, Upload } from 'lucide-react';
import { IMAGE_PRESETS } from '../../data/imageCatalog';
import type { UiMessages } from '../../i18n/uiMessages';
import type { DrawerExtraText } from './drawerText';

export function SectionCard({
  title,
  action,
  children,
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-rule bg-white p-4">
      <div className="mb-3 flex items-center justify-between gap-2 border-b border-rule-subtle pb-2.5">
        <h3 className="text-sm font-semibold text-ink">{title}</h3>
        {action}
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block space-y-1">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-ink">{label}</span>
        {hint && <span className="text-[11px] text-ink-muted">{hint}</span>}
      </div>
      {children}
    </label>
  );
}

export const INPUT_CLASS =
  'w-full rounded-lg border border-rule bg-silica/75 px-3 py-1.5 text-sm text-ink transition-colors focus:border-teal focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-teal';

export const ADD_ACTION_CLASS =
  'btn-tactile inline-flex items-center gap-1 rounded-md border border-teal/25 bg-teal/10 px-2.5 py-1 text-xs font-semibold text-teal transition-colors hover:bg-teal/15 focus-visible:ring-2 focus-visible:ring-teal';

export const DELETE_ICON_CLASS =
  'btn-tactile rounded-lg p-1 text-ink-muted transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:ring-2 focus-visible:ring-teal';

export function StringListEditor({
  label,
  items,
  placeholder,
  addLabel,
  deleteAriaLabel,
  onChange,
  minItems = 0,
}: {
  label: string;
  items: string[];
  placeholder: string;
  addLabel: string;
  deleteAriaLabel: string;
  onChange: (next: string[]) => void;
  minItems?: number;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-ink">{label}</span>
        <button
          type="button"
          onClick={() => onChange([...items, placeholder])}
          className={ADD_ACTION_CLASS}
        >
          <Plus className="h-3 w-3" />
          <span>{addLabel}</span>
        </button>
      </div>
      <div className="space-y-1.5">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-1.5">
            <input
              type="text"
              value={item}
              onChange={(e) => {
                const next = [...items];
                next[idx] = e.target.value;
                onChange(next);
              }}
              className={INPUT_CLASS}
            />
            {items.length > minItems && (
              <button
                type="button"
                onClick={() => onChange(items.filter((_, i) => i !== idx))}
                className="btn-tactile rounded-lg p-1.5 text-ink-muted transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:ring-2 focus-visible:ring-teal"
                aria-label={deleteAriaLabel}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ImagePickerField({
  imageUrl,
  imageAlt,
  messages,
  extra,
  onChange,
  onToast,
}: {
  imageUrl: string;
  imageAlt: string;
  messages: UiMessages;
  extra: DrawerExtraText;
  onChange: (url: string, alt: string) => void;
  onToast: (msg: string) => void;
}) {
  const [showPresets, setShowPresets] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setImgFailed(false);
  }, [imageUrl]);

  const handleUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onToast(messages.common.toastInvalidImageFile);
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      onToast(messages.common.toastLargeImage);
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange(reader.result, imageAlt || file.name);
        onToast(messages.common.toastUploadedImage.replace('{name}', file.name));
      }
    };
    reader.onerror = () => {
      onToast(messages.common.toastReadError);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-2.5 rounded-lg border border-rule bg-silica/65 p-3">
      <div className="flex items-start gap-3">
        <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-lg border border-rule bg-silica">
          {imageUrl && !imgFailed ? (
            <img
              src={imageUrl}
              alt={imageAlt || extra.noPreview}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center text-[11px] text-ink-muted">
              <ImageIcon className="mb-1 h-4 w-4" />
              <span>{extra.noPreview}</span>
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <Field label={messages.drawer.commonLabels.url}>
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => onChange(e.target.value, imageAlt)}
              placeholder="https://..."
              className={INPUT_CLASS}
            />
          </Field>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowPresets((prev) => !prev)}
              className="btn-tactile inline-flex items-center gap-1 rounded-md border border-rule bg-white px-2.5 py-1 text-xs font-medium text-ink transition-colors hover:border-teal/50 hover:text-teal focus-visible:ring-2 focus-visible:ring-teal"
            >
              <Sparkles className="h-3 w-3" />
              <span>{showPresets ? extra.hidePresets : messages.drawer.commonLabels.presets}</span>
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="btn-tactile inline-flex items-center gap-1 rounded-md border border-rule bg-white px-2.5 py-1 text-xs font-medium text-ink transition-colors hover:border-teal/50 hover:text-teal focus-visible:ring-2 focus-visible:ring-teal"
            >
              <Upload className="h-3 w-3" />
              <span>{messages.drawer.commonLabels.upload}</span>
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleUpload}
              className="hidden"
            />
          </div>
        </div>
      </div>

      <Field label={messages.drawer.commonLabels.alt}>
        <input
          type="text"
          value={imageAlt}
          onChange={(e) => onChange(imageUrl, e.target.value)}
          placeholder={messages.common.altPlaceholder}
          className={INPUT_CLASS}
        />
      </Field>

      {showPresets && (
        <div className="grid max-h-48 grid-cols-2 gap-2 overflow-y-auto rounded-lg border border-rule bg-white p-2 sm:grid-cols-3">
          {IMAGE_PRESETS.map((preset) => {
            const active = preset.url === imageUrl;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  onChange(preset.url, preset.alt);
                  setShowPresets(false);
                  onToast(
                    messages.common.toastSwitchedPresetTemplate.replace('{label}', preset.label)
                  );
                }}
                className={`group overflow-hidden rounded-md border text-left transition-colors focus-visible:ring-2 focus-visible:ring-teal ${
                  active
                    ? 'border-teal ring-2 ring-teal/20'
                    : 'border-rule hover:border-teal/50'
                }`}
              >
                <div className="h-14 w-full overflow-hidden bg-silica">
                  <img
                    src={preset.url}
                    alt={preset.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <p className="truncate px-1.5 py-1 text-[11px] font-medium text-ink">
                  {preset.label}
                </p>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
