import { Globe, Pencil, SlidersHorizontal } from 'lucide-react';
import { useSiteData } from '../../store/SiteDataContext';
import { LOCALE_OPTIONS } from '../../i18n/uiMessages';
import type { Locale } from '../../types/siteData';
import { EditableText } from '../common/EditableText';

const PHOTO_CREDIT_BY_LOCALE: Record<Locale, string> = {
  'zh-CN':
    '光学实验与行业摄影素材源自 Wikimedia Commons 与 StockSnap.io（CC BY / CC BY-SA / CC0 / Public Domain）',
  en: 'Optical & display photography sourced via Wikimedia Commons and StockSnap.io (CC BY / CC BY-SA / CC0 / Public Domain)',
  ja: '光学・ディスプレイ写真素材出典：Wikimedia Commons、StockSnap.io（CC BY / CC BY-SA / CC0 / Public Domain）',
};

function FooterPrismMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polygon points="12 3 21 18 3 18" />
      <line x1="7.5" y1="12.5" x2="16.5" y2="12.5" />
    </svg>
  );
}

export function Footer() {
  const { locale, setLocale, messages, data, editMode, setEditMode, openDrawerAt, updateSection } =
    useSiteData();

  const footerLinks = [
    { href: '#home', label: messages.nav.home },
    { href: '#benefits', label: messages.nav.benefits },
    { href: '#applications', label: messages.nav.applications },
    { href: '#products', label: messages.nav.products },
    { href: '#technology', label: messages.nav.technology },
    { href: '#spectrum', label: messages.nav.spectrum },
    { href: '#contact', label: messages.nav.contact },
  ];

  return (
    <footer className="border-t border-white/[0.08] bg-[#070a0f] text-ink-muted-on-dark">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan/50 bg-obsidian-elevated text-cyan">
                <FooterPrismMark />
              </span>
              <EditableText
                as="span"
                value={data.brand.name}
                onChange={(nextName) =>
                  updateSection('brand', { ...data.brand, name: nextName })
                }
                className="font-display text-lg font-bold tracking-tight text-ink-on-dark hover:!bg-white/10"
                ariaLabel={messages.common.editableAria}
              />
            </div>

            <EditableText
              as="p"
              multiline
              value={data.brand.tagline}
              onChange={(nextTagline) =>
                updateSection('brand', { ...data.brand, tagline: nextTagline })
              }
              className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted-on-dark hover:!bg-white/10"
              ariaLabel={messages.common.editMultiAria}
            />

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => openDrawerAt('spectrum')}
                className="btn-tactile inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-ink-on-dark transition-colors hover:border-cyan/50 hover:bg-white/[0.08] hover:text-cyan focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#070a0f]"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
                <span>{messages.footer.openStudioBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => setEditMode((prev) => !prev)}
                aria-pressed={editMode}
                className={`btn-tactile inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs transition-colors focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#070a0f] ${
                  editMode
                    ? 'bg-cyan font-semibold text-obsidian hover:bg-[#22c5e6]'
                    : 'border border-white/15 bg-white/[0.04] font-medium text-ink-muted-on-dark hover:bg-white/[0.08] hover:text-ink-on-dark'
                }`}
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {editMode ? messages.footer.editExitBtn : messages.footer.editEnterBtn}
                </span>
              </button>
            </div>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted-on-dark">
              {messages.footer.navHeading}
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {footerLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="rounded text-ink-muted-on-dark transition-colors hover:text-cyan focus-visible:text-cyan focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#070a0f]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted-on-dark">
              {messages.footer.summaryHeading}
            </h3>
            <dl className="mt-4 space-y-2.5 text-xs text-ink-muted-on-dark">
              <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-2">
                <dt>{messages.footer.currentMaterialLabel}</dt>
                <dd className="truncate font-mono font-medium tabular-nums text-ink-on-dark">
                  {data.spectrum.materialName}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-2">
                <dt>{messages.footer.scanRangeLabel}</dt>
                <dd className="font-mono font-medium tabular-nums text-ink-on-dark">
                  {data.spectrum.minNm}–{data.spectrum.maxNm} nm
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt>{messages.footer.emailLabel}</dt>
                <dd className="truncate font-mono font-medium tabular-nums text-cyan">
                  {data.contact.email}
                </dd>
              </div>
            </dl>

            <div className="mt-5 border-t border-white/[0.08] pt-4">
              <p className="mb-2 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted-on-dark">
                <Globe className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
                <span>{messages.footer.languageHeading}</span>
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                {LOCALE_OPTIONS.map((opt) => {
                  const isActive = locale === opt.code;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setLocale(opt.code)}
                      className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#070a0f] ${
                        isActive
                          ? 'border-cyan/60 bg-cyan/15 text-cyan'
                          : 'border-white/15 bg-white/[0.03] text-ink-muted-on-dark hover:border-white/25 hover:text-ink-on-dark'
                      }`}
                    >
                      {opt.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/[0.08] pt-6 text-xs text-ink-muted-on-dark/80 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <EditableText
              as="p"
              value={data.brand.copyright}
              onChange={(nextCopyright) =>
                updateSection('brand', { ...data.brand, copyright: nextCopyright })
              }
              className="text-xs text-ink-muted-on-dark/85 hover:!bg-white/10"
              ariaLabel={messages.common.editableAria}
            />
            <p className="font-mono text-[11px] text-ink-muted-on-dark/65">
              {PHOTO_CREDIT_BY_LOCALE[locale]}
            </p>
          </div>
          <a
            href="#home"
            className="shrink-0 rounded font-mono text-xs font-medium text-ink-muted-on-dark transition-colors hover:text-cyan focus-visible:text-cyan focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#070a0f]"
          >
            {messages.footer.backToTop} ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
