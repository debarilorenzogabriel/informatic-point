import { Link } from "react-router-dom";
import { ArrowRight, Check, Globe, LifeBuoy, MessageCircle, Smartphone, Table } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { PRICING } from "@/data/site";
import { WA_DEFAULT } from "@/lib/contact";
import SectionHeading from "@/components/SectionHeading";
import FeaturedProducts from "@/components/FeaturedProducts";
import QuoteCalculator from "@/components/QuoteCalculator";
import FaqSection from "@/components/FaqSection";
import CTABanner from "@/components/CTABanner";

const ESSENTIAL = [
  { icon: Globe, title: "Siti web", text: "Landing e vetrine veloci, con WhatsApp e SEO locale.", price: "da €290", to: "/servizi/siti-web-molfetta" },
  { icon: Table, title: "Excel e automazioni", text: "Tracker, formule e processi che smettono di farti perdere tempo.", price: "da €90", to: "/servizi/excel-automazioni-molfetta" },
  { icon: Smartphone, title: "App Android", text: "Correzioni e nuove funzioni in Kotlin / Jetpack Compose.", price: "da €120", to: "/servizi/app-android-molfetta" },
  { icon: LifeBuoy, title: "Assistenza informatica", text: "PC, reti e configurazioni, a Molfetta e dintorni.", price: "da €35/ora", to: "/servizi/assistenza-informatica-molfetta" },
];

const Hero = () => (
  <section className="bg-grid relative overflow-hidden bg-paper pt-[72px]">
    <div className="relative mx-auto max-w-5xl px-4 pb-16 pt-14 text-center sm:px-8 sm:pb-20 sm:pt-20">
      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-brand-dark">Informatic Point · Molfetta (BA)</p>
      <h1 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl" data-testid="hero-title">
        Siti, Excel e app che fanno crescere la tua attività.
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
        Un unico referente locale per privati, professionisti e piccole imprese. Prezzi chiari, preventivo gratuito, niente giri di parole.
      </p>
      <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link to="/contatti" data-testid="hero-cta-quote" className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-gradient px-8 py-4 text-sm font-bold text-white shadow-glow transition hover:brightness-110 active:scale-95">
          Richiedi un preventivo gratuito <ArrowRight className="h-4 w-4" />
        </Link>
        <a href={WA_DEFAULT} target="_blank" rel="noopener noreferrer" data-testid="hero-cta-whatsapp" className="inline-flex items-center gap-2 px-4 py-3 text-sm font-bold text-[#128C4B] underline-offset-4 hover:underline">
          <MessageCircle className="h-4 w-4" /> Oppure scrivimi su WhatsApp
        </a>
      </div>
      <p className="mt-7 text-sm text-slate-600">Sito vetrina <b className="text-ink">da €590</b> · Tracker Excel <b className="text-ink">da €90</b> · Assistenza <b className="text-ink">da €35/ora</b></p>
    </div>
  </section>
);

const Services = () => (
  <section className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-20">
    <SectionHeading eyebrow="Servizi" title="Cosa posso fare per te" subtitle="Quattro aree, un solo interlocutore. Il dettaglio completo è nella pagina Servizi." />
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {ESSENTIAL.map((s) => (
        <Link key={s.title} to={s.to} className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-brand/60 hover:shadow-premium">
          <s.icon className="h-7 w-7 text-brand" />
          <h3 className="mt-4 font-display text-lg font-bold text-ink">{s.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.text}</p>
          <p className="mt-4 flex items-center justify-between text-sm font-extrabold text-ink">{s.price}<ArrowRight className="h-4 w-4 text-brand transition group-hover:translate-x-1" /></p>
        </Link>
      ))}
    </div>
    <p className="mt-8 text-center text-sm text-slate-600">Anche social media, grafica, CAD e gestionali su misura: <Link to="/servizi" className="font-bold text-brand-dark underline underline-offset-4">vedi tutti i servizi</Link></p>
  </section>
);

const Prices = () => (
  <section id="prezzi" className="scroll-mt-24 border-y border-slate-200 bg-white">
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-20">
      <SectionHeading eyebrow="Prezzi" title="Quanto costa, in una schermata" subtitle="Prezzi di partenza per lavori standard. Sotto trovi il calcolatore per la tua stima." />
      <ul className="mt-10 divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-paper px-5 sm:px-7">
        {PRICING.map((p) => (
          <li key={p.id} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
            <span className="font-display font-bold text-ink">{p.name}</span>
            <span className="hidden flex-1 text-sm text-slate-600 md:block">{p.detail}</span>
            <span className="text-lg font-extrabold text-ink">{p.price}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-slate-600">Stime indicative: preventivo finale gratuito e confermato prima di iniziare. Dominio, hosting e costi di terzi esclusi salvo indicazione scritta.</p>
    </div>
    <QuoteCalculator />
  </section>
);

const Trust = () => (
  <section className="bg-ink">
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-20">
      <SectionHeading light eyebrow="Perché io" title="Un referente locale, non un help desk" subtitle="Lavoro a Molfetta e nei comuni vicini, anche a distanza in tutta Italia." />
      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {["Parli sempre con me, dall'idea alla consegna", "Prezzo confermato prima di iniziare, senza sorprese", "Prodotti veri già online: DiCoAuto e Bible Notes"].map((t) => (
          <li key={t} className="flex gap-3 rounded-2xl border border-ink-600 bg-ink-700/70 p-5 text-sm leading-relaxed text-slate-200">
            <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-cyan" />{t}
          </li>
        ))}
      </ul>
      <Link to="/casi-studio" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-brand-cyan underline-offset-4 hover:underline">
        Vedi i casi studio veri <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  </section>
);

const HomePage = () => {
  useSEO({
    title: "Informatic Point | Siti Web, Excel, App Android a Molfetta",
    description: "Siti web da €290, tracker Excel da €90, app Android e assistenza informatica a Molfetta e dintorni. Prezzi chiari, preventivo gratuito, contatto WhatsApp.",
  });
  return (
    <>
      <Hero />
      <Services />
      <FeaturedProducts />
      <Prices />
      <Trust />
      <FaqSection limit={5} />
      <CTABanner />
    </>
  );
};

export default HomePage;
