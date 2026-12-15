import { Link } from "react-router-dom";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { MAINTENANCE_PLANS } from "@/data/site";
import { waLink } from "@/lib/contact";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const MaintenancePlans = () => (
  <section id="manutenzione" className="scroll-mt-24 border-y border-slate-200 bg-white">
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-20 lg:py-24">
      <SectionHeading
        align="center"
        eyebrow="Manutenzione mensile"
        title="Dopo la consegna, non resti da solo"
        subtitle="Piani facoltativi per siti, tracker e automazioni: controlli regolari e un monte ore chiaro, senza sorprese."
      />
      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {MAINTENANCE_PLANS.map((plan, i) => (
          <Reveal key={plan.id} delay={i * 0.07} className="h-full">
            <article
              className={`relative flex h-full flex-col rounded-[1.6rem] bg-paper p-6 transition hover:-translate-y-1 sm:p-7 ${
                plan.recommended
                  ? "border-2 border-brand shadow-premium ring-4 ring-brand/10"
                  : "border border-slate-200 shadow-sm hover:border-brand/50 hover:shadow-premium"
              }`}
            >
              {plan.recommended && (
                <span className="absolute -top-3 left-6 rounded-full bg-[#FFB454] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.08em] text-ink shadow">
                  Più equilibrato
                </span>
              )}
              <h3 className="font-display text-lg font-bold text-ink">{plan.name}</h3>
              <p className="mt-3 text-4xl font-extrabold tracking-tight text-ink">
                €{plan.price}
                <span className="text-base font-semibold text-slate-600">/mese</span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{plan.detail}</p>
              <ul className="mt-5 flex-1 space-y-2 text-sm leading-relaxed text-slate-700">
                {plan.includes.map((item) => (
                  <li key={item} className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-7 grid gap-2.5">
                <a
                  href={waLink(
                    `Ciao Informatic Point, sono interessato al piano ${plan.name} (${plan.priceLabel}). Vorrei sapere se è adatto al mio progetto.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#128C4B] px-5 py-3 text-sm font-bold text-white transition hover:brightness-110 active:scale-95"
                >
                  <MessageCircle className="h-4 w-4" /> Chiedi su WhatsApp
                </a>
                <Link
                  to={`/contatti?servizio=${encodeURIComponent(plan.name)}&prezzo=${encodeURIComponent(plan.priceLabel)}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-paper transition hover:bg-ink-800 active:scale-95"
                >
                  Richiedi il piano <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed text-slate-600">
        Attivazione, durata e condizioni vengono confermate nel preventivo. Dominio, hosting, licenze, ricambi e
        nuove funzioni non sono inclusi. Le ore extra partono da €35/ora e vengono concordate prima; le ore non
        utilizzate non si accumulano, salvo accordo scritto.
      </p>
    </div>
  </section>
);

export default MaintenancePlans;
