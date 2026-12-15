import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { PRICING } from "@/data/site";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const PricingSection = () => (
  <section id="prezzi" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 lg:py-24">
    <SectionHeading align="center" eyebrow="Prezzi indicativi" title="Quanto costa, senza giri di parole"
      subtitle="Stime di partenza per lavori standard. Il preventivo finale è gratuito, dettagliato e senza impegno: il prezzo vero dipende da contenuti, funzioni e tempi." />
    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {PRICING.map((p, i) => (
        <Reveal key={p.id} delay={(i % 3) * 0.08} className="h-full">
          <article className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:border-brand/60 hover:shadow-lg hover:shadow-brand/10">
            <h3 className="font-display text-lg font-bold text-ink">{p.name}</h3>
            <p className="mt-3 text-3xl font-extrabold tracking-tight text-ink">{p.price}</p>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{p.detail}</p>
            <ul className="mt-4 space-y-1.5 text-sm text-slate-700">
              {p.includes.map((x) => <li key={x} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{x}</li>)}
            </ul>
            <Link to={`/contatti?servizio=${encodeURIComponent(p.name)}&prezzo=${encodeURIComponent(p.price)}`}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-paper transition hover:bg-brand hover:text-ink active:scale-95">
              Preventivo gratuito <ArrowRight className="h-4 w-4" />
            </Link>
          </article>
        </Reveal>
      ))}
    </div>
    <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed text-slate-500">
      Prezzi indicativi, IVA/regime fiscale da confermare nel preventivo. Dominio, hosting, licenze e costi di terzi non inclusi salvo indicazione scritta.
    </p>
  </section>
);
export default PricingSection;
