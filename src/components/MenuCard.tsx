import { Minus, Plus } from 'lucide-react';
import { formatPrice, type MenuItem } from '../data/restaurant';
import { useCart } from '../context/CartContext';
import { DishVisual } from './DishVisual';

interface MenuCardProps {
  item: MenuItem;
  showCategory?: boolean;
}

export function MenuCard({ item, showCategory = true }: MenuCardProps) {
  const { addItem, decrementItem, getItemQuantity } = useCart();
  const qty = getItemQuantity(item.id);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#2a2822] bg-[#1b1a17] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#3f3a30]">
      <DishVisual item={item} className="aspect-[4/3] w-full" />

      <div className="flex flex-1 flex-col p-5">
        {/* Clean unboxed metadata with typographic separator */}
        {(showCategory || item.note) && (
          <div className="flex items-center gap-2 text-xs text-[#C2B8A8]">
            {showCategory && <span>{item.category}</span>}
            {showCategory && item.note && (
              <span aria-hidden="true" className="text-[#D4A548]">
                ·
              </span>
            )}
            {item.note && <span>{item.note}</span>}
          </div>
        )}

        <h3 className="mt-2 font-serif text-2xl font-medium leading-tight text-[#F5EFE6]">
          {item.name}
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#C2B8A8]">
          {item.description}
        </p>

        <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#2a2822] pt-4">
          <span className="text-base font-semibold tabular-nums text-[#D4A548]">
            {formatPrice(item.price)}
          </span>

          {qty === 0 ? (
            <button
              type="button"
              onClick={() => addItem(item)}
              className="inline-flex min-h-[40px] items-center justify-center rounded-sm border border-[#D4A548]/70 bg-transparent px-4 py-2 text-xs font-semibold tracking-wide text-[#F5EFE6] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#D4A548] hover:bg-[#D4A548] hover:text-[#141412]"
            >
              Add to Order
            </button>
          ) : (
            <div
              className="inline-flex min-h-[40px] items-center overflow-hidden rounded-sm border border-[#D4A548] bg-[#141412]"
              role="group"
              aria-label={`Quantity controls for ${item.name}`}
            >
              <button
                type="button"
                onClick={() => decrementItem(item.id)}
                className="inline-flex h-10 w-10 items-center justify-center text-[#F5EFE6] transition-colors hover:bg-[#262420] hover:text-[#D4A548]"
                aria-label={`Decrease quantity of ${item.name}`}
              >
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span className="min-w-[2rem] text-center text-xs font-semibold tabular-nums text-[#D4A548]">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => addItem(item)}
                className="inline-flex h-10 w-10 items-center justify-center text-[#F5EFE6] transition-colors hover:bg-[#262420] hover:text-[#D4A548]"
                aria-label={`Increase quantity of ${item.name}`}
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
