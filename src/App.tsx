import {
  Component,
  Suspense,
  lazy,
  useEffect,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
} from 'react';
import {
  AlertTriangle,
  Database,
  Download,
  Globe,
  Pencil,
  RotateCcw,
  X,
} from 'lucide-react';
import { MotionConfig } from 'motion/react';
import { TooltipProvider } from '@radix-ui/react-tooltip';
import { Toaster, toast } from 'sonner';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { LOCALE_OPTIONS, type UiMessages } from './i18n/uiMessages';
import { ApplicationsSection } from './modules/applications/ApplicationsSection';
import { BenefitsSection } from './modules/benefits/BenefitsSection';
import { ContactSection } from './modules/contact/ContactSection';
import { HeroSection } from './modules/hero/HeroSection';
import { ProductPortfolioSection } from './modules/products/ProductPortfolioSection';
import { StatsSection } from './modules/stats/StatsSection';
import { TechnologySection } from './modules/technology/TechnologySection';
import { useSiteData } from './store/SiteDataContext';
import { clearSiteData } from './utils/storage';

/**
 * The spectrum workbench pulls in Chart.js and the Excel pipeline, so it is
 * split out of the entry chunk and only fetched once the reader gets near it.
 * The wrapper keeps the `#spectrum` anchor (nav, footer and hero quick-jumps
 * resolve against it) and reserves space so the section swaps in without a
 * visible jump.
 */
const SpectrumSection = lazy(() =>
  import('./modules/spectrum/SpectrumSection').then((m) => ({ default: m.SpectrumSection }))
);

/** The data studio is the largest single module and is only needed on demand. */
const DataStudioDrawer = lazy(() =>
  import('./components/editor/DataStudioDrawer').then((m) => ({ default: m.DataStudioDrawer }))
);

function DeferredDataStudio() {
  const { drawerOpen } = useSiteData();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (drawerOpen) setMounted(true);
  }, [drawerOpen]);

  if (!mounted) return null;
  return (
    <Suspense fallback={null}>
      <DataStudioDrawer />
    </Suspense>
  );
}

function DeferredSpectrumSection() {
  const anchorRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = anchorRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '800px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div id="spectrum" ref={anchorRef} className="scroll-mt-[5.5rem] bg-[#090c12]">
      {shouldLoad ? (
        <Suspense
          fallback={
            <div
              className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8"
              aria-busy="true"
              aria-live="polite"
            >
              <p className="font-mono text-xs tracking-wider text-[#9ba4b5] uppercase">
                05 · Optical Performance
              </p>
            </div>
          }
        >
          <SpectrumSection id={undefined} />
        </Suspense>
      ) : (
        <div className="h-[100vh]" aria-hidden="true" />
      )}
    </div>
  );
}

interface ErrorBoundaryProps {
  children: ReactNode;
  messages: UiMessages['errorBoundary'];
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || '',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('FullLam UI ErrorBoundary caught:', error, info);
  }

  private handleResetAndReload = () => {
    clearSiteData();
    window.location.reload();
  };

  render(): ReactNode {
    const { messages } = this.props;
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#f4f5f2] px-6 text-[#0b0f17]">
          <div className="max-w-md rounded-2xl border border-[#dce0d9] bg-white p-6 text-center shadow-lg">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-red-200 bg-red-50 text-red-600">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h1 className="font-display text-lg font-bold text-[#0b0f17]">{messages.heading}</h1>
            <p className="mt-2 text-sm text-[#4a5260]">
              {this.state.errorMessage || messages.fallbackMessage}
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="btn-tactile rounded-lg border border-[#dce0d9] bg-white px-4 py-2 text-sm font-medium text-[#0b0f17] transition-colors hover:bg-[#f4f5f2] focus-visible:ring-2 focus-visible:ring-[#0e7490]"
              >
                {messages.reloadBtn}
              </button>
              <button
                type="button"
                onClick={this.handleResetAndReload}
                className="btn-tactile rounded-lg bg-[#0b0f17] px-4 py-2 text-sm font-semibold text-[#f4f6f9] transition-colors hover:bg-[#111622] focus-visible:ring-2 focus-visible:ring-[#0e7490]"
              >
                {messages.resetAndReloadBtn}
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function ErrorBoundaryWithLocale({ children }: { children: ReactNode }) {
  const { messages } = useSiteData();
  return <ErrorBoundary messages={messages.errorBoundary}>{children}</ErrorBoundary>;
}

function EditModeBanner() {
  const {
    locale,
    messages,
    editMode,
    setEditMode,
    openDrawerAt,
    exportJson,
    resetCurrentLocale,
    showToast,
  } = useSiteData();
  const [confirmingReset, setConfirmingReset] = useState(false);

  if (!editMode) return null;

  const activeLocaleOption = LOCALE_OPTIONS.find((item) => item.code === locale);
  const banner = messages.editBanner;

  const handleExportJson = () => {
    const json = exportJson();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `fulllam-site-data-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showToast(messages.context.exportJsonToast);
  };

  return (
    <div className="sticky top-16 z-30 border-b border-[#00b4d8]/30 bg-[#0d1924] text-[#f4f6f9]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium sm:text-sm">
          <Pencil className="h-4 w-4 shrink-0 text-[#00b4d8]" />
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00b4d8]/30 bg-[#00b4d8]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#00b4d8]">
            <Globe className="h-3 w-3 text-[#00b4d8]" />
            <span>{banner.editingLocaleLabel}:</span>
            <span>{activeLocaleOption?.nativeLabel ?? locale}</span>
          </span>
          <span className="text-[#f4f6f9]/90">{banner.activeMessage}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => openDrawerAt('hero')}
            className="btn-tactile inline-flex items-center gap-1 rounded-full border border-white/[0.14] bg-white/[0.06] px-3 py-1 text-xs font-semibold text-[#f4f6f9] transition-colors hover:bg-white/[0.12] focus-visible:ring-2 focus-visible:ring-[#00b4d8]"
          >
            <Database className="h-3.5 w-3.5 text-[#00b4d8]" />
            <span>{banner.openStudio}</span>
          </button>

          <button
            type="button"
            onClick={handleExportJson}
            className="btn-tactile inline-flex items-center gap-1 rounded-full border border-white/[0.14] bg-white/[0.06] px-3 py-1 text-xs font-semibold text-[#f4f6f9] transition-colors hover:bg-white/[0.12] focus-visible:ring-2 focus-visible:ring-[#00b4d8]"
          >
            <Download className="h-3.5 w-3.5 text-[#00b4d8]" />
            <span>{banner.exportJson}</span>
          </button>

          {!confirmingReset ? (
            <button
              type="button"
              onClick={() => setConfirmingReset(true)}
              className="btn-tactile inline-flex items-center gap-1 rounded-full border border-white/[0.14] bg-white/[0.06] px-3 py-1 text-xs font-semibold text-[#f4f6f9] transition-colors hover:border-red-400/40 hover:bg-red-500/20 focus-visible:ring-2 focus-visible:ring-[#00b4d8]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{banner.resetLabel}</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-1.5 rounded-full border border-red-400/40 bg-red-950/90 px-2.5 py-0.5 text-xs font-semibold text-[#f4f6f9]">
              <span>{banner.confirmPrompt}</span>
              <button
                type="button"
                onClick={() => {
                  resetCurrentLocale();
                  setConfirmingReset(false);
                }}
                className="btn-tactile rounded-full bg-red-500 px-2 py-0.5 text-white transition-colors hover:bg-red-400 focus-visible:ring-2 focus-visible:ring-[#00b4d8]"
              >
                {banner.confirmYes}
              </button>
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="btn-tactile rounded-full px-1.5 py-0.5 text-[#f4f6f9]/85 transition-colors hover:text-[#f4f6f9] focus-visible:ring-2 focus-visible:ring-[#00b4d8]"
              >
                {banner.confirmCancel}
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              setConfirmingReset(false);
              setEditMode(false);
            }}
            className="btn-tactile inline-flex items-center gap-1 rounded-full bg-[#f4f6f9] px-3 py-1 text-xs font-semibold text-[#090c12] transition-colors hover:bg-white focus-visible:ring-2 focus-visible:ring-[#00b4d8]"
          >
            <X className="h-3.5 w-3.5" />
            <span>{banner.exitEdit}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function SkipToMainLink() {
  const { messages } = useSiteData();
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-[#0b0f17] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#f4f6f9] focus:shadow-lg focus:ring-2 focus:ring-[#00b4d8]"
    >
      {messages.nav.skipToMain}
    </a>
  );
}

function ToastBridge() {
  const { toastMessage } = useSiteData();
  useEffect(() => {
    if (toastMessage) {
      toast.success(toastMessage);
    }
  }, [toastMessage]);
  return null;
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <TooltipProvider delayDuration={200}>
        <ErrorBoundaryWithLocale>
          <div className="min-h-screen bg-[#f4f5f2] text-[#0b0f17] antialiased">
            <SkipToMainLink />
            <Navbar />
            <EditModeBanner />
            <main id="main-content" tabIndex={-1}>
              <HeroSection />
              <BenefitsSection />
              <ApplicationsSection />
              <ProductPortfolioSection />
              <TechnologySection />
              <StatsSection />
              <DeferredSpectrumSection />
              <ContactSection />
            </main>
            <Footer />
            <DeferredDataStudio />
            <ToastBridge />
            <Toaster position="bottom-right" richColors closeButton />
          </div>
        </ErrorBoundaryWithLocale>
      </TooltipProvider>
    </MotionConfig>
  );
}

export default App;
