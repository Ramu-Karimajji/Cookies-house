import { MessageCircle } from 'lucide-react';
import { buildGeneralWhatsAppUrl } from '../data/bakeryData';

export function WhatsAppButton() {
  return (
    <a
      href={buildGeneralWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-3.5 py-3 sm:px-4 sm:py-3 text-[#0D2114] font-semibold shadow-xl shadow-black/45 hover:bg-[#31E072] active:scale-95 transition-all"
    >
      <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={2.3} />
      <span className="hidden sm:inline text-sm whitespace-nowrap">
        Order on WhatsApp
      </span>
    </a>
  );
}
