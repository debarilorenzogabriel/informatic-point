import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, DraftingCompass, Globe, MessageCircle, Smartphone, Table } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { FAQ_ITEMS, PRICING } from "@/data/site";
import { LORENZO_PHOTO } from "@/data/lorenzoPhoto";
import { WA_DEFAULT, waLink } from "@/lib/contact";
import FeaturedProducts from "@/components/FeaturedProducts";

const SERVICES = [
  { icon: Globe, title: "Siti web", text: "Landing e vetrine veloci, WhatsApp e SEO locale.", price: "da €290", to: "/servizi/siti-web-molfetta" },
  { icon: Table, title: "Excel e automazioni", text: "Tracker e processi che ti fanno risparmiare tempo.", price: "da €90", to: "/servizi/excel-automazioni-molfetta" },
  { icon: Smartphone, title: "App Android", text: "Fix e nuove funzioni in Kotlin / Compose.", price: "da €120", to: "/servizi/app-android-molfetta" },
];

const CAD_PACKAGES = [
  { title: "Ridisegno CAD", text: "Da schizzo, disegno a mano, foto o PDF a planimetria pulita: muri, porte, finestre e layout.", price: "da €50" },
  { title: "Tavole impianti", text: "Elettrici, meccanici, idrici, climatizzazione e rivelazione incendi, anche da elenco materiali.", price: "da €90" },
  { title: "Completo / As-built", text: "Aggiornamento tavole, numerazione dispositivi e materiali, elenco elaborati Excel per tipologia.", price: "da €150" },
];

const ESTIMATES = [
  { id: "landing", name: "Landing page", base: 290, unit: 50, label: "Sezioni extra", min: 0, max: 6 },
  { id: "vetrina", name: "Sito vetrina", base: 590, unit: 60, label: "Pagine extra oltre 6", min: 0, max: 9 },
  { id: "tracker", name: "Tracker Excel", base: 90, unit: 30, label: "Fogli extra", min: 0, max: 9 },
  { id: "android", name: "Fix / funzione Android", base: 120, unit: 90, label: "Funzioni extra", min: 0, max: 6 },
  { id: "automazione", name: "Automazione", base: 150, unit: 80, label: "Flussi extra", min: 0, max: 7 },
  { id: "assistenza", name: "Assistenza", base: 0, unit: 35, label: "Ore stimate", min: 1, max: 20 },
  { id: "cad-ridisegno", name: "Ridisegno CAD", base: 50, unit: 40, label: "Tavole extra", min: 0, max: 9 },
  { id: "cad-impianti", name: "Tavole impianti CAD", base: 90, unit: 70, label: "Tavole extra", min: 0, max: 9 },
  { id: "cad-asbuilt", name: "Completo / As-built CAD", base: 150, unit: 100, label: "Tavole extra", min: 0, max: 9 },
];

const Heading = ({ eyebrow, title }) => (
  <div className="text-center">
    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-brand-dark">{eyebrow}</p>
    <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{title}</h2>
  </div>
);

/* Blocco 1 — cosa fai: hero + 3 servizi principali */
const Intro = () => (
  <section className="bg-grid relative overflow-hidden bg-paper pt-[72px]">
    <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-12 text-center sm:px-8 sm:pb-16 sm:pt-16">
      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-brand-dark">Informatic Point · Molfetta (BA)</p>
      <h1 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl" data-testid="hero-title">
        Software e disegno CAD per la tua attività.
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-base text-slate-700 sm:text-lg">Prezzi chiari, preventivo gratuito, un solo referente locale.</p>
      <Link to="/contatti" data-testid="hero-cta-quote" className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-gradient px-8 py-4 text-sm font-bold text-white shadow-glow transition hover:brightness-110 active:scale-95">
        Preventivo gratuito <ArrowRight className="h-4 w-4" />
      </Link>
      <h2 className="mt-12 text-left font-display text-2xl font-extrabold tracking-tight text-ink">Software</h2>
      <div className="mt-4 grid gap-4 text-left sm:grid-cols-3">
        {SERVICES.map((s) => (
          <Link key={s.title} to={s.to} className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-brand/60 hover:shadow-premium">
            <s.icon className="h-7 w-7 text-brand" />
            <h3 className="mt-3 font-display text-lg font-bold text-ink">{s.title}</h3>
            <p className="mt-1 text-sm text-slate-600">{s.text}</p>
            <p className="mt-3 flex items-center justify-between text-sm font-extrabold text-ink">{s.price}<ArrowRight className="h-4 w-4 text-brand transition group-hover:translate-x-1" /></p>
          </Link>
        ))}
      </div>
      <div className="mt-10 text-left">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink">Disegno CAD</h2>
          <p className="text-sm font-semibold text-slate-600">Principalmente in AutoCAD</p>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {CAD_PACKAGES.map((s) => (
            <Link key={s.title} to="/servizi" className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-brand/60 hover:shadow-premium">
              <DraftingCompass className="h-7 w-7 text-brand" />
              <h3 className="mt-3 font-display text-lg font-bold text-ink">{s.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{s.text}</p>
              <p className="mt-3 flex items-center justify-between text-sm font-extrabold text-ink">{s.price}<ArrowRight className="h-4 w-4 text-brand transition group-hover:translate-x-1" /></p>
            </Link>
          ))}
        </div>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">Trasformo indicazioni, schizzi e materiali in elaborati ordinati. Servono misure o una planimetria di base per la scala corretta; progettazione e firma restano al tecnico abilitato.</p>
      </div>
      <p className="mt-6 text-sm text-slate-600">Anche assistenza informatica da €35/ora e altro: <Link to="/servizi" className="font-bold text-brand-dark underline underline-offset-4">tutti i servizi</Link></p>
    </div>
  </section>
);

/* Blocco 3 — prezzi + calcolatore compatto + 3 FAQ */
const Prices = () => {
  const [serviceId, setServiceId] = useState("vetrina");
  const [qty, setQty] = useState(0);
  const service = ESTIMATES.find((s) => s.id === serviceId);
  const total = useMemo(() => service.base + qty * service.unit, [service, qty]);
  const choose = (id) => { setServiceId(id); setQty(ESTIMATES.find((s) => s.id === id).min); };
  return (
    <section id="prezzi" className="scroll-mt-24 border-y border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-16">
        <Heading eyebrow="Prezzi" title="Quanto costa" />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="space-y-5 self-start">
            {["Software", "Disegno CAD"].map((area) => (
              <div key={area}>
                <h3 className="mb-2 font-display text-lg font-extrabold text-ink">{area}</h3>
                <ul className="divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-paper px-5">
                  {PRICING.filter((p) => p.area === area).map((p) => (
                    <li key={p.id} className="flex items-baseline justify-between gap-4 py-3.5">
                      <span className="font-display text-sm font-bold text-ink sm:text-base">{p.name}</span>
                      <span className="whitespace-nowrap font-extrabold text-ink">{p.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="text-sm font-semibold text-slate-700">Tutti i prezzi sono indicativi e trattabili in base al lavoro.</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-paper p-5 sm:p-6">
            <h3 className="font-display text-lg font-bold text-ink">Stima in 10 secondi</h3>
            <label className="mt-4 block text-sm font-semibold text-slate-700">Servizio
              <select value={serviceId} onChange={(e) => choose(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand/60">
                {ESTIMATES.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </label>
            <label className="mt-4 block text-sm font-semibold text-slate-700">{service.label}: <b className="text-ink">{qty}</b>
              <input type="range" min={service.min} max={service.max} value={qty} onChange={(e) => setQty(+e.target.value)} className="mt-2 w-full accent-[#2563eb]" />
            </label>
            <p className="mt-4 text-3xl font-extrabold text-ink" aria-live="polite">da €{total.toLocaleString("it-IT")}</p>
            <p className="mt-1 text-xs text-slate-600">Stima indicativa. Preventivo finale gratuito, confermato prima di iniziare.</p>
            <a href={waLink(`Ciao Informatic Point, vorrei un preventivo per: ${service.name} (${service.label}: ${qty}). Stima dal sito: da €${total}.`)} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#128C4B] px-6 py-3 text-sm font-bold text-white transition hover:brightness-110 active:scale-95">
              <MessageCircle className="h-4 w-4" /> Invia questa stima su WhatsApp
            </a>
            <p className="mt-3 text-xs text-slate-600">Vuoi le opzioni dettagliate? <Link to="/servizi" className="font-bold text-brand-dark underline underline-offset-4">Calcolatore completo</Link></p>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-3xl space-y-2">
          {FAQ_ITEMS.slice(0, 3).map((item) => (
            <details key={item.question} className="group rounded-2xl border border-slate-200 bg-paper px-5 py-3.5">
              <summary className="cursor-pointer list-none font-display text-sm font-bold text-ink marker:hidden [&::-webkit-details-marker]:hidden sm:text-base">{item.question}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

/* Blocco 4 — chi sei, breve */
const About = () => (
  <section className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-8 sm:py-16">
    <img src={LORENZO_PHOTO} alt="Lorenzo Gabriel de Bari" width="112" height="112" loading="lazy" className="mx-auto h-28 w-28 rounded-full object-cover shadow-premium" />
    <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-ink">Ciao, sono Lorenzo</h2>
    <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-slate-700">
      Tecnico informatico e disegnatore CAD a Molfetta. Parli sempre con me, dall'idea alla consegna: prezzo confermato prima di iniziare, senza sorprese.
    </p>
    <Link to="/chi-sono" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-dark underline underline-offset-4 hover:text-brand">
      Conoscimi meglio <ArrowRight className="h-4 w-4" />
    </Link>
  </section>
);

/* Blocco 5 — contatti */
const Contact = () => (
  <section className="bg-ink">
    <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-8 sm:py-16">
      <h2 className="font-display text-3xl font-extrabold tracking-tight text-paper sm:text-4xl">Raccontami cosa ti serve</h2>
      <p className="mx-auto mt-3 max-w-lg text-slate-300">Un messaggio basta: ti rispondo con tempi e prezzo, senza impegno.</p>
      <a href={WA_DEFAULT} target="_blank" rel="noopener noreferrer" data-testid="home-cta-whatsapp" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-8 py-4 text-sm font-bold text-ink transition hover:brightness-110 active:scale-95">
        <MessageCircle className="h-4 w-4" /> Scrivimi su WhatsApp
      </a>
      <p className="mt-4 text-sm text-slate-400">Preferisci il modulo? <Link to="/contatti" className="font-bold text-brand-cyan underline underline-offset-4">Vai ai contatti</Link></p>
    </div>
  </section>
);

const HomePage = () => {
  useSEO({
    title: "Informatic Point | Software e Disegno CAD a Molfetta",
    description: "Software e disegno CAD a Molfetta: siti web da €290, tracker Excel da €90, app Android, ridisegno CAD in AutoCAD da €50 e tavole impianti da €90. Preventivo gratuito su WhatsApp.",
  });
  return (
    <>
      <Intro />
      <FeaturedProducts compact />
      <Prices />
      <About />
      <Contact />
    </>
  );
};

export default HomePage;
