import { useEffect, useState } from "react";
import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import { Component, Suspense, lazy } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { useLenis } from "@/hooks/useLenis";
import { installLocalAnalytics } from "@/lib/analytics";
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
    try { localStorage.setItem("informatic-point-lang", "en"); } catch {}
    document.cookie = "googtrans=/it/en; path=/; max-age=31536000; SameSite=Lax";
    document.cookie = "googtrans=/it/en; path=/informatic-point/; max-age=31536000; SameSite=Lax";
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
    let lang = "it";
    try { lang = localStorage.getItem("informatic-point-lang") || "it"; } catch {}
    if (lang !== "en") return;
    document.documentElement.lang = "en";
    window.googleTranslateElementInit = () => {
      if (window.google?.translate?.TranslateElement) {
        new window.google.translate.TranslateElement(
          { pageLanguage: "it", includedLanguages: "en,it", autoDisplay: false },
          "google_translate_element"
        );
      }
    };
    if (!document.querySelector('script[src*="translate.google.com/translate_a/element.js"]')) {
      const script = document.createElement("script");
      script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);
    } else if (window.google?.translate?.TranslateElement) {
      window.googleTranslateElementInit();
    }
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
        <div id="google_translate_element" className="hidden" aria-hidden="true" />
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


