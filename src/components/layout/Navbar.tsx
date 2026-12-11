import { useEffect, useState } from 'react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import {
  Check,
  ChevronDown,
  Globe,
  Menu,
  Pencil,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useSiteData } from '../../store/SiteDataContext';
import { LOCALE_OPTIONS, type UiMessages } from '../../i18n/uiMessages';
import { EditableText } from '../common/EditableText';
import { ScrollProgressBar, SpringPillIndicator } from '../common/MotionPrimitives';

interface NavSectionSpec {
  id: string;
  href: string;
  labelKey: keyof Pick<
    UiMessages['nav'],
    'home' | 'benefits' | 'applications' | 'products' | 'technology' | 'spectrum' | 'contact'
  >;
}

const NAV_SECTION_SPECS: NavSectionSpec[] = [
  { id: 'home', href: '#home', labelKey: 'home' },
  { id: 'benefits', href: '#benefits', labelKey: 'benefits' },
  { id: 'applications', href: '#applications', labelKey: 'applications' },
  { id: 'products', href: '#products', labelKey: 'products' },
  { id: 'technology', href: '#technology', labelKey: 'technology' },
  { id: 'spectrum', href: '#spectrum', labelKey: 'spectrum' },
  { id: 'contact', href: '#contact', labelKey: 'contact' },
];

function OpticalPrismMark() {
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

export function Navbar() {
  const { locale, setLocale, messages, data, editMode, setEditMode, openDrawerAt, updateSection } =
    useSiteData();
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeLocaleOption =
    LOCALE_OPTIONS.find((opt) => opt.code === locale) ?? LOCALE_OPTIONS[0];

  const navLinks = NAV_SECTION_SPECS.map((spec) => ({
    id: spec.id,
    href: spec.href,
    label: messages.nav[spec.labelKey],
  }));

  useEffect(() => {
    const sectionIds = NAV_SECTION_SPECS.map((item) => item.id);
    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        let bestId = '';
        let bestRatio = 0;
        for (const id of sectionIds) {
          const r = ratios.get(id) ?? 0;
          if (r > bestRatio) {
            bestRatio = r;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveId(bestId);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      }
    );

    const observedElements: Element[] = [];
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
        observedElements.push(el);
      }
    }

    return () => {
      for (const el of observedElements) {
        observer.unobserve(el);
      }
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 obsidian-glass border-b border-white/[0.08] text-[#f4f6f9]">
      <ScrollProgressBar />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={(e) => {
            if (editMode) {
              e.preventDefault();
              return;
            }
            handleNavClick('home');
          }}
          className="flex shrink-0 items-center gap-2.5 rounded-lg text-[#f4f6f9] transition-colors focus-visible:ring-2 focus-visible:ring-[#00b4d8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090c12]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#00b4d8]/50 bg-[#111622] text-[#00b4d8]">
            <OpticalPrismMark />
          </span>
          <div className="flex flex-col leading-none">
            <EditableText
              as="span"
              value={data.brand.name}
              onChange={(nextName) =>
                updateSection('brand', { ...data.brand, name: nextName })
              }
              className="font-display text-base font-bold tracking-tight text-[#f4f6f9] hover:!bg-white/10"
              ariaLabel={messages.common.editableAria}
            />
            <span className="mt-0.5 hidden font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#9ba4b5] sm:inline">
              {messages.nav.brandSublabel}
            </span>
          </div>
        </a>

        <nav
          aria-label={messages.nav.ariaNav}
          className="hidden items-center gap-0.5 xl:flex xl:gap-1"
        >
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => handleNavClick(link.id)}
                className={`relative rounded-md px-2 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-[#00b4d8] focus-visible:ring-offset-1 focus-visible:ring-offset-[#090c12] xl:px-2.5 xl:text-sm ${
                  isActive
                    ? 'text-[#f4f6f9]'
                    : 'text-[#9ba4b5] hover:bg-white/[0.05] hover:text-[#f4f6f9]'
                }`}
              >
                {isActive && (
                  <SpringPillIndicator
                    layoutId="navbar-active-pill"
                    className="absolute inset-0 rounded-md border border-white/[0.14] bg-white/[0.09]"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2 whitespace-nowrap">
          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <button
                type="button"
                aria-label={messages.nav.languageLabel}
                className="group inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-1.5 text-xs font-medium whitespace-nowrap text-[#f4f6f9] transition-colors hover:bg-white/[0.1] focus-visible:ring-2 focus-visible:ring-[#00b4d8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090c12]"
              >
                <Globe className="h-3.5 w-3.5 text-[#00b4d8]" aria-hidden="true" />
                <span>{activeLocaleOption.shortLabel}</span>
                <ChevronDown
                  className="h-3.5 w-3.5 text-[#9ba4b5] transition-transform duration-200 group-data-[state=open]:rotate-180"
                  aria-hidden="true"
                />
              </button>
            </DropdownMenu.Trigger>

            <DropdownMenu.Portal>
              <DropdownMenu.Content
                align="end"
                sideOffset={8}
                aria-label={messages.nav.languageLabel}
                className="z-50 w-48 origin-top-right rounded-xl border border-white/[0.12] bg-[#111622] p-1.5 text-[#f4f6f9] shadow-2xl focus-visible:outline-none"
              >
                {LOCALE_OPTIONS.map((opt) => {
                  const isSelected = opt.code === locale;
                  return (
                    <DropdownMenu.Item
                      key={opt.code}
                      onSelect={() => setLocale(opt.code)}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors select-none focus-visible:ring-2 focus-visible:ring-[#00b4d8] focus-visible:outline-none data-[highlighted]:bg-white/[0.08] data-[highlighted]:text-[#f4f6f9] data-[highlighted]:outline-none ${
                        isSelected
                          ? 'bg-white/[0.09] font-semibold text-[#f4f6f9]'
                          : 'text-[#9ba4b5]'
                      }`}
                    >
                      <div className="flex flex-col">
                        <span>{opt.nativeLabel}</span>
                        <span className="font-mono text-[10px] font-medium text-[#9ba4b5]/75">
                          {opt.regionTag}
                        </span>
                      </div>
                      {isSelected && (
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#00b4d8]" aria-hidden="true" />
                      )}
                    </DropdownMenu.Item>
                  );
                })}
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>

          <button
            type="button"
            onClick={() => setEditMode((prev) => !prev)}
            aria-pressed={editMode}
            className={`btn-tactile inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-[#00b4d8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090c12] sm:px-3.5 ${
              editMode
                ? 'bg-[#00b4d8] font-semibold text-[#090c12] hover:bg-[#22c5e6]'
                : 'border border-white/15 bg-white/[0.05] font-medium text-[#f4f6f9] hover:bg-white/[0.1]'
            }`}
          >
            <Pencil className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{editMode ? messages.nav.editExit : messages.nav.editEnter}</span>
          </button>

          <button
            type="button"
            onClick={() => openDrawerAt('hero')}
            className="btn-tactile hidden shrink-0 items-center gap-1.5 rounded-full bg-[#f4f6f9] px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap text-[#090c12] transition-colors hover:bg-white focus-visible:ring-2 focus-visible:ring-[#00b4d8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090c12] sm:inline-flex"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-[#0e7490]" aria-hidden="true" />
            <span>{messages.nav.dataStudio}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? messages.nav.menuClose : messages.nav.menuOpen}
            className="inline-flex shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] p-2 text-[#f4f6f9] transition-colors hover:bg-white/[0.1] focus-visible:ring-2 focus-visible:ring-[#00b4d8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090c12] xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#090c12] px-4 py-3 text-[#f4f6f9] xl:hidden">
          <nav aria-label={messages.nav.ariaNav} className="grid grid-cols-2 gap-1.5">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => handleNavClick(link.id)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-[#00b4d8] ${
                    isActive
                      ? 'border border-white/[0.14] bg-white/[0.09] text-[#f4f6f9]'
                      : 'text-[#9ba4b5] hover:bg-white/[0.05] hover:text-[#f4f6f9]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="mt-3 border-t border-white/[0.08] pt-3">
            <p className="mb-2 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#9ba4b5]">
              <Globe className="h-3.5 w-3.5 text-[#00b4d8]" aria-hidden="true" />
              <span>{messages.nav.languageLabel}</span>
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {LOCALE_OPTIONS.map((opt) => {
                const isSelected = opt.code === locale;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setLocale(opt.code)}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-[#00b4d8] ${
                      isSelected
                        ? 'border-[#00b4d8]/60 bg-[#00b4d8]/15 text-[#00b4d8]'
                        : 'border-white/15 bg-white/[0.04] text-[#9ba4b5] hover:bg-white/[0.08] hover:text-[#f4f6f9]'
                    }`}
                  >
                    {opt.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2 border-t border-white/[0.08] pt-3 sm:hidden">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openDrawerAt('hero');
              }}
              className="btn-tactile flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#f4f6f9] px-3 py-2 text-xs font-semibold text-[#090c12] transition-colors hover:bg-white focus-visible:ring-2 focus-visible:ring-[#00b4d8]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#0e7490]" aria-hidden="true" />
              <span>{messages.nav.dataStudio}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
