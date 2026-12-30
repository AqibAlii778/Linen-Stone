import { useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  BUSINESS,
  IMAGES,
  MENU_ITEMS,
  type PageRoute,
} from '../data/restaurant';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';
import { MenuCard } from '../components/MenuCard';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const featuredDishes = MENU_ITEMS.filter((item) => item.featured).slice(0, 4);

  return (
    <div className="animate-fade-in">
      {/* 1. Full-bleed Architectural Hero */}
      <section className="relative flex min-h-[82vh] items-end overflow-hidden bg-[#141412] lg:min-h-[86vh]">
        {!heroImgFailed ? (
          <img
            src={IMAGES.heroDiningRoom}
            alt="Linen & Stone dining room at dusk with charcoal stone walls, cream linen tables, and warm brass candlelight"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#23201a] via-[#171614] to-[#11100e]"
          />
        )}

        {/* Measured scrim guaranteeing >= 4.5:1 text contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#141412]/92 via-[#141412]/52 to-[#141412]/30"
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-16 pt-28 sm:px-6 md:pb-24 lg:px-8">
          <p className="text-xs font-medium tracking-[0.18em] text-[#D4A548]">
            {BUSINESS.cuisine} · {BUSINESS.address}
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-[clamp(2.75rem,6vw,4.75rem)] font-medium leading-[1.04] tracking-tight text-[#F5EFE6]">
            {BUSINESS.tagline}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E3DACB] sm:text-lg">
            Seasonal plates, live charcoal BBQ, and quiet hospitality served
            daily in a dining room built from honed stone and soft linen.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#D4A548] px-7 py-3 text-sm font-semibold text-[#141412] transition-colors duration-150 hover:bg-[#E0B866]"
            >
              <span>View Menu</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-[#F5EFE6]/60 bg-[#141412]/40 px-7 py-3 text-sm font-semibold text-[#F5EFE6] backdrop-blur-xs transition-colors duration-150 hover:border-[#D4A548] hover:text-[#D4A548]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Order on WhatsApp</span>
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#F5EFE6]/15 pt-5 text-xs text-[#E3DACB]">
            <span className="font-medium text-[#F5EFE6]">
              Open {BUSINESS.openingHours.days}
            </span>
            <span aria-hidden="true" className="text-[#D4A548]">
              ·
            </span>
            <span className="tabular-nums">{BUSINESS.openingHours.hours}</span>
            <span aria-hidden="true" className="text-[#D4A548]">
              ·
            </span>
            <span>{BUSINESS.openingHours.lastOrder}</span>
          </div>
        </div>
      </section>

      {/* 2. Short Intro (Warm Cream Linen Contrast Band) */}
      <section className="bg-[#F2ECE1] py-20 text-[#1B1A17] sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#8F681D]">
                {BUSINESS.intro.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-4xl font-medium leading-[1.12] text-[#1B1A17] sm:text-5xl">
                {BUSINESS.intro.heading}
              </h2>
            </div>

            <div className="space-y-5 lg:col-span-6 lg:col-start-7">
              {BUSINESS.intro.paragraphs.map((text, index) => (
                <p
                  key={index}
                  className="text-base leading-relaxed text-[#3F3A32]"
                >
                  {text}
                </p>
              ))}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex min-h-[42px] items-center gap-2 border-b border-[#1B1A17] pb-1 text-sm font-semibold text-[#1B1A17] transition-colors hover:border-[#8F681D] hover:text-[#8F681D]"
                >
                  <span>Read our story</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Four Featured Dishes */}
      <section className="bg-[#141412] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 border-b border-[#2a2822] pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#D4A548]">
                From the Kitchen
              </p>
              <h2 className="mt-2 font-serif text-4xl font-medium text-[#F5EFE6] sm:text-5xl">
                Featured Dishes
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="inline-flex min-h-[40px] items-center gap-2 self-start text-sm font-medium text-[#D4A548] transition-colors hover:text-[#E0B866] sm:self-auto"
            >
              <span>Explore full menu</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:gap-8">
            {featuredDishes.map((dish) => (
              <MenuCard key={dish.id} item={dish} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Opening Hours & Visit Strip */}
      <section className="border-t border-[#2a2822] bg-[#191815] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3 md:divide-x md:divide-[#2e2b25]">
            <div className="md:pr-8">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#D4A548]">
                Opening Hours
              </p>
              <p className="mt-3 font-serif text-3xl text-[#F5EFE6]">
                {BUSINESS.openingHours.days}
              </p>
              <p className="mt-1 text-sm tabular-nums text-[#C2B8A8]">
                {BUSINESS.openingHours.hours}
              </p>
            </div>

            <div className="md:px-8">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#D4A548]">
                Location
              </p>
              <p className="mt-3 font-serif text-3xl text-[#F5EFE6]">
                {BUSINESS.address}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('location')}
                className="mt-2 inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-[#C2B8A8] underline underline-offset-4 transition-colors hover:text-[#D4A548]"
              >
                <span>View map &amp; directions</span>
              </button>
            </div>

            <div className="md:pl-8">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#D4A548]">
                WhatsApp Orders
              </p>
              <p className="mt-3 font-serif text-3xl text-[#F5EFE6]">
                Direct &amp; Simple
              </p>
              <p className="mt-1 text-sm text-[#C2B8A8]">
                Add dishes to your bag and send your order for delivery or
                pickup.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
