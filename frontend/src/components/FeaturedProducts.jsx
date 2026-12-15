import { ArrowUpRight, BookOpen, Check, FileCheck2, FileText, Smartphone, Tags } from "lucide-react";
import { FEATURED_PRODUCTS } from "@/data/site";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

/* Anteprime ordinate dei prodotti di punta: mockup dimostrativi, nessun dato reale. */

const DiCoAutoPreview = () => (
  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4" aria-label="Anteprima dimostrativa DiCoAuto">
    <div className="flex items-center justify-between rounded-xl bg-ink px-4 py-3 text-paper">
      <span className="flex items-center gap-2 text-sm font-bold"><FileCheck2 className="h-4 w-4" /> DiCoAuto</span>
      <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold">Dichiarazioni</span>
    </div>
    <div className="mt-4 space-y-2.5">
      {["Dati dichiarazione", "Controllo documento", "PDF pronto da aprire"].map((row, i) => (
        <div key={row} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand-dark">
            {i === 2 ? <FileText className="h-3.5 w-3.5" /> : <Check className="h-3.5 w-3.5" />}
          </span>
          {row}
        </div>
      ))}
    </div>
  </div>
);

const BibleNotesPreview = () => (
  <div className="mx-auto w-full max-w-[260px] rounded-[1.75rem] border border-slate-200 bg-ink p-2.5" aria-label="Anteprima dimostrativa Bible Notes">
    <div className="rounded-[1.4rem] bg-white p-4">
      <p className="flex items-center gap-2 text-sm font-bold text-ink"><Smartphone className="h-4 w-4 text-brand" /> Bible Notes</p>
      <div className="mt-4 rounded-xl bg-slate-50 p-3">
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500"><BookOpen className="h-3.5 w-3.5" /> Nota di studio</p>
        <div className="mt-3 space-y-2" aria-hidden="true">
          <div className="h-2.5 w-full rounded-full bg-slate-200" />
          <div className="h-2.5 w-4/5 rounded-full bg-slate-200" />
          <div className="h-2.5 w-3/5 rounded-full bg-brand/40" />
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-brand/10 px-2.5 py-1 text-[11px] font-semibold text-brand-dark"><Tags className="h-3 w-3" /> Etichetta</span>
        <span className="rounded-full bg-iris/10 px-2.5 py-1 text-[11px] font-semibold text-iris">Riferimento cliccabile</span>
      </div>
    </div>
  </div>
);

const FeaturedProducts = () => (
  <section id="prodotti-di-punta" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 lg:py-24">
    <SectionHeading
      eyebrow="Prodotti di punta"
      title="DiCoAuto e Bible Notes, in primo piano"
      subtitle="Due prodotti già realizzati: guarda cosa fanno, segui i tre passaggi e apri il repository pubblico."
    />
    <div className="mt-12 grid gap-6 lg:grid-cols-2">
      {FEATURED_PRODUCTS.map((product, i) => (
        <Reveal key={product.id} delay={i * 0.1} className="h-full">
          <article className="flex h-full flex-col rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-brand/50 hover:shadow-lg hover:shadow-brand/10 sm:p-8">
            <span className="inline-flex w-fit rounded-full bg-brand/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-brand-dark">{product.badge}</span>
            <h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink">{product.name}</h3>
            <p className="mt-1 font-semibold text-brand-dark">{product.tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{product.description}</p>
            <div className="mt-6">{product.id === "dicoauto" ? <DiCoAutoPreview /> : <BibleNotesPreview />}</div>
            <ol className="mt-6 grid gap-2 sm:grid-cols-3">
              {product.demoSteps.map((step, index) => (
                <li key={step} className="rounded-xl bg-slate-50 px-3 py-2.5 text-center text-xs font-semibold text-slate-700">
                  <span className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-iris">Passo {index + 1}</span>{step}
                </li>
              ))}
            </ol>
            <ul className="mt-6 flex-1 space-y-2 text-sm text-slate-700">
              {product.features.map((feature) => (
                <li key={feature} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{feature}</li>
              ))}
            </ul>
            <a href={product.link} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-bold text-paper transition hover:bg-brand hover:text-ink active:scale-95">
              {product.linkLabel}<ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="mt-3 text-center text-xs text-slate-500">Anteprima dimostrativa: nessun dato reale.</p>
          </article>
        </Reveal>
      ))}
    </div>
  </section>
);

export default FeaturedProducts;
