import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/restaurant';

type GalleryFilter = 'All' | GalleryItem['category'];

export function GalleryPage() {
  const [filter, setFilter] = useState<GalleryFilter>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  const visibleItems = useMemo(() => {
    if (filter === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  const activeItem =
    activeIndex !== null ? visibleItems[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length,
        );
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, visibleItems.length]);

  const categories: GalleryFilter[] = [
    'All',
    'Interiors',
    'Signature Plates',
    'Details',
  ];

  return (
    <div className="bg-[#141412] py-16 sm:py-20 animate-fade-in">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b border-[#2a2822] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#D4A548]">
              Visual Journal
            </p>
            <h1 className="mt-2 font-serif text-4xl font-medium text-[#F5EFE6] sm:text-5xl lg:text-6xl">
              Gallery
            </h1>
            <p className="mt-3 max-w-xl text-base text-[#C2B8A8]">
              Moments from our evening dining room, charcoal hearth, and
              seasonal table service. Select any frame to inspect closely.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery photos"
            className="flex flex-wrap items-center gap-2"
          >
            {categories.map((cat) => {
              const isActive = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setFilter(cat);
                    setActiveIndex(null);
                  }}
                  className={`min-h-[40px] rounded-sm px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'bg-[#D4A548] text-[#141412]'
                      : 'border border-[#312e28] bg-[#1b1a17] text-[#C2B8A8] hover:border-[#D4A548]/60 hover:text-[#F5EFE6]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive editorial grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group relative overflow-hidden rounded-sm border border-[#2a2822] bg-[#1b1a17] text-left transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#D4A548]/70 ${
                filter === 'All' && item.spanClass ? item.spanClass : ''
              }`}
              aria-label={`Open ${item.title} in lightbox`}
            >
              <div className={`relative w-full overflow-hidden ${item.aspectClass}`}>
                {!failedIds[item.id] ? (
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedIds((prev) => ({ ...prev, [item.id]: true }))
                    }
                    style={
                      item.objectPosition
                        ? { objectPosition: item.objectPosition }
                        : undefined
                    }
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#1c1b18] p-6 text-center">
                    <span className="font-serif text-xl text-[#D4A548]">
                      {item.title}
                    </span>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141412]/80 via-transparent to-transparent opacity-85 transition-opacity duration-200 group-hover:opacity-100"
                />

                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-[11px] font-medium text-[#D4A548]">
                    {item.category}
                  </p>
                  <p className="mt-0.5 font-serif text-xl font-medium text-[#F5EFE6]">
                    {item.title}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeItem.title} image preview`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-sm animate-fade-in"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close lightbox"
            className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#F5EFE6]/25 bg-[#141412]/70 text-[#F5EFE6] transition-colors hover:border-[#D4A548] hover:text-[#D4A548]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          {visibleItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + visibleItems.length) %
                      visibleItems.length,
                  )
                }
                aria-label="Previous image"
                className="absolute left-4 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm border border-[#F5EFE6]/25 bg-[#141412]/70 text-[#F5EFE6] transition-colors hover:border-[#D4A548] hover:text-[#D4A548]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % visibleItems.length)
                }
                aria-label="Next image"
                className="absolute right-4 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm border border-[#F5EFE6]/25 bg-[#141412]/70 text-[#F5EFE6] transition-colors hover:border-[#D4A548] hover:text-[#D4A548]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}

          <figure className="relative flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-sm border border-[#312e28] bg-[#161512]">
            <div className="flex max-h-[70vh] items-center justify-center overflow-hidden bg-black">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                referrerPolicy="no-referrer"
                style={
                  activeItem.objectPosition
                    ? { objectPosition: activeItem.objectPosition }
                    : undefined
                }
                className="max-h-[70vh] w-full object-contain"
              />
            </div>
            <figcaption className="flex flex-col gap-2 border-t border-[#2a2822] px-6 py-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-medium text-[#D4A548]">
                  {activeItem.category}
                  <span aria-hidden="true" className="mx-1.5 text-[#5a544a]">
                    ·
                  </span>
                  <span className="tabular-nums text-[#C2B8A8]">
                    {activeIndex + 1} / {visibleItems.length}
                  </span>
                </p>
                <h2 className="mt-1 font-serif text-2xl font-medium text-[#F5EFE6]">
                  {activeItem.title}
                </h2>
                <p className="mt-1 max-w-2xl text-sm text-[#C2B8A8]">
                  {activeItem.caption}
                </p>
              </div>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
