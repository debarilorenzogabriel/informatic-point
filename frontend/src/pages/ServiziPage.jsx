import { useSEO } from "@/hooks/useSEO";
import { SERVICES, PROCESS_STEPS } from "@/data/site";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import ServiceCard from "@/components/ServiceCard";
import CTABanner from "@/components/CTABanner";
import PricingSection from "@/components/PricingSection";
import QuoteCalculator from "@/components/QuoteCalculator";
import MaintenancePlans from "@/components/MaintenancePlans";
import FaqSection from "@/components/FaqSection";

export const ServiziPage = () => {
  useSEO({
    title: "Servizi | Informatic Point — Software e Disegno CAD",
    description:
      "Servizi Informatic Point a Molfetta divisi in Software e Disegno CAD: siti web, Excel, app Android, ridisegno AutoCAD, tavole impianti e as-built.",
  });

  return (
    <>
      <section className="bg-grid relative overflow-hidden pt-[72px]">
        <div
          className="pointer-events-none absolute -top-24 left-1/3 h-96 w-96 rounded-full bg-iris/10 blur-[120px]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-8 sm:pt-16">
          <SectionHeading
            eyebrow="I miei servizi"
            title="Software e Disegno CAD, un unico interlocutore"
            subtitle="Due macro-aree chiare: software per la tua attività e disegno CAD tecnico in AutoCAD, con pacchetti e prezzi di partenza trasparenti."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:pb-20 sm:px-8 lg:pb-28">
        {[
          { title: "Software", ids: ["siti-web", "applicazioni-custom", "excel-office", "app-android", "database-automazioni"] },
          { title: "Disegno CAD", ids: ["cad-tecnica"] },
          { title: "Supporto e presenza online", ids: ["assistenza-it", "social-media", "grafica-loghi"] },
        ].map((group) => (
          <div key={group.title} className="mt-12 first:mt-0">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink">{group.title}</h2>
            {group.title === "Disegno CAD" && <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">Principalmente in AutoCAD: ridisegno da schizzo o PDF, tavole impianti anche da elenco materiali, completo/as-built con elenco elaborati Excel. Progettazione e firma restano al tecnico abilitato.</p>}
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.filter((s) => group.ids.includes(s.id)).map((s, i) => (
                <ServiceCard key={s.id} service={s} detailed index={i} />
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20 sm:px-8 lg:py-24">
          <SectionHeading
            eyebrow="Come lavoro"
            title="Dal primo contatto al supporto continuo"
            subtitle="Un metodo semplice e trasparente, pensato per chi non vuole perdere tempo."
          />
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.08}>
                <li className="group relative border-t-2 border-slate-200 pt-6 transition-colors hover:border-brand">
                  <span className="font-mono text-sm font-semibold text-brand">
                    {p.step}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{p.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <PricingSection />
      <QuoteCalculator />
      <MaintenancePlans />
      <FaqSection />
      <CTABanner />
    </>
  );
};

export default ServiziPage;
