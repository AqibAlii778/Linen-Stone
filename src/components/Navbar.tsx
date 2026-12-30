import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BUSINESS, type PageRoute } from '../data/restaurant';
import { useCart } from '../context/CartContext';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const DESKTOP_LINKS: { id: PageRoute; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'location', label: 'Location' },
  { id: 'contact', label: 'Contact' },
];

const MOBILE_LINKS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  ...DESKTOP_LINKS,
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const { totalCount, openDrawer } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled || currentPage !== 'home' || mobileOpen
          ? 'bg-[#141412]/95 backdrop-blur-md border-b border-[#312e28]'
          : 'bg-[#141412]/75 backdrop-blur-sm border-b border-[#f5efe6]/10'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-serif text-2xl font-semibold tracking-tight text-[#F5EFE6] whitespace-nowrap shrink-0 transition-colors hover:text-[#D4A548]"
        >
          {BUSINESS.name}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {DESKTOP_LINKS.map((link) => {
            const active = currentPage === link.id;
            return (
              <a
                key={link.id}
                href={`#/${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active
                    ? 'text-[#D4A548]'
                    : 'text-[#C2B8A8] hover:text-[#F5EFE6]'
                }`}
              >
                {link.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[2px] h-[1px] bg-[#D4A548]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary action button (+ mobile menu trigger on small screens) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={openDrawer}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-sm bg-[#D4A548] px-4 py-2 text-xs font-semibold tracking-wide text-[#141412] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E0B866]"
            aria-label={`Open order bag${totalCount > 0 ? `, ${totalCount} items` : ''}`}
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Order Bag</span>
            {totalCount > 0 && (
              <span className="tabular-nums font-bold">({totalCount})</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#312e28] text-[#F5EFE6] transition-colors hover:border-[#D4A548] hover:text-[#D4A548] md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-[#312e28] bg-[#141412] px-4 py-4 md:hidden animate-fade-in"
        >
          <ul className="flex flex-col divide-y divide-[#262420]">
            {MOBILE_LINKS.map((link) => {
              const active = currentPage === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.id === 'home' ? '#/' : `#/${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.id);
                    }}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center justify-between text-base font-medium transition-colors ${
                      active
                        ? 'text-[#D4A548]'
                        : 'text-[#F5EFE6] hover:text-[#D4A548]'
                    }`}
                  >
                    <span>{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
