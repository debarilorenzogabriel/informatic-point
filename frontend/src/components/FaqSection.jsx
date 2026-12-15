import { ChevronDown, MessageCircle } from "lucide-react";
import { FAQ_ITEMS } from "@/data/site";
import { waLink } from "@/lib/contact";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

/* FAQ visibili: gli stessi testi sono nel JSON-LD FAQPage di index.html. */
const FaqSection = ({ limit }) => (
  <section id="faq" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-8 sm:py-20 lg:py-24">
    <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
      <div>
        <SectionHeading
          eyebrow="Domande frequenti"
          title="Le risposte, prima di scrivermi"
          subtitle="Prezzi, tempi, costi di terzi e manutenzione: tutto chiaro fin dall'inizio."
        />
        <Reveal delay={0.08}>
          <a
            href={waLink("Ciao Informatic Point, ho una domanda sui tuoi servizi.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#128C4B] px-6 py-3 text-sm font-bold text-white shadow-[0_12px_28px_-14px_rgba(18,140,75,.8)] transition hover:brightness-110 active:scale-95"
          >
            <MessageCircle className="h-4 w-4" /> Fai un'altra domanda su WhatsApp
          </a>
        </Reveal>
      </div>
      <div className="space-y-3">
        {(limit ? FAQ_ITEMS.slice(0, limit) : FAQ_ITEMS).map((item, i) => (
          <Reveal key={item.question} delay={(i % 3) * 0.05}>
            <details
              open={i === 0}
              className="group rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition open:border-brand/50 open:shadow-premium sm:px-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-ink marker:hidden [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown className="h-5 w-5 shrink-0 text-brand transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">{item.answer}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default FaqSection;
