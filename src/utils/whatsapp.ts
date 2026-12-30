import { BUSINESS, formatPrice } from '../data/restaurant';

export interface OrderCartLine {
  name: string;
  quantity: number;
  price: number;
}

export interface WhatsAppOrderPayload {
  customerName: string;
  orderType: 'Delivery' | 'Pickup';
  address?: string;
  notes?: string;
  items: OrderCartLine[];
  total: number;
}

export interface WhatsAppContactPayload {
  name: string;
  phone: string;
  email: string;
  message: string;
}

function cleanNumber(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function buildWhatsAppUrl(message: string): string {
  const digits = cleanNumber(BUSINESS.whatsappNumber);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    `Hello ${BUSINESS.name}, I would like to inquire about dining or placing an order.`,
  );
}

export function formatOrderMessage(payload: WhatsAppOrderPayload): string {
  const lines: string[] = [
    `*New Order — ${BUSINESS.name}*`,
    `Order Type: ${payload.orderType}`,
    `Customer: ${payload.customerName.trim()}`,
  ];

  if (payload.orderType === 'Delivery' && payload.address?.trim()) {
    lines.push(`Delivery Address: ${payload.address.trim()}`);
  }

  lines.push('', '*Order Items:*');
  payload.items.forEach((item, idx) => {
    const subtotal = item.price * item.quantity;
    lines.push(
      `${idx + 1}. ${item.name} × ${item.quantity} — ${formatPrice(subtotal)}`,
    );
  });

  lines.push('', `*Total: ${formatPrice(payload.total)}*`);

  if (payload.notes?.trim()) {
    lines.push(`Notes: ${payload.notes.trim()}`);
  }

  lines.push('', `Sent via ${BUSINESS.name} website.`);
  return lines.join('\n');
}

export function formatContactMessage(payload: WhatsAppContactPayload): string {
  const lines: string[] = [
    `*Inquiry — ${BUSINESS.name}*`,
    `Name: ${payload.name.trim()}`,
    `Phone: ${payload.phone.trim()}`,
    `Email: ${payload.email.trim()}`,
    '',
    '*Message:*',
    payload.message.trim(),
  ];
  return lines.join('\n');
}

/**
 * Opens an external URL in a new tab using a temporary anchor element
 * instead of window.open, keeping behavior consistent in sandboxed iframes.
 */
export function openExternalLink(url: string): void {
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
