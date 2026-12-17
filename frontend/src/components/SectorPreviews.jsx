import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BriefcaseBusiness, CalendarCheck, Hammer, MessageCircle, ShoppingBag, UtensilsCrossed } from "lucide-react";
import { waLink } from "@/lib/contact";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

/* Preview settoriali dichiarate: nomi, servizi, prodotti e prezzi sono fittizi. */

const RESTAURANT_MENU = {
  Antipasti: [["Burrata e pomodorini", "€9"], ["Polpo alla brace", "€14"]],
  Primi: [["Orecchiette alle cime di rapa", "€12"], ["Spaghetti ai frutti di mare", "€16"]],
  Dolci: [["Tiramisù della casa", "€6"], ["Pasticciotto leccese", "€5"]],
};

const RestaurantPreview = () => {
  const [cat, setCat] = useState("Primi");
  const [people, setPeople] = useState(2);
  const [time, setTime] = useState("20:30");
  const msg = `Ciao, vorrei un sito come la preview ristorante (esempio): prenotazione per ${people} persone alle ${time}.`;
  return (
    <div>
      <div className="flex justify-center gap-2">
        {Object.keys(RESTAURANT_MENU).map((c) => (
          <button key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c}
            className={`rounded-full px-4 py-1.5 text-xs font-bold ${cat === c ? "bg-[#b45309] text-white" : "bg-amber-100 text-amber-900"}`}>{c}</button>
        ))}
      </div>
      <ul className="mx-auto max-w-md space-y-3 py-6">
        {RESTAURANT_MENU[cat].map(([name, price]) => (
          <li key={name} className="flex items-baseline gap-2 text-sm">
            <span className="font-semibold text-stone-800">{name}</span>
            <span className="flex-1 border-b border-dotted border-stone-300" />
            <span className="font-extrabold text-[#b45309]">{price}</span>
          </li>
        ))}
      </ul>
      <div className="grid gap-3 border-t border-amber-900/10 bg-white px-4 py-5 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <label className="text-xs font-bold text-stone-600">Persone
          <input type="number" min="1" max="20" value={people} onChange={(e) => setPeople(e.target.value)}
            className="mt-1 w-full rounded-lg border border-stone-200 px-3 py-2 text-sm" /></label>
        <label className="text-xs font-bold text-stone-600">Orario
          <input type="time" value={time} onChange={(e) => setTime(e.target.value)}
            className="mt-1 w-full rounded-lg border border-stone-200 px-3 py-2 text-sm" /></label>
        <a href={waLink(msg)} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#128C4B] px-5 py-2.5 text-sm font-bold text-white active:scale-95">
          <MessageCircle className="h-4 w-4" /> Prenota su WhatsApp
        </a>
      </div>
      <p className="flex items-center justify-center gap-1.5 pt-4 text-[11px] text-stone-500">
        <CalendarCheck className="h-3.5 w-3.5" /> Esempio dimostrativo: nome, menu e prezzi sono inventati per la preview.
      </p>
    </div>
  );
};

const SHOP_PRODUCTS = [
  { id: "olio", category: "Dispensa", name: "Olio extravergine esempio", price: 12 },
  { id: "pasta", category: "Dispensa", name: "Pasta artigianale esempio", price: 4 },
  { id: "sapone", category: "Casa", name: "Sapone naturale esempio", price: 6 },
  { id: "candela", category: "Casa", name: "Candela profumata esempio", price: 9 },
];

const ShopPreview = () => {
  const [category, setCategory] = useState("Tutti");
  const [cart, setCart] = useState({});
  const products = SHOP_PRODUCTS.filter((p) => category === "Tutti" || p.category === category);
  const items = SHOP_PRODUCTS.filter((p) => cart[p.id]);
  const total = items.reduce((sum, p) => sum + p.price * cart[p.id], 0);
  const message = items.length
    ? `Ciao, vorrei un sito negozio come la preview (esempio). Ordine dimostrativo: ${items
        .map((p) => `${cart[p.id]} × ${p.name}`)
        .join(", ")}. Totale esempio: €${total}.`
    : "Ciao, vorrei un sito per il mio negozio come la preview dimostrativa: catalogo, carrello semplice e ordine su WhatsApp.";

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Categoria prodotti esempio">
        {["Tutti", "Dispensa", "Casa"].map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            aria-pressed={category === item}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
              category === item ? "bg-emerald-700 text-white" : "bg-emerald-50 text-emerald-900 hover:bg-emerald-100"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {products.map((product) => (
          <li key={product.id} className="rounded-2xl border border-emerald-900/10 bg-white p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-emerald-700">{product.category} · esempio</p>
            <p className="mt-1 font-display font-bold text-stone-900">{product.name}</p>
            <div className="mt-3 flex items-center justify-between gap-3">
              <span className="font-extrabold text-emerald-800">€{product.price}</span>
              <button
                type="button"
                onClick={() => setCart((prev) => ({ ...prev, [product.id]: (prev[product.id] || 0) + 1 }))}
                className="rounded-full bg-emerald-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-800 active:scale-95"
              >
                Aggiungi{cart[product.id] ? ` (${cart[product.id]})` : ""}
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-col gap-3 rounded-2xl bg-emerald-950 px-4 py-4 text-white sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm">
          Carrello esempio: <b>{items.reduce((sum, p) => sum + cart[p.id], 0)} articoli</b> · Totale <b>€{total}</b>
        </p>
        <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#128C4B] px-5 py-2.5 text-sm font-bold text-white active:scale-95">
          <MessageCircle className="h-4 w-4" /> Ordina su WhatsApp
        </a>
      </div>
    </div>
  );
};

const StudioPreview = () => {
  const [service, setService] = useState("Prima consulenza");
  const [day, setDay] = useState("Martedì");
  const [time, setTime] = useState("10:00");
  const message = `Ciao, vorrei un sito per uno studio professionale come la preview (esempio). Richiesta dimostrativa: ${service}, ${day} alle ${time}.`;
  const field = "mt-1 w-full rounded-lg border border-indigo-200 bg-white px-3 py-2.5 text-sm text-slate-900";

  return (
    <div>
      <ul className="grid gap-3 sm:grid-cols-3">
        {["Prima consulenza", "Consulenza specialistica", "Documenti e pratiche"].map((item) => (
          <li key={item}>
            <button
              type="button"
              onClick={() => setService(item)}
              aria-pressed={service === item}
              className={`h-full w-full rounded-2xl border p-4 text-left transition ${
                service === item ? "border-indigo-600 bg-indigo-50" : "border-indigo-100 bg-white hover:border-indigo-300"
              }`}
            >
              <span className="font-display font-bold text-slate-900">{item}</span>
              <span className="mt-1 block text-xs leading-relaxed text-slate-600">Servizio dimostrativo, descrizione da personalizzare.</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <label className="text-xs font-bold text-slate-700">Giorno preferito
          <select value={day} onChange={(e) => setDay(e.target.value)} className={field}>
            {["Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì"].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="text-xs font-bold text-slate-700">Orario preferito
          <select value={time} onChange={(e) => setTime(e.target.value)} className={field}>
            {["09:30", "10:00", "11:30", "16:00", "17:30"].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#128C4B] px-5 py-3 text-sm font-bold text-white active:scale-95">
          <MessageCircle className="h-4 w-4" /> Richiedi appuntamento
        </a>
      </div>
      <p className="mt-4 text-xs text-slate-600">La disponibilità reale verrebbe confermata dallo studio: qui giorno e orario sono solo una preferenza dimostrativa.</p>
    </div>
  );
};

const ArtisanPreview = () => {
  const [job, setJob] = useState("Riparazione");
  const [urgency, setUrgency] = useState("Normale");
  const [area, setArea] = useState("Molfetta");
  const message = `Ciao, vorrei un sito per un artigiano come la preview (esempio). Richiesta dimostrativa: ${job}, urgenza ${urgency.toLowerCase()}, zona ${area}.`;
  const field = "mt-1 w-full rounded-lg border border-orange-200 bg-white px-3 py-2.5 text-sm text-slate-900";

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Tipo di lavoro esempio">
        {["Riparazione", "Installazione", "Manutenzione", "Sopralluogo"].map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setJob(item)}
            aria-pressed={job === item}
            className={`rounded-full px-4 py-2 text-xs font-bold transition ${
              job === item ? "bg-orange-700 text-white" : "bg-orange-50 text-orange-950 hover:bg-orange-100"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <label className="text-xs font-bold text-slate-700">Urgenza
          <select value={urgency} onChange={(e) => setUrgency(e.target.value)} className={field}>
            {["Normale", "Entro pochi giorni", "Urgente"].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="text-xs font-bold text-slate-700">Zona dell'intervento
          <select value={area} onChange={(e) => setArea(e.target.value)} className={field}>
            {["Molfetta", "Bisceglie", "Giovinazzo", "Terlizzi", "Bitonto", "Bari"].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#128C4B] px-5 py-3 text-sm font-bold text-white active:scale-95">
          <MessageCircle className="h-4 w-4" /> Richiedi sopralluogo
        </a>
      </div>
      <p className="mt-4 text-xs text-slate-600">Nessun prezzo automatico: l'artigiano riceve le informazioni essenziali e conferma disponibilità e preventivo.</p>
    </div>
  );
};

const TABS = [
  {
    id: "ristorante", label: "Ristorante", icon: UtensilsCrossed,
    title: "Trattoria del Porto", subtitle: "Cucina pugliese · Molfetta · menu e prenotazione WhatsApp",
    shell: "bg-[#fffaf2]", header: "bg-[#2b1a12] text-[#fff7e8]", accent: "text-amber-300",
    component: <RestaurantPreview />,
  },
  {
    id: "negozio", label: "Negozio", icon: ShoppingBag,
    title: "Bottega Esempio", subtitle: "Catalogo, carrello semplice e ordine WhatsApp",
    shell: "bg-[#f4fbf6]", header: "bg-emerald-950 text-white", accent: "text-emerald-300",
    component: <ShopPreview />,
  },
  {
    id: "studio", label: "Studio professionale", icon: BriefcaseBusiness,
    title: "Studio Esempio", subtitle: "Servizi chiari e richiesta appuntamento guidata",
    shell: "bg-[#f5f6ff]", header: "bg-indigo-950 text-white", accent: "text-indigo-300",
    component: <StudioPreview />,
  },
  {
    id: "artigiano", label: "Artigiano", icon: Hammer,
    title: "Officina Esempio", subtitle: "Tipo di lavoro, urgenza, zona e sopralluogo",
    shell: "bg-[#fff8f1]", header: "bg-orange-950 text-white", accent: "text-orange-300",
    component: <ArtisanPreview />,
  },
];

const SectorPreviews = () => {
  const [activeId, setActiveId] = useState("ristorante");
  const active = useMemo(() => TABS.find((tab) => tab.id === activeId), [activeId]);

  return (
    <section id="preview-settori" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-8 sm:py-16 lg:py-20">
      <SectionHeading
        align="center"
        eyebrow="Preview per settore"
        title="Quattro esempi, quattro modi di ricevere richieste"
        subtitle="Preview minimali e interattive, dichiarate come esempi: nomi, servizi, prodotti e prezzi sono fittizi."
      />
      <div className="mt-9 flex flex-wrap justify-center gap-2" role="group" aria-label="Scegli preview settoriale">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveId(tab.id)}
            aria-pressed={activeId === tab.id}
            className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-bold transition active:scale-95 ${
              activeId === tab.id
                ? "border-brand bg-brand text-white shadow-glow"
                : "border-slate-200 bg-white text-ink hover:border-brand/60"
            }`}
          >
            <tab.icon className="h-4 w-4" /> {tab.label}
          </button>
        ))}
      </div>

      <Reveal className="device-frame mx-auto mt-8 max-w-4xl">
        <div className={`overflow-hidden rounded-[1.35rem] border border-slate-200 shadow-xl shadow-slate-900/5 ${active.shell}`}>
          <div className={`px-4 py-7 text-center sm:px-6 sm:py-8 ${active.header}`}>
            <p className={`text-[11px] font-bold uppercase tracking-[0.12em] ${active.accent}`}>
              Esempio dimostrativo · dati fittizi
            </p>
            <h3 className="mt-2 font-display text-3xl font-extrabold">{active.title}</h3>
            <p className="mt-1 text-sm opacity-80">{active.subtitle}</p>
          </div>
          <div className="px-4 py-6 sm:px-6">{active.component}</div>
          <p className="px-4 pb-5 text-center text-[11px] text-slate-600">
            Preview di esempio: nessuna attività reale, nessun dato viene salvato o inviato finché non premi WhatsApp.
          </p>
        </div>
      </Reveal>

      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a
          href={waLink(`Ciao Informatic Point, vorrei un sito come la preview ${active.label.toLowerCase()} (esempio), adattato alla mia attività.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#128C4B] px-6 py-3 text-sm font-bold text-white transition hover:brightness-110 active:scale-95"
        >
          <MessageCircle className="h-4 w-4" /> Voglio una preview per la mia attività
        </a>
        <Link
          to={`/contatti?servizio=${encodeURIComponent("Sito vetrina")}&prezzo=${encodeURIComponent("da €590")}&dettaglio=${encodeURIComponent(
            `Interesse per preview settore: ${active.label} (esempio dimostrativo).`
          )}`}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-bold text-paper transition hover:bg-ink-800 active:scale-95"
        >
          Preventivo sito vetrina <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
};

export default SectorPreviews;
