import { Link } from "react-router-dom";
import { MessageCircle, FileText } from "lucide-react";
import { WA_DEFAULT } from "@/lib/contact";

/* Desktop: pulsante flottante. Mobile: barra fissa WhatsApp + Preventivo. */
export const WhatsAppFloat = () => (
  <>
    <a href={WA_DEFAULT} target="_blank" rel="noopener noreferrer" data-testid="floating-whatsapp-button"
      aria-label="Scrivimi su WhatsApp"
      className="fixed bottom-5 right-5 z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/40 transition hover:scale-110 active:scale-95 sm:flex">
      <MessageCircle className="h-7 w-7" aria-hidden="true" />
    </a>
    <nav aria-label="Contatti rapidi" className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-white/70 bg-paper/90 p-2 shadow-[0_-14px_35px_-24px_rgba(7,20,38,.45)] backdrop-blur-xl pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur sm:hidden">
      <a href={WA_DEFAULT} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white active:scale-95">
        <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
      </a>
      <Link to="/contatti" className="flex items-center justify-center gap-2 rounded-full bg-brand-gradient px-4 py-3 text-sm font-bold text-white shadow-glow active:scale-95">
        <FileText className="h-4 w-4" aria-hidden="true" /> Preventivo
      </Link>
    </nav>
  </>
);
export default WhatsAppFloat;
