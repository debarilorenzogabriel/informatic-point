import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";
import { NAV_LINKS } from "@/data/site";

const FlagIcon = ({ lang }) => lang === "en" ? (
  <svg viewBox="0 0 60 40" className="h-5 w-7 shrink-0 overflow-hidden rounded-[4px] shadow-sm ring-1 ring-black/10" role="img" aria-label="Bandiera Regno Unito">
    <rect width="60" height="40" fill="#012169"/>
    <path d="M0 0l60 40M60 0L0 40" stroke="#fff" strokeWidth="8"/>
    <path d="M0 0l60 40M60 0L0 40" stroke="#C8102E" strokeWidth="3"/>
    <path d="M30 0v40M0 20h60" stroke="#fff" strokeWidth="13"/>
    <path d="M30 0v40M0 20h60" stroke="#C8102E" strokeWidth="8"/>
  </svg>
) : (
  <svg viewBox="0 0 60 40" className="h-5 w-7 shrink-0 overflow-hidden rounded-[4px] shadow-sm ring-1 ring-black/10" role="img" aria-label="Bandiera Italia">
    <rect width="20" height="40" fill="#009246"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#CE2B37"/>
  </svg>
);

const getSiteLanguage = () => {
  try { return localStorage.getItem("informatic-point-lang") === "en" ? "en" : "it"; } catch { return "it"; }
};

const setSiteLanguage = (lang) => {
  try { localStorage.setItem("informatic-point-lang", lang); } catch {}
  const value = lang === "en" ? "/it/en" : "/it/it";
  document.cookie = `googtrans=${value}; path=/; max-age=31536000; SameSite=Lax`;
  document.cookie = `googtrans=${value}; path=/informatic-point/; max-age=31536000; SameSite=Lax`;
  window.location.reload();
};

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const lang = getSiteLanguage();
  const nextLang = lang === "en" ? "it" : "en";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header
      className={`glass fixed inset-x-0 top-0 z-40 border-b border-white/70 transition-shadow duration-300 ${scrolled ? "shadow-[0_12px_35px_-24px_rgba(7,20,38,.45)]" : ""}`}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-8">
        <Link
          to="/"
          data-testid="nav-logo"
          aria-label="Informatic Point — Home"
          className="min-w-0 shrink"
        >
          <Logo />
        </Link>

        <nav aria-label="Navigazione principale" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  data-testid={`nav-link-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                  className={({ isActive }) =>
                    `relative text-sm font-semibold tracking-tight transition-colors ${
                      isActive ? "text-brand-dark" : "text-slate-600 hover:text-ink"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-dot"
                          className="absolute -bottom-2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-brand"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setSiteLanguage(nextLang)}
            aria-label={nextLang === "en" ? "Translate the whole website into English" : "Traduci tutto il sito in italiano"}
            title={nextLang === "en" ? "English" : "Italiano"}
            className="notranslate inline-flex h-10 items-center gap-2 rounded-full border border-slate-300 bg-white/90 px-3 text-sm font-extrabold text-ink shadow-sm transition-colors hover:border-brand hover:text-brand-dark"
          >
            <FlagIcon lang={nextLang} />
            {nextLang.toUpperCase()}
          </button>
          <Link
            to="/contatti"
            data-testid="nav-cta-quote"
            className="group hidden items-center gap-2 bg-brand-gradient rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-glow transition-all duration-300 hover:brightness-110 active:scale-95 sm:inline-flex"
          >
            Preventivo
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            data-testid="nav-mobile-toggle"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Chiudi menu" : "Apri menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 text-ink transition-colors hover:border-brand hover:text-brand-dark lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            id="menu-mobile"
            aria-label="Menu mobile"
            className="max-h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain border-b border-white/70 bg-paper/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="space-y-1 px-4 pb-6 pt-2 sm:px-5">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.path}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <NavLink
                    to={link.path}
                    data-testid={`nav-mobile-link-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-2.5 font-display text-xl font-bold tracking-tight ${
                        isActive ? "text-brand-dark" : "text-ink hover:text-brand-dark"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.li>
              ))}
              <li className="pt-3">
                <Link
                  to="/contatti"
                  data-testid="nav-cta-quote-mobile"
                  className="flex items-center justify-center gap-2 bg-brand-gradient rounded-full px-6 py-3.5 text-sm font-bold text-white shadow-glow active:scale-95"
                >
                  Richiedi un preventivo
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
