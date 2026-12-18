import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { PRICING } from "@/data/site";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const PricingSection = () => (
  <section id="prezzi" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:py-20 sm:px-8 lg:py-24">
    <SectionHeading align="center" eyebrow="Prezzi indicativi" title="Quanto costa, senza giri di parole"
      subtitle="Stime di partenza per lavori standard. Il preventivo finale è gratuito, dettagliato e senza impegno: il prezzo vero dipende da contenuti, funzioni e tempi." />
    {["Software", "Disegno CAD"].map((area) => (
    <div key={area} className="mt-12">
      <h3 className="font-display text-2xl font-extrabold tracking-tight text-ink">{area}</h3>
      {area === "Disegno CAD" && <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">Principalmente in AutoCAD. Trasformo indicazioni, schizzi e materiali in elaborati ordinati: servono misure o una planimetria di base per la scala corretta; progettazione e firma restano al tecnico abilitato.</p>}
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {PRICING.filter((p) => p.area === area).map((p, i) => { const recommended = p.id === "vetrina"; return (
        <Reveal key={p.id} delay={(i % 3) * 0.08} className="h-full">
          <article className={`relative flex h-full flex-col rounded-[1.6rem] bg-white p-6 transition hover:-translate-y-1 sm:p-7 ${recommended ? "border-2 border-brand shadow-premium ring-4 ring-brand/10 lg:-my-3 lg:py-10" : "border border-slate-200 shadow-sm hover:border-brand/50 hover:shadow-premium"}`}>{recommended && <span className="absolute -top-3 left-6 rounded-full bg-[#FFB454] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.08em] text-ink shadow">Consigliata</span>}
            <h3 className="font-display text-lg font-bold text-ink">{p.name}</h3>
            <p className="mt-3 text-3xl font-extrabold tracking-tight text-ink">{p.price}</p>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{p.detail}</p>
            <ul className="mt-4 space-y-1.5 text-sm text-slate-700">
              {p.includes.map((x) => <li key={x} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{x}</li>)}
            </ul>
            <Link to={`/contatti?servizio=${encodeURIComponent(p.name)}&prezzo=${encodeURIComponent(p.price)}`}
              className={`mt-6 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition active:scale-95 ${recommended ? "bg-brand-gradient text-white shadow-glow hover:brightness-110" : "bg-ink text-paper hover:bg-ink-800"}`}>
              Preventivo gratuito <ArrowRight className="h-4 w-4" />
            </Link>
          </article>
        </Reveal> ); })}
      </div>
    </div>
    ))}
    <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed text-slate-600">
      Tutti i prezzi sono indicativi e trattabili in base al lavoro. IVA/regime fiscale da confermare nel preventivo. Dominio, hosting, licenze e costi di terzi non inclusi salvo indicazione scritta.
    </p>
  </section>
);
export default PricingSection;
