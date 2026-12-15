import { useMemo, useState } from "react";
﻿import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { SERVICES, WHY_POINTS, IMAGES, LOCAL_AREAS } from "@/data/site";
import { WA_DEFAULT } from "@/lib/contact";
import Marquee from "@/components/Marquee";
import ServiceCard from "@/components/ServiceCard";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import CTABanner from "@/components/CTABanner";
import FeaturedProducts from "@/components/FeaturedProducts";
import RestaurantPreview from "@/components/RestaurantPreview";
import PricingSection from "@/components/PricingSection";
import QuoteCalculator from "@/components/QuoteCalculator";
import MaintenancePlans from "@/components/MaintenancePlans";
import FaqSection from "@/components/FaqSection";
import GoogleReviews from "@/components/GoogleReviews";
import { BookingCall, Downloads, ExploreLinks } from "@/components/GrowthSections";

const heroLines = ["La tecnologia che ", "fa crescere ", "la tua attività."];

const lineVariants = {
  hidden: { y: "115%" },
  visible: (i) => ({
    y: "0%",
    transition: { duration: 0.5, delay: 0.04 + i * 0.06, ease: [0.22, 1, 0.36, 1] },
  }),
};

const Hero = () => (
  <section className="bg-grid relative overflow-hidden bg-paper pt-[72px]"><div className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full bg-brand-cyan/20 blur-[100px]" aria-hidden="true"/><div className="pointer-events-none absolute -left-32 top-64 h-72 w-72 rounded-full bg-iris/15 blur-[110px]" aria-hidden="true"/><div className="pointer-events-none absolute right-[18%] top-28 h-3 w-3 rounded-full bg-[#FFB454]" aria-hidden="true"/>
  
<div className="relative z-10 mx-auto flex max-w-7xl items-center px-4 pb-14 pt-10 sm:min-h-[620px] sm:px-8 sm:pt-14 lg:min-h-[calc(100vh-72px)] lg:pb-24 lg:pt-20">
      <div className="max-w-2xl">
	  <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand/25 bg-white/80 px-3.5 shadow-sm py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-dark backdrop-blur"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Informatic Point· Molfetta (BA)
          </motion.p>

          <h1
            className="font-display text-[2.35rem] font-extrabold leading-[1.04] tracking-tight text-ink sm:text-5xl lg:text-6xl"
            data-testid="hero-title"
          >
            {heroLines.map((line, i) => (
              <span key={line} className="line-mask">
                <motion.span
                  custom={i}
                  variants={lineVariants}
                  initial="hidden"
                  animate="visible"
                  className={i === 2 ? "text-gradient" : undefined}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.22 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg"
          >
            Siti web, assistenza informatica, grafica, CAD e software su misura
            per privati, professionisti e piccole imprese. Un unico punto di
            riferimento digitale: semplice, solido e affidabile.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <Link
              to="/contatti"
              data-testid="hero-cta-quote"
              className="group inline-flex items-center justify-center gap-2 bg-brand-gradient rounded-full px-7 py-3.5 text-sm font-bold text-white shadow-glow transition-all duration-300 hover:brightness-110 active:scale-95"
            >
              Richiedi un preventivo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={WA_DEFAULT}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-cta-whatsapp"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink/15 bg-white/80 px-7 py-3.5 text-sm font-semibold text-ink backdrop-blur transition-all duration-300 hover:border-[#25D366] hover:text-[#128C4B] active:scale-95"
            >
              <MessageCircle className="h-4 w-4" />
              Contattami su WhatsApp
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.42 }}
            className="mt-6 flex items-center gap-2 text-sm text-slate-600"
          >
            <ShieldCheck className="h-4 w-4 text-brand" />
            Preventivo gratuito e senza impegno · Risposta rapida
          </motion.p>
        </div>
      </div>
    </section>
);

const Why = () => (
  <section className="relative overflow-hidden bg-ink">
    <div className="bg-grid-dark absolute inset-0" aria-hidden="true" />
    <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:gap-14 sm:py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
      <div>
        <SectionHeading
          light
          eyebrow="Perchè Informatic Point"
          title="Un referente tecnico locale, non un help desk anonimo"
          subtitle="Mi trovi a Molfetta: lavoro con chi ha fiducia in un servizio umano, diretto e professionale."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {WHY_POINTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-ink-600 bg-ink-700/70 p-5 backdrop-blur transition-colors hover:border-brand/50">
                <h3 className="font-display text-base font-bold text-paper">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal delay={0.15}>
        <div className="relative">
          <div
            className="absolute inset-3 sm:-inset-3 rounded-[2rem] bg-gradient-to-br from-brand/40 to-iris/40 opacity-70 blur-2xl"
            aria-hidden="true"
          />
          <img
            src={IMAGES.molfetta}
            alt="Vista del lungomare di Molfetta, Puglia"
            loading="lazy" decoding="async"
            width="1200"
            height="800"
            className="relative aspect-[4/3] w-full rounded-[1.75rem] object-cover"
          />
          <div className="absolute bottom-5 left-5 rounded-full border border-white/20 bg-ink/80 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-paper backdrop-blur">
            Molfetta· Puglia
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

const Demo = () => {
  const [rows, setRows] = useState([{n:"Vendite",v:1200},{n:"Spese",v:450},{n:"Nuovi contatti",v:38}]);
  const total = useMemo(()=>rows.reduce((a,r)=>a+Number(r.v||0),0),[rows]);
  const scrollToCalculator = () => document.getElementById("calcolatore")?.scrollIntoView({ behavior: "smooth", block: "start" });
  return (
    <section id="demo" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:py-20 sm:px-8">
      <SectionHeading align="center" eyebrow="Demo reali" title="Prova subito, senza registrarti" subtitle="Strumenti interattivi veri: cambia i valori e guarda il risultato in tempo reale." />
      <div className="mt-10 grid gap-4 sm:gap-6 lg:grid-cols-3">
        <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-[0_18px_45px_-32px_rgba(7,20,38,.4)] sm:p-7">
          <h3 className="font-display text-xl font-bold">Calcolatore preventivo</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">Sito vetrina, landing, Excel, Android, automazioni o assistenza: scegli opzioni e quantità, con ogni costo in chiaro.</p>
          <p className="mt-5 text-3xl font-extrabold">da €90</p>
          <p className="text-xs text-slate-600">Basi trasparenti, stima orientativa e preventivo finale gratuito.</p>
          <button type="button" onClick={scrollToCalculator} className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-gradient px-5 py-2.5 text-sm font-bold text-white shadow-glow transition hover:brightness-110 active:scale-95">Calcola la tua stima <ArrowRight className="h-4 w-4" /></button>
        </div>
        <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-[0_18px_45px_-32px_rgba(7,20,38,.4)] sm:p-7">
          <h3 className="font-display text-xl font-bold">Tracker live</h3>
          {rows.map((r,i)=>(<label key={r.n} className="mt-4 flex items-center justify-between gap-3 text-sm">{r.n}<input type="number" value={r.v} onChange={e=>setRows(rows.map((x,j)=>j===i?{...x,v:e.target.value}:x))} className="w-28 rounded-lg border px-3 py-2" /></label>))}
          <p className="mt-5 text-2xl font-extrabold">Totale: {total}</p>
          <p className="text-xs text-slate-600">Come un tracker Excel/Sheets: inserisci, calcola, visualizza.</p>
        </div>
        <div className="rounded-[1.5rem] bg-ink-800 p-5 text-paper shadow-premium sm:p-7">
          <h3 className="font-display text-xl font-bold">Prodotti reali</h3>
          <p className="mt-3 text-sm text-slate-300"><b>DiCoAuto</b> e <b>Bible Notes</b>: software e app Android sviluppati e mantenuti da Lorenzo.</p>
          <div className="mt-6 flex flex-col gap-3">
            <a className="rounded-full bg-white px-5 py-3 text-center text-sm font-bold text-ink" href="https://github.com/debarilorenzogabriel" target="_blank" rel="noreferrer">Vedi i progetti su GitHub</a>
            <Link className="rounded-full border border-white/30 px-5 py-3 text-center text-sm font-bold" to="/contatti">Richiedi una demo su misura</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

const HomePage = () => {
  useSEO({
    title: "Informatic Point | Servizi Informatici e Digitali a Molfetta",
    description:
      "Siti web da €290, assistenza informatica, app Android, tracker Excel e automazioni a Molfetta, Bisceglie, Giovinazzo, Terlizzi, Ruvo, Bitonto e Bari. Preventivo gratuito.",
  });

  return (
    <>
      <Hero />
      <Marquee />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Servizi"
            title="Tutto ciò di cui la tua attività ha bisogno, in un solo punto"
            subtitle="Dalla vetrina online al gestionale su misura: tecnologia che lavora per te."
          />
          <Reveal delay={0.1}>
            <Link
              to="/servizi"
              data-testid="home-all-services-link"
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-bold text-brand-dark transition-colors hover:text-iris"
            >
              Tutti i servizi
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
        </div>
      </section>

      <Why />
      <Demo />
      <FeaturedProducts />
      <RestaurantPreview />
      <PricingSection />
      <QuoteCalculator />
      <MaintenancePlans />
      <ExploreLinks />
      <Downloads />
      <BookingCall />
      <FaqSection />
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:py-16 sm:px-8">
          <SectionHeading eyebrow="Dove lavoro" title="Servizi informatici a Molfetta e dintorni"
            subtitle="Interventi e consulenze a Molfetta, Bisceglie, Giovinazzo, Terlizzi, Ruvo di Puglia, Bitonto e Bari. Siti web, app, tracker e automazioni anche a distanza, in tutta Italia." />
          <ul className="mt-8 flex flex-wrap gap-2.5" aria-label="Zone servite">
            {LOCAL_AREAS.map((city) => <li key={city} className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700">{city}</li>)}
          </ul>
        </div>
      </section>
      <GoogleReviews />
      <CTABanner />
    </>
  );
};

export default HomePage;




