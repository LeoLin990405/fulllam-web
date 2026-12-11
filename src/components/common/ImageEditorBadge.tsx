import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type MouseEvent,
} from 'react';
import { Check, Image as ImageIcon, Link2, Upload, X } from 'lucide-react';
import { useSiteData } from '../../store/SiteDataContext';
import { IMAGE_PRESETS } from '../../data/imageCatalog';

export interface ImageEditorBadgeProps {
  imageUrl: string;
  imageAlt?: string;
  onChange: (url: string, alt?: string) => void;
  className?: string;
  position?: 'top-right' | 'bottom-right';
}

type EditorTab = 'presets' | 'url' | 'upload';

export function ImageEditorBadge({
  imageUrl,
  imageAlt = '',
  onChange,
  className = '',
  position = 'top-right',
}: ImageEditorBadgeProps) {
  const { editMode, showToast, messages } = useSiteData();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<EditorTab>('presets');
  const [urlInput, setUrlInput] = useState(imageUrl);
  const [altInput, setAltInput] = useState(imageAlt);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setUrlInput(imageUrl);
    setAltInput(imageAlt);
  }, [imageUrl, imageAlt]);

  useEffect(() => {
    if (!editMode) {
      setOpen(false);
    }
  }, [editMode]);

  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (e: globalThis.MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  if (!editMode) return null;

  const stopProp = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleApplyUrl = (e: MouseEvent) => {
    stopProp(e);
    const trimmed = urlInput.trim();
    if (!trimmed) {
      showToast(messages.common.toastInvalidUrl);
      return;
    }
    onChange(trimmed, altInput.trim() || imageAlt);
    setOpen(false);
    showToast(messages.common.toastUpdatedImage);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast(messages.common.toastInvalidImageFile);
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      showToast(messages.common.toastLargeImage);
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange(reader.result, altInput.trim() || file.name);
        setOpen(false);
        showToast(messages.common.toastUploadedImage.replace('{name}', file.name));
      }
    };
    reader.onerror = () => {
      showToast(messages.common.toastReadError);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const posClass = position === 'bottom-right' ? 'bottom-3 right-3' : 'top-3 right-3';

  return (
    <div
      ref={containerRef}
      onClick={stopProp}
      className={`absolute ${posClass} z-30 ${className}`}
    >
      <button
        type="button"
        onClick={(e) => {
          stopProp(e);
          setOpen((prev) => !prev);
        }}
        className="inline-flex items-center gap-1.5 rounded-full bg-obsidian/90 px-3 py-1.5 text-xs font-medium text-ink-on-dark shadow-lg ring-1 ring-white/15 backdrop-blur transition-[background-color,transform] duration-150 hover:bg-teal active:scale-[0.97]"
      >
        <ImageIcon className="h-3.5 w-3.5" />
        <span>{messages.common.imageBadgeBtn}</span>
      </button>

      {open && (
        <div
          onClick={stopProp}
          className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl border border-rule bg-white p-3.5 text-ink shadow-2xl"
        >
          <div className="mb-2.5 flex items-center justify-between border-b border-rule-subtle pb-2">
            <span className="text-xs font-semibold text-ink">
              {messages.common.imageEditorTitle}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded p-1 text-ink-muted hover:bg-silica hover:text-ink"
              aria-label={messages.common.imageCloseAria}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mb-3 grid grid-cols-3 gap-1 rounded-lg bg-silica p-1 text-xs font-medium">
            <button
              type="button"
              onClick={() => setTab('presets')}
              className={`rounded-md py-1.5 transition ${
                tab === 'presets'
                  ? 'bg-white text-teal shadow-sm'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              {messages.common.tabPresets}
            </button>
            <button
              type="button"
              onClick={() => setTab('url')}
              className={`rounded-md py-1.5 transition ${
                tab === 'url'
                  ? 'bg-white text-teal shadow-sm'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              {messages.common.tabUrl}
            </button>
            <button
              type="button"
              onClick={() => setTab('upload')}
              className={`rounded-md py-1.5 transition ${
                tab === 'upload'
                  ? 'bg-white text-teal shadow-sm'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              {messages.common.tabUpload}
            </button>
          </div>

          {tab === 'presets' && (
            <div className="max-h-64 space-y-1.5 overflow-y-auto pr-1">
              {IMAGE_PRESETS.map((preset) => {
                const selected = preset.url === imageUrl;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      onChange(preset.url, preset.alt);
                      setOpen(false);
                      showToast(
                        messages.common.toastSwitchedPresetTemplate.replace('{label}', preset.label)
                      );
                    }}
                    className={`flex w-full items-center gap-2.5 rounded-lg border p-1.5 text-left transition ${
                      selected
                        ? 'border-teal bg-teal/[0.06]'
                        : 'border-rule hover:border-teal/50 hover:bg-silica'
                    }`}
                  >
                    <img
                      src={preset.url}
                      alt={preset.alt}
                      className="h-11 w-16 shrink-0 rounded object-cover bg-silica"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-medium text-ink">{preset.label}</p>
                      <p className="truncate text-[11px] text-ink-muted">{preset.credit}</p>
                    </div>
                    {selected && <Check className="h-4 w-4 shrink-0 text-teal" />}
                  </button>
                );
              })}
            </div>
          )}

          {tab === 'url' && (
            <div className="space-y-2.5">
              <div>
                <label className="mb-1 block text-[11px] font-medium text-ink-muted">
                  {messages.common.urlLabel}
                </label>
                <div className="flex items-center gap-1.5 rounded-lg border border-rule px-2.5 py-1.5 focus-within:border-teal">
                  <Link2 className="h-3.5 w-3.5 shrink-0 text-ink-muted" />
                  <input
                    type="url"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder="https://..."
                    className="w-full text-xs text-ink outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-medium text-ink-muted">
                  {messages.common.altLabel}
                </label>
                <input
                  type="text"
                  value={altInput}
                  onChange={(e) => setAltInput(e.target.value)}
                  placeholder={messages.common.altPlaceholder}
                  className="w-full rounded-lg border border-rule px-2.5 py-1.5 text-xs text-ink outline-none focus:border-teal"
                />
              </div>
              <button
                type="button"
                onClick={handleApplyUrl}
                className="w-full rounded-lg bg-ink py-1.5 text-xs font-medium text-ink-on-dark transition-[background-color,transform] duration-150 hover:bg-obsidian-elevated active:scale-[0.97]"
              >
                {messages.common.applyUrlBtn}
              </button>
            </div>
          )}

          {tab === 'upload' && (
            <div className="space-y-2.5">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex w-full flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-dashed border-rule bg-silica px-4 py-6 text-center transition hover:border-teal hover:bg-teal/[0.05] active:scale-[0.98]"
              >
                <Upload className="h-5 w-5 text-teal" />
                <span className="text-xs font-medium text-ink">
                  {messages.common.uploadTitle}
                </span>
                <span className="text-[11px] text-ink-muted">
                  {messages.common.uploadHint}
                </span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
