import { useMemo, useState } from 'react';
import { Search, ShoppingBag, X } from 'lucide-react';
import {
  BUSINESS,
  MENU_CATEGORIES,
  MENU_ITEMS,
  formatPrice,
  type MenuCategory,
} from '../data/restaurant';
import { useCart } from '../context/CartContext';
import { MenuCard } from '../components/MenuCard';

type FilterCategory = 'All' | MenuCategory;

export function MenuPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<FilterCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { totalCount, totalAmount, openDrawer } = useCart();

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!normalizedQuery) return true;
      return (
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery) ||
        (item.note?.toLowerCase().includes(normalizedQuery) ?? false)
      );
    });
  }, [selectedCategory, normalizedQuery]);

  const groupedByCategory = useMemo(() => {
    if (selectedCategory !== 'All' || normalizedQuery) return null;
    return MENU_CATEGORIES.map((category) => ({
      category,
      items: MENU_ITEMS.filter((item) => item.category === category),
    }));
  }, [selectedCategory, normalizedQuery]);

  const categories: FilterCategory[] = ['All', ...MENU_CATEGORIES];

  return (
    <div className="bg-[#141412] py-16 sm:py-20 animate-fade-in">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Page Heading */}
        <div className="flex flex-col gap-6 border-b border-[#2a2822] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#D4A548]">
              {BUSINESS.name} · {BUSINESS.currency}
            </p>
            <h1 className="mt-2 font-serif text-4xl font-medium text-[#F5EFE6] sm:text-5xl lg:text-6xl">
              Our Menu
            </h1>
            <p className="mt-3 max-w-xl text-base text-[#C2B8A8]">
              Add your selections below and send your order directly on WhatsApp
              for delivery or pickup.
            </p>
          </div>

          {totalCount > 0 && (
            <button
              type="button"
              onClick={openDrawer}
              className="inline-flex min-h-[44px] items-center gap-3 self-start rounded-sm border border-[#D4A548] bg-[#1c1b18] px-5 py-2.5 text-sm font-medium text-[#F5EFE6] transition-colors hover:bg-[#D4A548] hover:text-[#141412] md:self-auto"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">
                {totalCount} {totalCount === 1 ? 'item' : 'items'}
              </span>
              <span aria-hidden="true" className="opacity-60">
                ·
              </span>
              <span className="font-semibold tabular-nums">
                {formatPrice(totalAmount)}
              </span>
            </button>
          )}
        </div>

        {/* Search & Category Filter Bar */}
        <div className="mt-8 space-y-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9c9282]"
                aria-hidden="true"
              />
              <label htmlFor="menu-search" className="sr-only">
                Search menu items
              </label>
              <input
                id="menu-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes, ingredients, or categories..."
                className="w-full min-h-[44px] rounded-sm border border-[#312e28] bg-[#1b1a17] pl-10 pr-10 text-sm text-[#F5EFE6] placeholder:text-[#7c7467] focus:border-[#D4A548] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-sm text-[#9c9282] hover:text-[#F5EFE6]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <p className="text-xs text-[#C2B8A8] tabular-nums">
              Showing {filteredItems.length}{' '}
              {filteredItems.length === 1 ? 'dish' : 'dishes'}
            </p>
          </div>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label="Filter menu by category"
            className="flex flex-wrap items-center gap-2 border-b border-[#2a2822] pb-5"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[40px] rounded-sm px-4 py-2 text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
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

        {/* Menu Listing */}
        {filteredItems.length === 0 ? (
          <div className="my-20 flex flex-col items-center justify-center rounded-sm border border-[#2a2822] bg-[#191815] px-6 py-16 text-center">
            <p className="font-serif text-3xl text-[#F5EFE6]">
              No matching dishes found
            </p>
            <p className="mt-2 max-w-md text-sm text-[#C2B8A8]">
              Try searching with a different keyword or switching back to all
              categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-sm border border-[#D4A548] px-5 py-2 text-sm font-semibold text-[#D4A548] transition-colors hover:bg-[#D4A548] hover:text-[#141412]"
            >
              Reset filters
            </button>
          </div>
        ) : groupedByCategory ? (
          <div className="mt-12 space-y-16">
            {groupedByCategory.map((group) => (
              <section
                key={group.category}
                aria-labelledby={`cat-${group.category}`}
              >
                <div className="mb-6 flex items-baseline justify-between border-b border-[#262420] pb-3">
                  <h2
                    id={`cat-${group.category}`}
                    className="font-serif text-3xl font-medium text-[#F5EFE6] sm:text-4xl"
                  >
                    {group.category}
                  </h2>
                  <span className="text-xs text-[#9c9282] tabular-nums">
                    {group.items.length} selections
                  </span>
                </div>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {group.items.map((item) => (
                    <MenuCard key={item.id} item={item} showCategory={false} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <MenuCard key={item.id} item={item} showCategory />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
