import { ArrowUpRight } from 'lucide-react';
import { BUSINESS, type PageRoute } from '../data/restaurant';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

const FOOTER_LINKS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'location', label: 'Location' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#312e28] bg-[#11110f] text-[#C2B8A8]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="font-serif text-3xl font-semibold tracking-tight text-[#F5EFE6] hover:text-[#D4A548] transition-colors"
            >
              {BUSINESS.name}
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#C2B8A8]">
              {BUSINESS.tagline}. {BUSINESS.cuisine} crafted with seasonal
              ingredients, open-fire warmth, and unhurried hospitality in{' '}
              {BUSINESS.address}.
            </p>
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#D4A548] transition-colors hover:text-[#E0B866]"
            >
              <span>Message on WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-wider text-[#F5EFE6]">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.id === 'home' ? '#/' : `#/${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="transition-colors hover:text-[#D4A548]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit details */}
          <div className="md:col-span-4">
            <h2 className="font-sans text-xs font-semibold tracking-wider text-[#F5EFE6]">
              Visit &amp; Hours
            </h2>
            <dl className="mt-4 space-y-2.5 text-sm leading-relaxed">
              <div>
                <dt className="sr-only">Address</dt>
                <dd>{BUSINESS.addressDetail}</dd>
              </div>
              <div>
                <dt className="sr-only">Opening Hours</dt>
                <dd className="text-[#F5EFE6]">{BUSINESS.openingHours.short}</dd>
              </div>
              <div>
                <dt className="sr-only">Phone</dt>
                <dd className="tabular-nums">{BUSINESS.displayPhone}</dd>
              </div>
              <div>
                <dt className="sr-only">Email</dt>
                <dd>{BUSINESS.email}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#262420] pt-6 text-xs text-[#9c9282] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {BUSINESS.name}. All rights reserved.
          </p>
          <p>
            {BUSINESS.cuisine} · {BUSINESS.address} · {BUSINESS.currency}
          </p>
        </div>
      </div>
    </footer>
  );
}
