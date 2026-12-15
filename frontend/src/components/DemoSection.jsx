import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calculator, LayoutDashboard, Table2, Wand2 } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

/* Demo interattive con dati di esempio: nessun dato reale, nessuna testimonianza. */

const QUOTE_BASE = {
  sito: { label: "Sito / landing page", min: 150, max: 450 },
  excel: { label: "Tracker Excel / Office", min: 40, max: 180 },
  app: { label: "App Android / bug fix", min: 60, max: 300 },
  automazione: { label: "Automazione Python / database", min: 50, max: 250 },
};
const QUOTE_EXTRA = [
  { id: "contenuti", label: "Testi e contenuti da preparare", add: 40 },
  { id: "dashboard", label: "Dashboard / report avanzati", add: 60 },
  { id: "integrazioni", label: "Integrazioni (WhatsApp, mappe, API)", add: 50 },
  { id: "urgente", label: "Consegna prioritaria", add: 40 },
];

const TRACKER_ROWS = [
  { voce: "Materiali (esempio)", entrata: 0, uscita: 120 },
  { voce: "Servizio cliente A (esempio)", entrata: 350, uscita: 0 },
  { voce: "Abbonamento software (esempio)", entrata: 0, uscita: 25 },
  { voce: "Servizio cliente B (esempio)", entrata: 200, uscita: 0 },
];

const euro = (n) => n.toLocaleString("it-IT") + " €";

const QuoteDemo = () => {
  const [service, setService] = useState("sito");
  const [extras, setExtras] = useState([]);
  const toggle = (id) =>
    setExtras((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  const range = useMemo(() => {
    const base = QUOTE_BASE[service];
    const add = QUOTE_EXTRA.filter((e) => extras.includes(e.id)).reduce((s, e) => s + e.add, 0);
    return { min: base.min + add, max: base.max + add };
  }, [service, extras]);

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_18px_45px_-32px_rgba(7,20,38,.4)] sm:p-7">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-light to-iris-light text-brand-dark">
          <Calculator className="h-5 w-5" />
        </span>
        <h3 className="font-display text-lg font-bold text-ink">Calcolatore preventivo</h3>
      </div>
      <label className="mt-6 block text-sm font-semibold text-slate-700">
        Cosa ti serve?
        <select
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-ink outline-none focus:border-brand"
        >
          {Object.entries(QUOTE_BASE).map(([id, s]) => (
            <option key={id} value={id}>{s.label}</option>
          ))}
        </select>
      </label>
      <div className="mt-4 space-y-2">
        {QUOTE_EXTRA.map((e) => (
          <label key={e.id} className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 transition hover:border-brand/60">
            <input type="checkbox" checked={extras.includes(e.id)} onChange={() => toggle(e.id)} className="h-4 w-4 accent-[#006BFF]" />
            {e.label}
          </label>
        ))}
      </div>
      <p className="mt-6 rounded-2xl bg-ink px-5 py-4 text-center text-paper">
        <span className="block text-xs uppercase tracking-[0.12em] text-slate-300">Stima indicativa</span>
        <span className="font-display text-2xl font-extrabold">{euro(range.min)} – {euro(range.max)}</span>
      </p>
      <p className="mt-3 text-xs leading-relaxed text-slate-600">
        Esempio orientativo, non un preventivo vincolante: il prezzo vero dipende dal progetto e te lo confermo prima di iniziare.
      </p>
    </div>
  );
};

const TrackerDemo = () => {
  const totals = TRACKER_ROWS.reduce(
    (acc, r) => ({ entrate: acc.entrate + r.entrata, uscite: acc.uscite + r.uscita }),
    { entrate: 0, uscite: 0 }
  );
  const bars = [40, 65, 50, 85, 70, 100];
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_18px_45px_-32px_rgba(7,20,38,.4)] sm:p-7">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-light to-iris-light text-brand-dark">
          <Table2 className="h-5 w-5" />
        </span>
        <h3 className="font-display text-lg font-bold text-ink">Tracker e dashboard di esempio</h3>
      </div>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-600">
              <th className="py-2 pr-3">Voce</th><th className="py-2 pr-3">Entrate</th><th className="py-2">Uscite</th>
            </tr>
          </thead>
          <tbody>
            {TRACKER_ROWS.map((r) => (
              <tr key={r.voce} className="border-b border-slate-100 text-slate-700">
                <td className="py-2.5 pr-3">{r.voce}</td>
                <td className="py-2.5 pr-3 font-semibold text-brand-dark">{r.entrata ? euro(r.entrata) : "—"}</td>
                <td className="py-2.5 font-semibold text-rose-500">{r.uscita ? euro(r.uscita) : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3 text-center">
        <div className="rounded-2xl bg-brand-light px-2 py-3"><p className="text-xs text-slate-600">Entrate</p><p className="font-display font-extrabold text-brand-dark">{euro(totals.entrate)}</p></div>
        <div className="rounded-2xl bg-rose-50 px-2 py-3"><p className="text-xs text-slate-600">Uscite</p><p className="font-display font-extrabold text-rose-600">{euro(totals.uscite)}</p></div>
        <div className="rounded-2xl bg-brand-light px-2 py-3"><p className="text-xs text-slate-600">Saldo</p><p className="font-display font-extrabold text-ink">{euro(totals.entrate - totals.uscite)}</p></div>
      </div>
      <div className="mt-6 flex items-end gap-2" aria-hidden="true">
        {bars.map((h, i) => (
          <div key={i} className="flex-1 rounded-t-lg bg-gradient-to-t from-brand to-iris transition-all duration-500 hover:opacity-80" style={{ height: h + "px" }} />
        ))}
      </div>
      <p className="mt-3 flex items-center gap-2 text-xs text-slate-600">
        <LayoutDashboard className="h-4 w-4 text-brand" /> Dati fittizi: nel tuo file le formule aggiornano totali e grafici da sole.
      </p>
    </div>
  );
};

const BeforeAfter = () => {
  const [after, setAfter] = useState(true);
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_18px_45px_-32px_rgba(7,20,38,.4)] sm:p-7 lg:col-span-2">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-light to-iris-light text-brand-dark">
            <Wand2 className="h-5 w-5" />
          </span>
          <h3 className="font-display text-lg font-bold text-ink">Prima / dopo: restyling sito</h3>
        </div>
        <div className="flex rounded-full border border-slate-200 p-1 text-sm font-semibold">
          <button type="button" onClick={() => setAfter(false)} className={"rounded-full px-4 py-1.5 transition " + (!after ? "bg-ink text-paper" : "text-slate-600")}>Prima</button>
          <button type="button" onClick={() => setAfter(true)} className={"rounded-full px-4 py-1.5 transition " + (after ? "bg-ink text-paper" : "text-slate-600")}>Dopo</button>
        </div>
      </div>
      <div className={"mt-6 rounded-2xl p-6 transition-all duration-500 " + (after ? "bg-gradient-to-br from-ink via-ink-700 to-iris text-paper" : "bg-slate-200 text-slate-600")}>
        <p className={"font-display text-2xl font-extrabold " + (after ? "" : "font-sans font-normal")}>
          {after ? "La tua attività, chiara in 3 secondi" : "Benvenuti nel nostro sito web"}
        </p>
        <p className="mt-2 max-w-xl text-sm leading-relaxed opacity-90">
          {after
            ? "Servizi evidenti, pulsante di contatto immediato e pagina veloce da telefono: chi arriva capisce subito cosa fai e come chiamarti."
            : "Testo lungo, contatti nascosti, pagina lenta da telefono: chi arriva non capisce cosa offri e se ne va."}
        </p>
        <span className={"mt-5 inline-block rounded-full px-5 py-2.5 text-sm font-bold " + (after ? "bg-brand text-white" : "bg-slate-400 text-white")}>
          {after ? "Richiedi un preventivo" : "Clicca qui"}
        </span>
      </div>
    </div>
  );
};

export const DemoSection = () => (
  <section id="demo" className="relative overflow-hidden bg-paper">
    <div className="pointer-events-none absolute -left-24 top-24 h-80 w-80 rounded-full bg-brand/15 blur-[110px]" aria-hidden="true" />
    <div className="pointer-events-none absolute -right-24 bottom-24 h-80 w-80 rounded-full bg-iris/15 blur-[110px]" aria-hidden="true" />
    <div className="relative mx-auto max-w-7xl px-4 py-16 sm:py-20 sm:px-8 lg:py-28">
      <SectionHeading
        align="center"
        eyebrow="Demo interattive"
        title="Prova con mano cosa posso costruire per te"
        subtitle="Esempi funzionanti con dati fittizi: calcolatore preventivo, tracker con dashboard e restyling prima/dopo."
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <Reveal><QuoteDemo /></Reveal>
        <Reveal delay={0.1}><TrackerDemo /></Reveal>
        <Reveal delay={0.15} className="lg:col-span-2"><BeforeAfter /></Reveal>
      </div>
      <div className="mt-10 text-center">
        <Link to="/contatti" className="group inline-flex items-center gap-2 bg-brand-gradient rounded-full px-7 py-3.5 text-sm font-bold text-white shadow-glow transition hover:brightness-110">
          Voglio una demo sul mio caso
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  </section>
);

export default DemoSection;
