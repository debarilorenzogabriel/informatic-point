import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { PORTFOLIO_PROJECTS } from "@/data/site";
import { WA_DEFAULT } from "@/lib/contact";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import CTABanner from "@/components/CTABanner";
import FeaturedProducts from "@/components/FeaturedProducts";
import RestaurantPreview from "@/components/RestaurantPreview";
import SectorPreviews from "@/components/SectorPreviews";

export const PortfolioPage = () => {
  useSEO({
    title: "Portfolio | Informatic Point — DiCoAuto, Bible Notes e progetti reali",
    description: "Progetti reali di Informatic Point: DiCoAuto, Bible Notes, questo sito web e tracker Excel/Sheets. Demo interattive e repository GitHub.",
  });
  return (
    <>
      <section className="bg-grid relative overflow-hidden pt-[72px]">
        <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-8 sm:pt-16">
          <SectionHeading eyebrow="Portfolio" title="Progetti reali, già utilizzabili"
            subtitle="Niente case study inventati: prodotti e lavori che puoi aprire, provare in demo o vedere su GitHub." />
        </div>
      </section>

      <FeaturedProducts />
      <RestaurantPreview />
      <SectorPreviews />

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:pb-20 sm:px-8 lg:pb-28">
        <SectionHeading eyebrow="Tutti i progetti" title="Cosa ho già costruito" />
        <div className="mt-10 grid gap-4 sm:gap-6 sm:grid-cols-2">
          {PORTFOLIO_PROJECTS.map((project, i) => (
            <Reveal key={project.id} delay={(i % 2) * 0.08} className="h-full">
              <article className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 transition hover:border-brand/60 hover:shadow-premium">
                <span className="w-fit rounded-full bg-brand/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-brand-dark">{project.category}</span>
                <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-ink">{project.name}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-700">{project.text}</p>
                <p className="mt-4 font-mono text-xs text-slate-700">{project.tech}</p>
                {project.link.startsWith("http") ? (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand-dark hover:text-iris">
                    {project.linkLabel}<ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <Link to={project.link} className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand-dark hover:text-iris">
                    {project.linkLabel}<ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-col items-center rounded-[2rem] bg-ink px-6 py-12 text-center">
            <h2 className="font-display text-2xl font-bold text-paper">Vuoi qualcosa di simile per la tua attività?</h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">Raccontami cosa ti serve: ti dico onestamente se posso farlo, in quanto tempo e con quale budget indicativo.</p>
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
              <Link to="/contatti" className="inline-flex items-center justify-center gap-2 rounded-full bg-paper px-7 py-3.5 text-sm font-bold text-ink active:scale-95">
                Richiedi un preventivo<ArrowRight className="h-4 w-4" />
              </Link>
              <a href={WA_DEFAULT} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/25 px-7 py-3.5 text-sm font-semibold text-paper active:scale-95">
                <MessageCircle className="h-4 w-4" />Chiedi su WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </section>
      <CTABanner />
    </>
  );
};
export default PortfolioPage;
