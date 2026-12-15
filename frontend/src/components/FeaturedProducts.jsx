import { useState } from "react";
import { ArrowUpRight, BookOpen, Check, FileCheck2, FileText, Smartphone, Tags } from "lucide-react";
import { FEATURED_PRODUCTS } from "@/data/site";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

/* Demo interattive chiaramente simulate: nessun dato reale, nessuno screenshot. */
const inputCls = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand/60";

const DiCoAutoDemo = () => {
  const [form, setForm] = useState({ cliente: "Ditta esempio", impianto: "Impianto elettrico", luogo: "Molfetta (BA)" });
  const [done, setDone] = useState(false);
  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setDone(false); };
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4" aria-label="Demo interattiva DiCoAuto">
      <div className="flex items-center justify-between rounded-xl bg-ink px-4 py-3 text-paper">
        <span className="flex items-center gap-2 text-sm font-bold"><FileCheck2 className="h-4 w-4" /> DiCoAuto — demo</span>
        <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold">Simulazione</span>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <label className="text-xs font-semibold text-slate-600">Cliente<input aria-label="Cliente demo" className={`${inputCls} mt-1`} value={form.cliente} onChange={set("cliente")} /></label>
        <label className="text-xs font-semibold text-slate-600">Impianto<input aria-label="Impianto demo" className={`${inputCls} mt-1`} value={form.impianto} onChange={set("impianto")} /></label>
        <label className="text-xs font-semibold text-slate-600">Luogo<input aria-label="Luogo demo" className={`${inputCls} mt-1`} value={form.luogo} onChange={set("luogo")} /></label>
      </div>
      <button type="button" onClick={() => setDone(true)} className="mt-4 w-full rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-paper transition hover:bg-brand hover:text-ink active:scale-95">Genera anteprima dichiarazione</button>
      <div aria-live="polite" className="mt-4 rounded-xl border border-dashed border-slate-300 bg-white p-4 text-sm text-slate-700">
        {done ? (<>
          <p className="flex items-center gap-2 font-bold text-ink"><FileText className="h-4 w-4 text-brand" /> Dichiarazione di conformità — anteprima simulata</p>
          <p className="mt-2">Cliente: <b>{form.cliente || "—"}</b> · {form.impianto || "—"} · {form.luogo || "—"}</p>
          <p className="mt-1 text-xs text-slate-500">Nel prodotto reale da qui si controlla il documento e si apre il PDF. Questa anteprima non crea file e non invia dati.</p>
        </>) : <p className="text-slate-500">Compila i campi e premi il pulsante per vedere l’anteprima.</p>}
      </div>
    </div>
  );
};

const BibleNotesDemo = () => {
  const [note, setNote] = useState("Appunto di studio personale");
  const [tag, setTag] = useState("studio");
  const [ref, setRef] = useState("Giovanni 3:16");
  const [saved, setSaved] = useState(false);
  return (
    <div className="mx-auto w-full max-w-[320px] rounded-[1.75rem] border border-slate-200 bg-ink p-2.5" aria-label="Demo interattiva Bible Notes">
      <div className="rounded-[1.4rem] bg-white p-4">
        <p className="flex items-center gap-2 text-sm font-bold text-ink"><Smartphone className="h-4 w-4 text-brand" /> Bible Notes — demo</p>
        <label className="mt-4 block text-xs font-semibold text-slate-600">Nota
          <textarea aria-label="Nota demo" rows={3} className={`${inputCls} mt-1 resize-none`} value={note} onChange={(e) => { setNote(e.target.value); setSaved(false); }} />
        </label>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <label className="text-xs font-semibold text-slate-600">Etichetta<input aria-label="Etichetta demo" className={`${inputCls} mt-1`} value={tag} onChange={(e) => { setTag(e.target.value); setSaved(false); }} /></label>
          <label className="text-xs font-semibold text-slate-600">Riferimento<input aria-label="Riferimento demo" className={`${inputCls} mt-1`} value={ref} onChange={(e) => { setRef(e.target.value); setSaved(false); }} /></label>
        </div>
        <button type="button" onClick={() => setSaved(true)} className="mt-4 w-full rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-paper transition hover:bg-brand hover:text-ink active:scale-95">Salva nota (demo)</button>
        <div aria-live="polite" className="mt-4 rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
          {saved ? (<>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500"><BookOpen className="h-3.5 w-3.5" /> Nota salvata in demo</p>
            <p className="mt-2">{note || "—"}</p>
            <p className="mt-3 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-brand/10 px-2.5 py-1 text-[11px] font-semibold text-brand-dark"><Tags className="h-3 w-3" /> {tag || "senza etichetta"}</span>
              <span className="rounded-full bg-iris/10 px-2.5 py-1 text-[11px] font-semibold text-iris">{ref || "nessun riferimento"}</span>
            </p>
            <p className="mt-2 text-xs text-slate-500">Nell’app reale il riferimento è cliccabile verso JW Library/jw.org. Qui nulla viene salvato.</p>
          </>) : <p className="text-slate-500">Scrivi nota, etichetta e riferimento, poi salva.</p>}
        </div>
      </div>
    </div>
  );
};

const FeaturedProducts = () => (
  <section id="prodotti-di-punta" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 lg:py-24">
    <SectionHeading eyebrow="Prodotti di punta" title="DiCoAuto e Bible Notes, da provare subito"
      subtitle="Demo interattive simulate, non screenshot: compila i campi e vedi il flusso. I repository reali sono su GitHub." />
    <div className="mt-12 grid gap-6 lg:grid-cols-2">
      {FEATURED_PRODUCTS.map((product, i) => (
        <Reveal key={product.id} delay={i * 0.1} className="h-full">
          <article className="flex h-full flex-col rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:border-brand/50 hover:shadow-lg hover:shadow-brand/10 sm:p-8">
            <span className="inline-flex w-fit rounded-full bg-brand/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-brand-dark">{product.badge}</span>
            <h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink">{product.name}</h3>
            <p className="mt-1 font-semibold text-brand-dark">{product.tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{product.description}</p>
            <div className="mt-6">{product.id === "dicoauto" ? <DiCoAutoDemo /> : <BibleNotesDemo />}</div>
            <ul className="mt-6 flex-1 space-y-2 text-sm text-slate-700">
              {product.features.map((f) => <li key={f} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{f}</li>)}
            </ul>
            <a href={product.link} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-bold text-paper transition hover:bg-brand hover:text-ink active:scale-95">
              {product.linkLabel}<ArrowUpRight className="h-4 w-4" />
            </a>
          </article>
        </Reveal>
      ))}
    </div>
  </section>
);

export default FeaturedProducts;
