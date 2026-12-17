import { useEffect, useState } from "react";
import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import { Component, Suspense, lazy } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { useLenis } from "@/hooks/useLenis";
import { installLocalAnalytics } from "@/lib/analytics";
import { installEnglishTranslator } from "@/lib/translateSite";
const HomePage = lazy(() => import("@/pages/HomePage"));
const ServiziPage = lazy(() => import("@/pages/ServiziPage"));
const PortfolioPage = lazy(() => import("@/pages/PortfolioPage"));
const ChiSonoPage = lazy(() => import("@/pages/ChiSonoPage"));
const ContattiPage = lazy(() => import("@/pages/ContattiPage"));
const PrivacyPolicyPage = lazy(() => import("@/pages/PrivacyPolicyPage"));
const LocalStatsPage = lazy(() => import("@/pages/LocalStatsPage"));

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

class ErrorBoundary extends Component {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError)
      return (
        <div className="flex min-h-screen items-center justify-center p-8 text-center">
          <p className="font-display text-lg text-ink">
            Qualcosa è andato storto. Ricarica la pagina o contattami su WhatsApp.
          </p>
        </div>
      );
    return this.props.children;
  }
}

const EnglishRedirect = () => {
  useEffect(() => {
    try { sessionStorage.setItem("informatic-point-lang", "en"); } catch {}
    window.location.hash = "#/";
    window.location.reload();
  }, []);
  return <p className="px-5 py-32 text-center text-sm" role="status">Loading English version…</p>;
};

const GrowthPagesWrapper = ({ page }) => {
  const [mod, setMod] = useState(null);
  useEffect(() => { import("@/pages/GrowthPages").then(setMod); }, []);
  if (!mod) return <p className="px-5 py-32 text-center text-sm" role="status">Caricamento…</p>;
  const C = { service: mod.ServiceDetailPage, guides: mod.GuidesPage, guide: mod.GuideDetailPage, cases: mod.CaseStudiesPage, en: EnglishRedirect }[page];
  return <C />;
};

const App = () => {
  useLenis();
  useEffect(() => installLocalAnalytics(), []);
  useEffect(() => {
    try { localStorage.removeItem("informatic-point-lang"); } catch {}
    let lang = "it";
    try { lang = sessionStorage.getItem("informatic-point-lang") || "it"; } catch {}
    if (lang !== "en") return undefined;
    return installEnglishTranslator();
  }, []);

  return (
    <ErrorBoundary>
      <HashRouter>
        <ScrollToTop />
        <a
          href="#contenuto"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
        >
          Salta al contenuto
        </a>
        <Header />
        <main id="contenuto" tabIndex="-1" className="min-h-screen overflow-x-clip pb-24 sm:pb-0">
          <Suspense fallback={<p className="px-5 py-32 text-center text-sm text-slate-700" role="status">Caricamento…</p>}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/servizi" element={<ServiziPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/chi-sono" element={<ChiSonoPage />} />
              <Route path="/contatti" element={<ContattiPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/servizi/:slug" element={<GrowthPagesWrapper page="service" />} />
              <Route path="/guide" element={<GrowthPagesWrapper page="guides" />} />
              <Route path="/guide/:slug" element={<GrowthPagesWrapper page="guide" />} />
              <Route path="/casi-studio" element={<GrowthPagesWrapper page="cases" />} />
              <Route path="/statistiche-locali" element={<LocalStatsPage />} />
              <Route path="/en" element={<EnglishRedirect />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <WhatsAppFloat />
      </HashRouter>
    </ErrorBoundary>
  );
};

export default App;


