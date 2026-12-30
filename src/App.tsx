import { useEffect, useState } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { BUSINESS, type PageRoute } from './data/restaurant';
import { CartProvider, useCart } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { MenuPage } from './pages/MenuPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { LocationPage } from './pages/LocationPage';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'about',
  'menu',
  'gallery',
  'contact',
  'location',
];

function parseRouteFromHash(): PageRoute {
  const cleaned = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (!cleaned) return 'home';
  const candidate = cleaned.split('/')[0] as PageRoute;
  return VALID_ROUTES.includes(candidate) ? candidate : 'home';
}

function setMetaContent(selector: string, content: string): void {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) el.setAttribute('content', content);
}

function CartAddedToast() {
  const { toastItemName, dismissToast, openDrawer } = useCart();

  if (!toastItemName) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-5 right-20 z-30 mx-auto flex max-w-sm items-center justify-between gap-3 rounded-sm border border-[#D4A548]/60 bg-[#1c1b18] px-4 py-3 text-xs text-[#F5EFE6] shadow-xl sm:right-auto animate-fade-rise"
    >
      <div className="min-w-0">
        <p className="truncate font-medium text-[#F5EFE6]">
          Added <span className="text-[#D4A548]">{toastItemName}</span>
        </p>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => {
            dismissToast();
            openDrawer();
          }}
          className="inline-flex items-center gap-1 font-semibold text-[#D4A548] underline underline-offset-4 hover:text-[#E0B866]"
        >
          <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
          <span>View Bag</span>
        </button>
        <button
          type="button"
          onClick={dismissToast}
          aria-label="Dismiss notification"
          className="inline-flex h-7 w-7 items-center justify-center rounded-sm text-[#9c9282] hover:text-[#F5EFE6]"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function AppShell() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    parseRouteFromHash(),
  );
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  // Listen for browser back/forward navigation
  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(parseRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Listen for Google Maps Platform quota exhaustion events
  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () =>
      window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  // Sync per-page SEO title and meta descriptions
  useEffect(() => {
    const seo = BUSINESS.seo[currentPage];
    document.title = seo.title;
    setMetaContent('meta[name="description"]', seo.description);
    setMetaContent('meta[property="og:title"]', seo.title);
    setMetaContent('meta[property="og:description"]', seo.description);
    setMetaContent('meta[name="twitter:title"]', seo.title);
    setMetaContent('meta[name="twitter:description"]', seo.description);
  }, [currentPage]);

  const navigate = (page: PageRoute) => {
    const targetHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setCurrentPage(page);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#141412] text-[#F5EFE6]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar currentPage={currentPage} onNavigate={navigate} />

      <main className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={navigate} />}
        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
        {currentPage === 'menu' && <MenuPage />}
        {currentPage === 'gallery' && <GalleryPage />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'location' && <LocationPage />}
      </main>

      <Footer onNavigate={navigate} />

      <CartDrawer onNavigate={navigate} />
      <CartAddedToast />
      <FloatingWhatsApp />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppShell />
    </CartProvider>
  );
}
