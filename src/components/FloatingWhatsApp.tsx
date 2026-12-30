import { MessageCircle } from 'lucide-react';
import { BUSINESS } from '../data/restaurant';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildGeneralWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${BUSINESS.name} on WhatsApp`}
      title="Order or ask on WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#D4A548] bg-[#1c1b18] text-[#D4A548] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#D4A548] hover:text-[#141412]"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
    </a>
  );
}
