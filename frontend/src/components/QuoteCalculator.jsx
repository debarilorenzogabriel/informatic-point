import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calculator, Check, MessageCircle, Minus, Plus } from "lucide-react";
import { waLink } from "@/lib/contact";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

/* Basi allineate a PRICING in src/data/site.js. Stima orientativa, non vincolante. */
const SERVICES = [
  {
    id: "vetrina", name: "Sito vetrina", base: 590,
    baseDetail: "Fino a circa 6 pagine, servizi, portfolio, contatti e SEO locale di base",
    quantity: { label: "Pagine totali", min: 6, max: 15, defaultValue: 6, included: 6, unitPrice: 60, unitLabel: "pagina extra" },
    extras: [
      { id: "testi", label: "Aiuto testi e contenuti", detail: "Struttura e revisione dei testi principali", price: 90 },
      { id: "prenotazioni", label: "Modulo prenotazioni / richieste avanzato", detail: "Campi su misura e riepilogo via WhatsApp o e-mail", price: 120 },
      { id: "multilingua", label: "Seconda lingua", detail: "Struttura multilingua; traduzioni fornite o da concordare", price: 180 },
      { id: "logo", label: "Logo e immagine coordinata base", detail: "Logo essenziale, colori e font per il sito", price: 120 },
      { id: "seo-locale", label: "SEO locale avanzata", detail: "Pagine/servizi locali e impostazione profilo Google", price: 90 },
      { id: "prioritaria", label: "Consegna prioritaria", detail: "Se fattibile, confermata prima di iniziare", price: 90 },
    ],
  },
  {
    id: "landing", name: "Landing page", base: 290,
    baseDetail: "Una pagina, design responsive, testi guidati, CTA WhatsApp e SEO di base",
    quantity: { label: "Sezioni extra", min: 0, max: 6, defaultValue: 0, included: 0, unitPrice: 50, unitLabel: "sezione extra" },
    extras: [
      { id: "testi", label: "Testi persuasivi completi", detail: "Scrittura dei testi principali della pagina", price: 70 },
      { id: "form", label: "Modulo contatti avanzato", detail: "Campi su misura e notifica via WhatsApp o e-mail", price: 90 },
      { id: "variante", label: "Seconda variante della pagina", detail: "Versione alternativa per un'altra offerta o campagna", price: 90 },
      { id: "multilingua", label: "Seconda lingua", detail: "Struttura multilingua; traduzioni fornite o da concordare", price: 120 },
      { id: "animazioni", label: "Animazioni e interazioni extra", detail: "Movimento e micro-interazioni oltre la base", price: 60 },
      { id: "prioritaria", label: "Consegna prioritaria", detail: "Se fattibile, confermata prima di iniziare", price: 60 },
    ],
  },
  {
    id: "tracker", name: "Tracker Excel / Sheets", base: 90,
    baseDetail: "Un foglio principale con formule, totali, menu a tendina ed esempi",
    quantity: { label: "Fogli totali", min: 1, max: 10, defaultValue: 1, included: 1, unitPrice: 30, unitLabel: "foglio extra" },
    extras: [
      { id: "dashboard", label: "Dashboard avanzata", detail: "Grafici, indicatori e riepiloghi automatici", price: 70 },
      { id: "import", label: "Importazione dati esistenti", detail: "Pulizia e inserimento dei dati di partenza", price: 50 },
      { id: "automazioni", label: "Automazioni / macro", detail: "Azioni automatiche oltre le formule standard", price: 90 },
      { id: "controlli", label: "Controlli e avvisi", detail: "Evidenziazioni, scadenze e verifiche automatiche", price: 50 },
      { id: "formazione", label: "Spiegazione d'uso (1 ora)", detail: "Sessione guidata su come usare e aggiornare il file", price: 35 },
      { id: "prioritaria", label: "Consegna prioritaria", detail: "Se fattibile, confermata prima di iniziare", price: 40 },
    ],
  },
  {
    id: "android", name: "Fix / funzione Android", base: 120,
    baseDetail: "Analisi, correzione bug o piccola funzione in app Kotlin esistente, test manuale",
    quantity: { label: "Schermate / funzioni extra", min: 0, max: 6, defaultValue: 0, included: 0, unitPrice: 90, unitLabel: "schermata/funzione extra" },
    extras: [
      { id: "dati", label: "Dati locali / database", detail: "Salvataggio e gestione dati sul dispositivo", price: 120 },
      { id: "api", label: "Integrazione API / backend", detail: "Collegamento a un servizio esterno già disponibile", price: 180 },
      { id: "design", label: "Restyling schermate esistenti", detail: "Aggiornamento visivo in Jetpack Compose", price: 90 },
      { id: "play-store", label: "Supporto pubblicazione Play Store", detail: "Preparazione build e scheda; account e costi Google esclusi", price: 70 },
      { id: "test", label: "Test esteso", detail: "Verifiche aggiuntive su flussi e casi limite", price: 50 },
      { id: "prioritaria", label: "Consegna prioritaria", detail: "Se fattibile, confermata prima di iniziare", price: 70 },
    ],
  },
  {
    id: "automazione", name: "Automazione / database", base: 150,
    baseDetail: "Un flusso automatico o database essenziale, con import/export di base",
    quantity: { label: "Flussi totali", min: 1, max: 8, defaultValue: 1, included: 1, unitPrice: 80, unitLabel: "flusso extra" },
    extras: [
      { id: "api", label: "Integrazione API", detail: "Collegamento a un servizio esterno già disponibile", price: 120 },
      { id: "database", label: "Database strutturato", detail: "Tabelle, relazioni e interrogazioni SQL/MySQL", price: 100 },
      { id: "report", label: "Report / dashboard automatici", detail: "Riepiloghi periodici pronti da leggere o inviare", price: 70 },
      { id: "schedulazione", label: "Esecuzione programmata e avvisi", detail: "Avvio automatico e segnalazione degli errori", price: 60 },
      { id: "documentazione", label: "Istruzioni d'uso", detail: "Guida breve per usare e controllare l'automazione", price: 40 },
      { id: "prioritaria", label: "Consegna prioritaria", detail: "Se fattibile, confermata prima di iniziare", price: 70 },
    ],
  },
  {
    id: "assistenza", name: "Assistenza informatica", base: 0,
    baseDetail: "Diagnosi e intervento concordati prima di iniziare; ricambi e licenze esclusi",
    quantity: { label: "Ore stimate", min: 1, max: 20, defaultValue: 2, included: 0, unitPrice: 35, unitLabel: "ora di assistenza" },
    extras: [
      { id: "prioritaria", label: "Intervento prioritario", detail: "Gestione urgente, se disponibile", pricePerUnit: 15 },
      { id: "backup", label: "Configurazione backup", detail: "Impostazione backup locale o cloud; spazio cloud escluso", price: 35 },
      { id: "sicurezza", label: "Controllo sicurezza e malware", detail: "Verifica di base e consigli pratici", price: 35 },
      { id: "rete", label: "Configurazione rete / Wi-Fi", detail: "Impostazioni essenziali di router e dispositivi", price: 35 },
      { id: "formazione", label: "Formazione pratica (1 ora)", detail: "Spiegazione guidata su PC, file o strumenti", price: 35 },
    ],
  },
];

const euro = (n) => `€${n.toLocaleString("it-IT")}`;

const QuoteCalculator = () => {
  const [serviceId, setServiceId] = useState("vetrina");
  const service = SERVICES.find((s) => s.id === serviceId);
  const [quantity, setQuantity] = useState(service.quantity.defaultValue);
  const [selected, setSelected] = useState([]);

  const chooseService = (id) => {
    const next = SERVICES.find((s) => s.id === id);
    setServiceId(id);
    setQuantity(next.quantity.defaultValue);
    setSelected([]);
  };

  const toggle = (id) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const { lines, total } = useMemo(() => {
    const result = [];
    if (service.base > 0) result.push({ label: `${service.name} — base`, detail: service.baseDetail, amount: service.base });
    const extraUnits = Math.max(0, quantity - service.quantity.included);
    if (extraUnits > 0) {
      result.push({
        label: `${extraUnits} × ${service.quantity.unitLabel} (${euro(service.quantity.unitPrice)})`,
        detail: service.baseDetail && service.base === 0 ? service.baseDetail : undefined,
        amount: extraUnits * service.quantity.unitPrice,
      });
    }
    service.extras
      .filter((extra) => selected.includes(extra.id))
      .forEach((extra) => {
        const amount = extra.pricePerUnit ? extra.pricePerUnit * quantity : extra.price;
        result.push({
          label: extra.pricePerUnit ? `${extra.label} (${euro(extra.pricePerUnit)}/ora × ${quantity})` : extra.label,
          detail: extra.detail,
          amount,
        });
      });
    return { lines: result, total: result.reduce((sum, line) => sum + line.amount, 0) };
  }, [service, quantity, selected]);

  const summary = [
    "Ciao Informatic Point, ho usato il calcolatore preventivo sul sito.",
    "",
    `Servizio: ${service.name}`,
    `${service.quantity.label}: ${quantity}`,
    "Dettaglio stima:",
    ...lines.map((line) => `- ${line.label}: ${euro(line.amount)}`),
    "",
    `Stima orientativa totale: ${euro(total)}`,
    "Vorrei un preventivo gratuito e confermato prima di iniziare.",
  ].join("\n");

  const contactDetail = `${service.quantity.label}: ${quantity}. Opzioni: ${
    lines.map((line) => `${line.label} ${euro(line.amount)}`).join("; ") || "base"
  }. Stima calcolatore: ${euro(total)} (orientativa).`;

  return (
    <section id="calcolatore" className="scroll-mt-24 border-y border-slate-200 bg-paper">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-20 lg:py-24">
        <SectionHeading
          align="center"
          eyebrow="Calcolatore preventivo"
          title="Componi il lavoro e guarda la stima"
          subtitle="Prezzi di partenza reali e opzioni con costo esplicito. La stima è orientativa: il preventivo finale è gratuito e confermato prima di iniziare."
        />
        <Reveal className="mt-12">
          <div className="grid overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-premium lg:grid-cols-[1.25fr_0.75fr]">
            <div className="p-5 sm:p-8">
              <p className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                <Calculator className="h-5 w-5 text-brand" aria-hidden="true" /> 1. Scegli il servizio
              </p>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3" role="group" aria-label="Servizio">
                {SERVICES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => chooseService(item.id)}
                    aria-pressed={item.id === serviceId}
                    className={`rounded-2xl border px-4 py-3 text-left transition active:scale-[0.98] ${
                      item.id === serviceId
                        ? "border-brand bg-brand/10 shadow-sm"
                        : "border-slate-200 bg-white hover:border-brand/50"
                    }`}
                  >
                    <span className="block text-sm font-bold text-ink">{item.name}</span>
                    <span className="mt-1 block text-xs font-semibold text-brand-dark">
                      {item.base > 0 ? `da ${euro(item.base)}` : `${euro(item.quantity.unitPrice)}/ora`}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-[1fr_auto] sm:items-end">
                <div>
                  <label htmlFor="quote-quantity" className="font-display text-lg font-bold text-ink">
                    2. {service.quantity.label}: <span className="text-brand-dark">{quantity}</span>
                  </label>
                  <p className="mt-1 text-sm text-slate-600">
                    {service.quantity.included > 0
                      ? `Inclusi nella base: ${service.quantity.included}. Ogni unità extra costa ${euro(service.quantity.unitPrice)}.`
                      : `Ogni unità costa ${euro(service.quantity.unitPrice)}.`}
                  </p>
                  <input
                    id="quote-quantity"
                    type="range"
                    min={service.quantity.min}
                    max={service.quantity.max}
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="mt-4 w-full accent-[#006BFF]"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Riduci quantità"
                    disabled={quantity <= service.quantity.min}
                    onClick={() => setQuantity((q) => Math.max(service.quantity.min, q - 1))}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 text-ink transition hover:border-brand disabled:opacity-40"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-10 text-center font-display text-xl font-extrabold text-ink" aria-live="polite">{quantity}</span>
                  <button
                    type="button"
                    aria-label="Aumenta quantità"
                    disabled={quantity >= service.quantity.max}
                    onClick={() => setQuantity((q) => Math.min(service.quantity.max, q + 1))}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 text-ink transition hover:border-brand disabled:opacity-40"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <p className="mt-8 font-display text-lg font-bold text-ink">3. Aggiungi solo ciò che ti serve</p>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {service.extras.map((extra) => {
                  const active = selected.includes(extra.id);
                  return (
                    <label
                      key={extra.id}
                      className={`flex cursor-pointer gap-3 rounded-2xl border px-4 py-3 transition ${
                        active ? "border-brand bg-brand/10" : "border-slate-200 hover:border-brand/50"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={active}
                        onChange={() => toggle(extra.id)}
                        className="mt-1 h-4 w-4 shrink-0 accent-[#006BFF]"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-bold text-ink">{extra.label}</span>
                        <span className="mt-0.5 block text-xs leading-relaxed text-slate-600">{extra.detail}</span>
                      </span>
                      <span className="shrink-0 text-sm font-extrabold text-brand-dark">
                        +{euro(extra.pricePerUnit || extra.price)}{extra.pricePerUnit ? "/ora" : ""}
                      </span>
                    </label>
                  );
                })}
              </div>
              {service.id === "android" && (
                <p className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900">
                  La base riguarda correzioni o piccole funzioni su un'app esistente. Un'app completa da zero richiede
                  un'analisi e un preventivo dedicato.
                </p>
              )}
            </div>

            <aside className="flex flex-col bg-ink-800 p-5 text-paper sm:p-8" aria-label="Riepilogo stima">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-cyan">
                Riepilogo trasparente
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold">{service.name}</h3>
              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {lines.map((line) => (
                  <li key={line.label} className="flex items-start justify-between gap-4 border-b border-white/10 pb-3">
                    <span>
                      <span className="flex gap-2 font-semibold">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" aria-hidden="true" />
                        {line.label}
                      </span>
                      {line.detail && <span className="mt-1 block pl-6 text-xs leading-relaxed text-slate-300">{line.detail}</span>}
                    </span>
                    <span className="shrink-0 font-extrabold">{euro(line.amount)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6" aria-live="polite">
                <span className="block text-xs uppercase tracking-[0.12em] text-slate-300">Stima orientativa</span>
                <span className="font-display text-4xl font-extrabold">{euro(total)}</span>
              </p>
              <p className="mt-3 text-xs leading-relaxed text-slate-300">
                Non è un preventivo vincolante. Dominio, hosting, licenze, ricambi e costi di terzi sono esclusi salvo
                indicazione scritta. IVA/regime fiscale da confermare nel preventivo.
              </p>
              <div className="mt-6 grid gap-2.5">
                <a
                  href={waLink(summary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#128C4B] px-5 py-3.5 text-sm font-bold text-white transition hover:brightness-110 active:scale-95"
                >
                  <MessageCircle className="h-4 w-4" /> Invia riepilogo su WhatsApp
                </a>
                <Link
                  to={`/contatti?servizio=${encodeURIComponent(service.name)}&prezzo=${encodeURIComponent(
                    `Stima calcolatore ${euro(total)}`
                  )}&dettaglio=${encodeURIComponent(contactDetail)}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-paper px-5 py-3.5 text-sm font-bold text-ink transition hover:bg-white active:scale-95"
                >
                  Apri modulo preselezionato <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </aside>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default QuoteCalculator;
