import { Target, MapPin, GraduationCap } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { VALUES, STACK_CHIPS, IMAGES } from "@/data/site";
import { LORENZO_CHI_SONO_PHOTO } from "@/data/lorenzoChiSonoPhoto";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import CTABanner from "@/components/CTABanner";
import { LogoMark } from "@/components/Logo";

export const ChiSonoPage = () => {
  useSEO({
    title: "Chi Sono | Informatic Point — Servizi Informatici a Molfetta",
    description:
      "Conosci la persona dietro Informatic Point: un tecnico informatico di Molfetta che aiuta privati, professionisti e piccole imprese con soluzioni digitali su misura.",
  });

  return (
    <>
      <section className="bg-grid relative overflow-hidden pt-[72px]">
        <div
          className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-brand/10 blur-[120px]"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-24 sm:gap-12 sm:pb-20 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Chi sono"
              title="La persona dietro lo schermo"
              subtitle="Un referente unico, dalla prima chiacchierata alla consegna finale."
            />
            <Reveal delay={0.1}>
              <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-700">
                <p>
                  Sono il fondatore del progetto <strong className="text-ink">Informatic Point</strong>,
                  un'attività di servizi informatici e digitali con sede a
                  Molfetta, nel cuore della Puglia. Aiuto privati, professionisti
                  e piccole imprese a usare la tecnologia in modo semplice:
                  dai siti web ai gestionali, dall'assistenza quotidiana alla
                  grafica e ai disegni tecnici CAD.
                </p>
                <p>
                  Credo in un approccio diretto e umano: prima ti ascolto, poi
                  ti propongo la soluzione più adatta spiegata in parole
                  chiare, senza gergo tecnico inutile. Il mio obiettivo è che tu
                  ottenga un risultato concreto e durevole, non solo un servizio
                  ma una relazione di fiducia costruita nel tempo.
                </p>
                <p>
                  Sono Lorenzo, diplomato in Informatica presso l’Istituto Tecnico Industriale di Molfetta
				  e attualmente lavoro come CAD Designer. Sto progettando Informatic Point per mettere le mie
				  competenze tecniche al servizio di privati e attività locali, offrendo assistenza informatica,
				  progettazione CAD e soluzioni digitali semplici e personalizzate.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8 flex flex-wrap gap-2">
                {STACK_CHIPS.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-mono text-[11px] font-medium text-slate-700"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="relative">
              <div
                className="absolute inset-3 sm:-inset-3 rounded-[2rem] bg-gradient-to-br from-brand/35 to-iris/35 opacity-70 blur-2xl"
                aria-hidden="true"
              />
              <img
                src={LORENZO_CHI_SONO_PHOTO}
                alt="Lorenzo Gabriel de Bari, fondatore di Informatic Point"
                loading="lazy" decoding="async"
                width="800"
                height="1200"
                className="relative aspect-[4/5] w-full rounded-[1.6rem] object-cover object-[50%_20%] shadow-premium sm:aspect-[4/3] sm:object-[50%_28%]"
              />
              <div className="absolute -bottom-8 left-4 right-4 flex sm:left-6 sm:right-auto items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl shadow-ink/10">
                <LogoMark className="h-11 w-11" />
                <div>
                  <p className="font-display text-sm font-bold text-ink">
                    Lorenzo Gabriel de Bari
                  </p>
                  <p className="flex items-center gap-1 text-xs text-slate-700">
                    <MapPin className="h-3 w-3 text-brand" />
                    Molfetta (BA) · Puglia
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:gap-12 sm:py-20 sm:px-8 lg:grid-cols-3 lg:py-24">
          <Reveal>
            <div>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-light text-brand-dark">
                <Target className="h-6 w-6" strokeWidth={1.8} />
              </span>
              <h2 className="mt-5 font-display text-xl font-bold tracking-tight text-ink">
                I miei valori
              </h2>
              <ul className="mt-4 space-y-3">
                {VALUES.map((v) => (
                  <li key={v} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {v}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-iris-light text-iris">
                <GraduationCap className="h-6 w-6" strokeWidth={1.8} />
              </span>
              <h2 className="mt-5 font-display text-xl font-bold tracking-tight text-ink">
                Il mio metodo
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-700">
                Ascolto, preventivo chiaro, realizzazione con aggiornamenti
                costanti e supporto dopo la consegna. Ogni soluzione è costruita
                sui tuoi flussi di lavoro reali, per farti risparmiare tempo e
                preoccupazioni.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-light text-brand-dark">
                <MapPin className="h-6 w-6" strokeWidth={1.8} />
              </span>
              <h2 className="mt-5 font-display text-xl font-bold tracking-tight text-ink">
                Molfetta &amp; Puglia
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-700">
                Opero a Molfetta, Bisceglie, Giovinazzo, Terlizzi, Ruvo di Puglia, Bitonto e Bari, con possibilità
                di interventi a domicilio e in azienda. Per i lavori digitali —
                siti, grafica, gestionali e CAD — collaboro con clienti anche a
                distanza, in tutta Italia.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABanner />
    </>
  );
};

export default ChiSonoPage;
