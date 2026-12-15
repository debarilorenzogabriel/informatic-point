import { useState } from "react";
import { CalendarCheck, MessageCircle, UtensilsCrossed } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { waLink } from "@/lib/contact";

const MENU = {
  Antipasti: [["Burrata e pomodorini", "€9"], ["Polpo alla brace", "€14"]],
  Primi: [["Orecchiette alle cime di rapa", "€12"], ["Spaghetti ai frutti di mare", "€16"]],
  Dolci: [["Tiramisù della casa", "€6"], ["Pasticciotto leccese", "€5"]],
};

const RestaurantPreview = () => {
  const [cat, setCat] = useState("Primi");
  const [people, setPeople] = useState(2);
  const [time, setTime] = useState("20:30");
  const msg = `Ciao, vorrei un sito come la preview ristorante (esempio): prenotazione per ${people} persone alle ${time}.`;
  return (
    <section id="preview-ristorante" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:py-16 sm:px-8 lg:py-20">
      <SectionHeading align="center" eyebrow="Preview sito web" title="Esempio: sito per un ristorante"
        subtitle="Preview minimale e dichiarata come esempio: menu, prenotazione e WhatsApp in una schermata." />
      <Reveal className="device-frame mx-auto mt-10 max-w-3xl">
        <div className="overflow-hidden rounded-[1.35rem] border border-amber-900/10 bg-[#fffaf2] shadow-xl shadow-amber-900/5">
          <div className="bg-[#2b1a12] px-4 py-7 sm:px-6 sm:py-8 text-center text-[#fff7e8]">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-amber-300"><UtensilsCrossed className="h-4 w-4" /> Ristorante esempio</p>
            <h3 className="mt-2 font-display text-3xl font-extrabold">Trattoria del Porto</h3>
            <p className="mt-1 text-sm text-amber-100/80">Cucina pugliese · Molfetta</p>
          </div>
          <div className="flex justify-center gap-2 px-4 pt-5">
            {Object.keys(MENU).map(c => (
              <button key={c} type="button" onClick={() => setCat(c)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold ${cat === c ? "bg-[#b45309] text-white" : "bg-amber-100 text-amber-900"}`}>{c}</button>
            ))}
          </div>
          <ul className="mx-auto max-w-md space-y-3 px-4 py-6 sm:px-6">
            {MENU[cat].map(([name, price]) => (
              <li key={name} className="flex items-baseline gap-2 text-sm">
                <span className="font-semibold text-stone-800">{name}</span>
                <span className="flex-1 border-b border-dotted border-stone-300" />
                <span className="font-extrabold text-[#b45309]">{price}</span>
              </li>
            ))}
          </ul>
          <div className="grid gap-3 border-t border-amber-900/10 bg-white px-4 py-5 sm:px-6 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
            <label className="text-xs font-bold text-stone-600">Persone
              <input type="number" min="1" max="20" value={people} onChange={e => setPeople(e.target.value)}
                className="mt-1 w-full rounded-lg border border-stone-200 px-3 py-2 text-sm" /></label>
            <label className="text-xs font-bold text-stone-600">Orario
              <input type="time" value={time} onChange={e => setTime(e.target.value)}
                className="mt-1 w-full rounded-lg border border-stone-200 px-3 py-2 text-sm" /></label>
            <a href={waLink(msg)} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#128C4B] shadow-[0_12px_28px_-14px_rgba(18,140,75,.8)] px-5 py-2.5 text-sm font-bold text-white active:scale-95">
              <MessageCircle className="h-4 w-4" /> Prenota su WhatsApp
            </a>
          </div>
          <p className="flex items-center justify-center gap-1.5 pb-4 text-[11px] text-stone-500">
            <CalendarCheck className="h-3.5 w-3.5" /> Esempio dimostrativo: nome, menu e prezzi sono inventati per la preview.
          </p>
        </div>
      </Reveal>
    </section>
  );
};

export default RestaurantPreview;
