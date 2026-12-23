import { useEffect, useRef, useState } from "react";
import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import { Component, Suspense, lazy } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { useLenis } from "@/hooks/useLenis";
import { installLocalAnalytics } from "@/lib/analytics";
import { installEnglishTranslator } from "@/lib/translateSite";
import { getPlatform } from "@/lib/platform";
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

const BibleNotesTesterPopup = () => {
  const [open, setOpen] = useState(false);
  const closeRef = useRef(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromSocial = params.get("from") === "social";
    const testerHash = window.location.hash === "#biblenotes-tester";
    if (!fromSocial && !testerHash) return;
    try {
      if (sessionStorage.getItem("bible-notes-tester-popup-closed") === "1") return;
    } catch {}
    setOpen(true);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    closeRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => {
    try { sessionStorage.setItem("bible-notes-tester-popup-closed", "1"); } catch {}
    setOpen(false);
  };

  if (!open) return null;

  const platform = getPlatform();
  const showAndroid = platform !== "ios";
  const showIos = platform !== "android";
  const text = platform === "ios"
    ? "Su iPhone e iPad puoi usare la versione web installabile da Safari: dati solo locali sul dispositivo."
    : platform === "android"
      ? "Android: il test è disponibile. Unisciti al gruppo, poi accetta il test e scarica l'app. Usa lo stesso account Google del Play Store e resta nel test almeno 14 giorni."
      : "Android: il test è disponibile. Unisciti al gruppo, poi accetta il test e scarica l'app. Usa lo stesso account Google del Play Store e resta nel test almeno 14 giorni. Su iPhone puoi usare la versione web installabile da Safari: dati solo locali sul dispositivo.";

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-slate-950/55 p-4 sm:items-center" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="bible-notes-tester-title" aria-describedby="bible-notes-tester-text" className="relative w-full max-w-md rounded-3xl border border-[#BFD7F5] bg-[#F3F8FF] p-5 shadow-2xl sm:p-6">
        <button ref={closeRef} type="button" onClick={close} aria-label="Chiudi" className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-xl font-bold leading-none text-slate-700 shadow-sm transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#2F7ED8]">×</button>
        <h2 id="bible-notes-tester-title" className="pr-10 font-display text-2xl font-extrabold text-ink">Prova Bible Notes in anteprima</h2>
        <p id="bible-notes-tester-text" className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
        <div className="mt-4 grid gap-2">
          {showAndroid && <a href="https://groups.google.com/g/bible-notes-tester" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full bg-[#2F7ED8] px-4 py-3 text-center text-sm font-bold text-white transition hover:brightness-110 active:scale-95">1. Unisciti al gruppo tester</a>}
          {showAndroid && <a href="https://play.google.com/apps/testing/it.lgdb.biblenotes" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-[#2F7ED8] bg-white px-4 py-3 text-center text-sm font-bold text-[#003087] transition hover:bg-[#E1ECFF] active:scale-95"><svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0"><path fill="#00D2FF" d="M3 2.5v19l11-9.5z"/><path fill="#FFE45C" d="m14 12 3.2-2.8L5.5 2.7z"/><path fill="#FF3A44" d="m14 12 3.2 2.8-11.7 6.5z"/><path fill="#00F076" d="m17.2 9.2 3.6 2c.8.5.8 1.6 0 2.1l-3.6 2L14 12z"/></svg><span>2. Accetta il test e scarica</span></a>}
          {showIos && <a href="https://debarilorenzogabriel.github.io/-bible-notes/pwa/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-3 text-center text-sm font-bold text-slate-800 transition hover:bg-slate-50 active:scale-95"><svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="#111827"><path d="M17.05 12.54c-.03-2.89 2.36-4.27 2.47-4.34-1.35-1.97-3.44-2.24-4.18-2.27-1.78-.18-3.47 1.05-4.37 1.05-.9 0-2.29-1.02-3.77-1-1.94.03-3.72 1.13-4.72 2.86-2.01 3.49-.51 8.66 1.45 11.5.96 1.38 2.1 2.94 3.6 2.88 1.45-.06 2-.93 3.74-.93s2.24.93 3.77.9c1.56-.02 2.55-1.41 3.5-2.8 1.1-1.62 1.56-3.18 1.58-3.26-.03-.02-3.04-1.17-3.07-4.59ZM14.16 4.06c.8-.97 1.34-2.31 1.19-3.65-1.15.05-2.55.77-3.38 1.74-.74.86-1.39 2.23-1.22 3.55 1.29.1 2.6-.65 3.41-1.64Z"/></svg><span>iPhone: apri e installa da Safari</span></a>}
          <button type="button" onClick={close} className="inline-flex items-center justify-center rounded-full px-4 py-2.5 text-center text-sm font-bold text-slate-600 transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-[#2F7ED8]">Non ora</button>
        </div>
      </section>
    </div>
  );
};

const App = () => {
  useLenis();
  useEffect(() => installLocalAnalytics(), []);
  useEffect(() => {
    let lang = "it";
    try { lang = localStorage.getItem("informatic-point-lang") || "it"; } catch {}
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
        <BibleNotesTesterPopup />
      </HashRouter>
    </ErrorBoundary>
  );
};

export default App;


