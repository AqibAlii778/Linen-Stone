import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { formatPrice, type PageRoute } from '../data/restaurant';
import { useCart } from '../context/CartContext';
import {
  buildWhatsAppUrl,
  formatOrderMessage,
  openExternalLink,
} from '../utils/whatsapp';
import { DishVisual } from './DishVisual';

interface CartDrawerProps {
  onNavigate: (page: PageRoute) => void;
}

interface FormErrors {
  customerName?: string;
  address?: string;
}

export function CartDrawer({ onNavigate }: CartDrawerProps) {
  const {
    items,
    totalCount,
    totalAmount,
    isDrawerOpen,
    closeDrawer,
    addItem,
    decrementItem,
    removeItem,
    clearCart,
    draft,
    updateDraft,
  } = useCart();

  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isDrawerOpen, closeDrawer]);

  // Clear prepared URL if cart contents change
  useEffect(() => {
    setPreparedUrl(null);
  }, [items.length, totalAmount, draft.orderType]);

  if (!isDrawerOpen) return null;

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!draft.customerName.trim()) {
      next.customerName = 'Please enter your name.';
    }
    if (draft.orderType === 'Delivery' && !draft.address.trim()) {
      next.address = 'Delivery address is required for delivery orders.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const message = formatOrderMessage({
      customerName: draft.customerName,
      orderType: draft.orderType,
      address: draft.address,
      notes: draft.notes,
      items: items.map((row) => ({
        name: row.item.name,
        quantity: row.quantity,
        price: row.item.price,
      })),
      total: totalAmount,
    });

    const waUrl = buildWhatsAppUrl(message);
    setPreparedUrl(waUrl);
    openExternalLink(waUrl);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-bag-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close order bag"
        onClick={closeDrawer}
        className="fixed inset-0 bg-black/70 backdrop-blur-xs animate-fade-in"
      />

      {/* Slide-over panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#312e28] bg-[#161512] text-[#F5EFE6] shadow-2xl animate-drawer-slide">
        {/* Drawer header */}
        <div className="flex items-center justify-between border-b border-[#2a2822] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#D4A548]" aria-hidden="true" />
            <h2
              id="order-bag-title"
              className="font-serif text-2xl font-medium text-[#F5EFE6]"
            >
              Your Order
            </h2>
            {totalCount > 0 && (
              <span className="text-xs text-[#C2B8A8] tabular-nums">
                · {totalCount} {totalCount === 1 ? 'item' : 'items'}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-[#C2B8A8] transition-colors hover:bg-[#24221e] hover:text-[#F5EFE6]"
            aria-label="Close order bag"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <ShoppingBag
                className="h-10 w-10 text-[#5a544a]"
                aria-hidden="true"
              />
              <p className="mt-4 font-serif text-2xl text-[#F5EFE6]">
                Your bag is empty
              </p>
              <p className="mt-2 max-w-xs text-sm text-[#C2B8A8]">
                Select starters, hearth BBQ, mains, desserts, or drinks from our
                menu to prepare a WhatsApp order.
              </p>
              <button
                type="button"
                onClick={() => {
                  closeDrawer();
                  onNavigate('menu');
                }}
                className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-sm bg-[#D4A548] px-6 py-2.5 text-sm font-semibold text-[#141412] transition-colors hover:bg-[#E0B866]"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Item list */}
              <ul className="divide-y divide-[#262420]">
                {items.map(({ item, quantity, lineTotal }) => (
                  <li key={item.id} className="flex gap-3.5 py-4 first:pt-0">
                    <DishVisual
                      item={item}
                      compact
                      className="h-16 w-16 shrink-0 rounded-sm border border-[#2a2822]"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif text-lg font-medium leading-snug text-[#F5EFE6]">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm text-[#9c9282] transition-colors hover:bg-[#262420] hover:text-[#F5EFE6]"
                          aria-label={`Remove ${item.name} from order`}
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="text-xs text-[#C2B8A8] tabular-nums">
                        {formatPrice(item.price)} each
                      </p>

                      <div className="mt-2.5 flex items-center justify-between gap-3">
                        <div className="inline-flex items-center rounded-sm border border-[#312e28] bg-[#141412]">
                          <button
                            type="button"
                            onClick={() => decrementItem(item.id)}
                            className="inline-flex h-9 w-9 items-center justify-center text-[#F5EFE6] transition-colors hover:bg-[#262420] hover:text-[#D4A548]"
                            aria-label={`Decrease quantity of ${item.name}`}
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="min-w-[1.75rem] text-center text-xs font-semibold tabular-nums text-[#F5EFE6]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => addItem(item)}
                            className="inline-flex h-9 w-9 items-center justify-center text-[#F5EFE6] transition-colors hover:bg-[#262420] hover:text-[#D4A548]"
                            aria-label={`Increase quantity of ${item.name}`}
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold tabular-nums text-[#D4A548]">
                          {formatPrice(lineTotal)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs font-medium text-[#9c9282] underline underline-offset-4 transition-colors hover:text-[#F5EFE6]"
                >
                  Clear all items
                </button>
              </div>

              {/* Customer Details Form */}
              <form
                id="whatsapp-order-form"
                onSubmit={handleSubmit}
                noValidate
                className="space-y-4 border-t border-[#2a2822] pt-5"
              >
                <h3 className="font-sans text-xs font-semibold tracking-wider text-[#C2B8A8]">
                  Order Details
                </h3>

                {/* Order Type segmented control */}
                <fieldset>
                  <legend className="mb-2 text-xs font-medium text-[#C2B8A8]">
                    Delivery or Pickup
                  </legend>
                  <div className="grid grid-cols-2 gap-1 rounded-sm border border-[#312e28] bg-[#141412] p-1">
                    {(['Delivery', 'Pickup'] as const).map((type) => {
                      const active = draft.orderType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => {
                            updateDraft({ orderType: type });
                            if (type === 'Pickup' && errors.address) {
                              setErrors((prev) => ({
                                ...prev,
                                address: undefined,
                              }));
                            }
                          }}
                          aria-pressed={active}
                          className={`min-h-[38px] rounded-sm text-xs font-semibold transition-colors ${
                            active
                              ? 'bg-[#D4A548] text-[#141412]'
                              : 'text-[#C2B8A8] hover:text-[#F5EFE6]'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Customer Name */}
                <div>
                  <label
                    htmlFor="order-customer-name"
                    className="mb-1.5 block text-xs font-medium text-[#C2B8A8]"
                  >
                    Your Name <span className="text-[#D4A548]">*</span>
                  </label>
                  <input
                    id="order-customer-name"
                    type="text"
                    required
                    value={draft.customerName}
                    onChange={(e) => {
                      updateDraft({ customerName: e.target.value });
                      if (errors.customerName) {
                        setErrors((prev) => ({
                          ...prev,
                          customerName: undefined,
                        }));
                      }
                    }}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.customerName)}
                    className={`w-full min-h-[42px] rounded-sm border bg-[#141412] px-3.5 py-2 text-sm text-[#F5EFE6] placeholder:text-[#7c7467] focus:border-[#D4A548] focus:outline-none ${
                      errors.customerName
                        ? 'border-red-400'
                        : 'border-[#312e28]'
                    }`}
                  />
                  {errors.customerName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.customerName}</span>
                    </p>
                  )}
                </div>

                {/* Delivery Address (required only for Delivery) */}
                {draft.orderType === 'Delivery' && (
                  <div>
                    <label
                      htmlFor="order-address"
                      className="mb-1.5 block text-xs font-medium text-[#C2B8A8]"
                    >
                      Delivery Address <span className="text-[#D4A548]">*</span>
                    </label>
                    <textarea
                      id="order-address"
                      rows={2}
                      required
                      value={draft.address}
                      onChange={(e) => {
                        updateDraft({ address: e.target.value });
                        if (errors.address) {
                          setErrors((prev) => ({
                            ...prev,
                            address: undefined,
                          }));
                        }
                      }}
                      placeholder="House/apartment, street, sector in Islamabad"
                      aria-invalid={Boolean(errors.address)}
                      className={`w-full rounded-sm border bg-[#141412] px-3.5 py-2 text-sm text-[#F5EFE6] placeholder:text-[#7c7467] focus:border-[#D4A548] focus:outline-none ${
                        errors.address ? 'border-red-400' : 'border-[#312e28]'
                      }`}
                    />
                    {errors.address && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.address}</span>
                      </p>
                    )}
                  </div>
                )}

                {/* Notes */}
                <div>
                  <label
                    htmlFor="order-notes"
                    className="mb-1.5 block text-xs font-medium text-[#C2B8A8]"
                  >
                    Notes or Dietary Requests (optional)
                  </label>
                  <textarea
                    id="order-notes"
                    rows={2}
                    value={draft.notes}
                    onChange={(e) => updateDraft({ notes: e.target.value })}
                    placeholder="Spice level, allergies, cutlery, or preferred pickup time"
                    className="w-full rounded-sm border border-[#312e28] bg-[#141412] px-3.5 py-2 text-sm text-[#F5EFE6] placeholder:text-[#7c7467] focus:border-[#D4A548] focus:outline-none"
                  />
                </div>

                {preparedUrl && (
                  <div
                    role="status"
                    className="rounded-sm border border-[#D4A548]/50 bg-[#232018] p-3.5 text-xs leading-relaxed text-[#F5EFE6]"
                  >
                    <p>
                      Your order message is ready in WhatsApp. Please send it
                      there to confirm directly with our team.
                    </p>
                    <a
                      href={preparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 font-semibold text-[#D4A548] underline underline-offset-4 hover:text-[#E0B866]"
                    >
                      <span>Open WhatsApp Order Draft</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Sticky Drawer Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#2a2822] bg-[#141412] px-5 py-4">
            <div className="mb-3 flex items-baseline justify-between">
              <span className="text-sm text-[#C2B8A8]">Total</span>
              <span className="font-serif text-2xl font-semibold tabular-nums text-[#F5EFE6]">
                {formatPrice(totalAmount)}
              </span>
            </div>
            <button
              type="submit"
              form="whatsapp-order-form"
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-[#D4A548] px-5 py-3 text-sm font-semibold text-[#141412] transition-colors hover:bg-[#E0B866]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Send Order on WhatsApp</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
