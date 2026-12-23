import { useState } from "react";
import { ArrowUpRight, BookOpen, Check, FileCheck2, FileText, Smartphone, Tags } from "lucide-react";
import { FEATURED_PRODUCTS } from "@/data/site";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { getPlatform } from "@/lib/platform";

/* Demo interattive chiaramente simulate: nessun dato reale, nessuno screenshot. */
const inputCls = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand/60";


const DiCoAutoDemo = () => {
  const [tab,setTab]=useState("impianti");
  const [form,setForm]=useState({numero:"IM1335/26",nome:"Impianto Elettrico e Rilevazione Incendi",cliente:"Nome azienda o cliente",comune:"Fasano (BR)"});
  const [done,setDone]=useState(false);
  const set=k=>e=>{setForm({...form,[k]:e.target.value});setDone(false)};
  const tabs=[["impianti","DiCo Impianti"],["qe","DiCo Q.E."],["archivio","Archivio"],["file","File Generati"]];
  return (
    <div className="overflow-hidden rounded-2xl border border-[#dfe6ec] bg-[#f8fafb] font-sans" aria-label="Preview interattiva DiCoAuto">
      <div className="flex items-center justify-between bg-[#17212a] px-4 py-3 text-white">
        <span className="text-sm font-extrabold tracking-tight">DiCoAuto</span>
        <span className="rounded-full bg-[#0f766e] px-2.5 py-1 text-[11px] font-bold">Preview demo</span>
      </div>
      <div className="flex gap-1 overflow-x-auto border-b border-[#dfe6ec] bg-white p-2">
        {tabs.map(([id,label])=><button key={id} type="button" onClick={()=>setTab(id)} className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-bold ${tab===id?"bg-[#0f766e] text-white":"text-[#61707d] hover:bg-[#e6f4f2]"}`}>{label}</button>)}
      </div>
      <div className="p-4">
        {tab==="archivio" ? (
          <div className="rounded-xl border border-[#dfe6ec] bg-white p-3 text-sm">
            <p className="font-bold text-[#17212a]">Archivio DiCo Impianti</p>
            <input aria-label="Cerca dichiarazione demo" placeholder="Cerca per numero, impianto, committente, comune…" className={`${inputCls} mt-3`} />
            <div className="mt-3 flex items-center justify-between rounded-lg bg-[#eef2f5] px-3 py-2 text-xs"><span><b>{form.numero}</b> · {form.nome}</span><span className="font-bold text-[#0f766e]">Excel</span></div>
          </div>
        ) : tab==="file" ? (
          <div className="grid gap-2 text-sm">
            {["Dichiarazione .docx","Dichiarazione .pdf","Allegato CCIAA (facoltativo)"].map(f=><div key={f} className="flex items-center justify-between rounded-xl border border-[#dfe6ec] bg-white px-3 py-2.5"><span className="flex gap-2"><FileText className="h-4 w-4 text-[#0f766e]"/>{f}</span><span className="text-xs font-bold text-[#61707d]">Anteprima</span></div>)}
          </div>
        ) : (
          <>
            <p className="text-sm font-extrabold text-[#17212a]">{tab==="qe"?"Modulo DiCo QE (Quadri Elettrici)":"Modulo DiCo Impianti"}</p>
            <div className="mt-3 grid gap-3 min-[420px]:grid-cols-2">
              <label className="text-xs font-semibold text-[#61707d]">{tab==="qe"?"Matricola QE *":"Numero dichiarazione *"}<input aria-label="Numero dichiarazione demo" className={`${inputCls} mt-1 font-mono`} value={form.numero} onChange={set("numero")} /></label>
              <label className="text-xs font-semibold text-[#61707d]">{tab==="qe"?"Denominazione quadro *":"Nome impianto *"}<input aria-label="Nome impianto demo" className={`${inputCls} mt-1`} value={form.nome} onChange={set("nome")} /></label>
              <label className="text-xs font-semibold text-[#61707d]">Commissionato da *<input aria-label="Commissionato da demo" className={`${inputCls} mt-1`} value={form.cliente} onChange={set("cliente")} /></label>
              <label className="text-xs font-semibold text-[#61707d]">Installato nel comune di *<input aria-label="Comune demo" className={`${inputCls} mt-1`} value={form.comune} onChange={set("comune")} /></label>
            </div>
            <button type="button" onClick={()=>setDone(true)} className="mt-4 w-full rounded-lg bg-[#0f766e] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#115e59] active:scale-[.98]">Salva in Excel e compila Modello Word + PDF</button>
            <div aria-live="polite" className="mt-3 rounded-xl border border-dashed border-[#c3ced8] bg-white p-3 text-sm text-[#61707d]">
              {done?<><p className="flex items-center gap-2 font-bold text-[#17212a]"><FileCheck2 className="h-4 w-4 text-[#0f766e]"/> Anteprima Documento</p><p className="mt-1"><span className="font-mono font-bold">{form.numero}</span> · {form.nome} · {form.comune}</p><p className="mt-1 text-xs">Preview minimale: nessun file creato, nessun dato inviato.</p></>:"Compila la scheda per vedere l’anteprima, come nel flusso reale."}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const BibleNotesDemo = () => {
  const [notes,setNotes]=useState([{t:"Studio personale",b:"Appunto con riferimento Giovanni 3:16 da aprire in JW Library.",tag:"studio",pin:true},{t:"Idea da approfondire",b:"Nota salvata solo sul telefono, senza account.",tag:"personale",pin:false}]);
  const [editing,setEditing]=useState(false);
  const [title,setTitle]=useState("Nuova nota");
  const [body,setBody]=useState("Scrivi qui il tuo appunto…");
  const save=()=>{setNotes([{t:title||"Senza titolo",b:body,tag:"studio",pin:false},...notes]);setEditing(false)};
  return (
    <div className="mx-auto w-full w-full max-w-[330px] rounded-[2rem] border border-ink-600 bg-ink p-2.5 shadow-premium" aria-label="Preview interattiva Bible Notes">
      <div className="overflow-hidden rounded-[1.6rem] bg-white">
        <div className="px-4 pb-2 pt-4">
          <p className="flex items-center justify-between text-base font-extrabold text-[#111]">Bible Notes <span className="rounded-full bg-[#E1ECFF] px-2 py-0.5 text-[10px] font-bold text-[#003087]">Preview</span></p>
          <input aria-label="Cerca note demo" placeholder="Cerca nel testo o nei riferimenti..." className="mt-3 w-full rounded-full border border-[#E1E5E9] bg-[#F3F6FB] px-4 py-2 text-xs outline-none focus:ring-2 focus:ring-[#4A90E2]/50" />
        </div>
        <div className="max-h-[330px] space-y-2.5 overflow-y-auto px-4 pb-3">
          {editing && (
            <div className="rounded-2xl border border-[#E1E5E9] p-3">
              <input aria-label="Titolo nota demo" value={title} onChange={e=>setTitle(e.target.value)} className="w-full text-sm font-bold outline-none" />
              <textarea aria-label="Testo nota demo" rows={3} value={body} onChange={e=>setBody(e.target.value)} className="mt-2 w-full resize-none text-sm outline-none" />
              <button type="button" onClick={save} className="mt-2 w-full rounded-full bg-[#4A90E2] py-2 text-sm font-bold text-white">Salva nota</button>
            </div>
          )}
          {notes.map((n,i)=>(
            <article key={i} className="relative rounded-2xl bg-gradient-to-b from-[#FCF5C9] to-[#F9EEA8] p-3.5 shadow-sm">
              {n.pin && <span className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-[#C0392B]" aria-label="Nota fissata" />}
              <h4 className="pr-5 text-sm font-extrabold text-[#111]">{n.t}</h4>
              <p className="mt-1 text-xs leading-relaxed text-[#555]">{n.b}</p>
              <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#E1ECFF] px-2 py-0.5 text-[10px] font-bold text-[#003087]"><Tags className="h-3 w-3"/>{n.tag}</span>
            </article>
          ))}
        </div>
        <div className="relative border-t border-[#E1E5E9] px-4 py-2.5">
          <div className="flex justify-around text-[11px] font-bold text-[#555]">
            <span className="rounded-full bg-[#2F7ED8]/10 px-3 py-1 text-[#003087]">Note</span><span className="px-3 py-1">Etichette</span><span className="px-3 py-1">Impostazioni</span>
          </div>
          <button type="button" onClick={()=>setEditing(!editing)} className="absolute -top-5 right-4 rounded-full bg-[#4A90E2] px-4 py-2 text-xs font-extrabold text-white shadow-lg active:scale-95">+ Nuova nota</button>
        </div>
      </div>
      <p className="px-2 pb-1 pt-2 text-center text-[11px] text-slate-600">Preview minimale dell’app reale: nulla viene salvato.</p>
    </div>
  );
};

const FeaturedProducts = ({ compact = false }) => {
  const platform = getPlatform();
  const showAndroid = platform !== "ios";
  const showIos = platform !== "android";
  const bibleText = platform === "ios"
    ? "Su iPhone e iPad puoi usare la versione web installabile da Safari: dati solo locali sul dispositivo."
    : platform === "android"
      ? "Android: il test è disponibile. Unisciti al gruppo, poi accetta il test e scarica l'app. Usa lo stesso account Google del Play Store e resta nel test almeno 14 giorni."
      : "Android: il test è disponibile. Unisciti al gruppo, poi accetta il test e scarica l'app. Usa lo stesso account Google del Play Store e resta nel test almeno 14 giorni. Su iPhone puoi usare la versione web installabile da Safari: dati solo locali sul dispositivo.";
  return (
  <section id="prodotti-di-punta" className={`mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-8 ${compact ? "py-14 sm:py-16" : "py-16 sm:py-20 lg:py-24"}`}>
    <SectionHeading eyebrow="Lavori" title={compact ? "Prova i miei prodotti" : "DiCoAuto e Bible Notes, da provare subito"}
      subtitle={compact ? "Preview interattive dei prodotti reali: tocca e compila." : "Demo interattive simulate, non screenshot: compila i campi e vedi il flusso. I repository reali sono su GitHub."} />
    <div className="mt-10 grid gap-5 sm:gap-6 lg:grid-cols-2">
      {FEATURED_PRODUCTS.map((product, i) => (
        <Reveal key={product.id} delay={i * 0.1} className="h-full">
          <article className="flex h-full flex-col min-w-0 overflow-hidden rounded-[1.6rem] border border-slate-200 bg-white p-5 shadow-[0_20px_50px_-34px_rgba(7,20,38,.45)] transition hover:border-brand/50 hover:shadow-premium sm:p-7">
            {!compact && <span className="inline-flex w-fit rounded-full bg-brand/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-brand-dark">{product.badge}</span>}
            <h3 className={`${compact ? "" : "mt-4 "}font-display text-3xl font-extrabold tracking-tight text-ink`}>{product.name}</h3>
            <p className="mt-1 font-semibold text-brand-dark">{product.tagline}</p>
            {!compact && <p className="mt-3 text-sm leading-relaxed text-slate-600">{product.description}</p>}
            <div className="device-frame mt-6 min-w-0"><div className="mb-2 flex items-center gap-1.5 px-2 pt-1" aria-hidden="true"><span className="h-2 w-2 rounded-full bg-[#FFB454]"/><span className="h-2 w-2 rounded-full bg-brand-cyan"/><span className="h-2 w-2 rounded-full bg-iris"/></div>{product.id === "dicoauto" ? <DiCoAutoDemo /> : <BibleNotesDemo />}</div>
            {product.id === "dicoauto" && (
              <div className="mt-5 rounded-2xl border border-[#BFE3DE] bg-[#F0FAF8] p-4">
                <h4 className="font-display text-lg font-extrabold text-ink">Aggiornamenti automatici in app</h4>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">Gli aggiornamenti di DiCoAuto vengono gestiti direttamente in app, senza bisogno di scaricare manualmente dal web ogni volta.</p>
              </div>
            )}
            {product.id === "dicoauto" && (
              <div className="mt-3 rounded-2xl border border-[#BFE3DE] bg-[#F0FAF8] p-4">
                <h4 className="font-display text-lg font-extrabold text-ink">File reali, sempre tuoi</h4>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">DiCoAuto lavora con file reali: se cancelli l'app, i file restano sul computer e puoi tornare a lavorarci manualmente.</p>
              </div>
            )}
            {product.id === "dicoauto" && (<p className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#0078D4] px-3 py-1.5 text-xs font-extrabold text-white"><svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4"><path fill="#fff" d="M3 5.5 10.5 4.4v7.1H3zM11.5 4.3 21 3v8.5h-9.5zM3 12.5h7.5v7.1L3 18.5zM11.5 12.5H21V21l-9.5-1.3z"/></svg>Presto su Microsoft Store</p>)}
            {product.id === "bible-notes" && (
              <div className="mt-5 rounded-2xl border border-[#BFD7F5] bg-[#F3F8FF] p-4">
                <h4 className="font-display text-lg font-extrabold text-ink">Prova Bible Notes in anteprima</h4>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{bibleText}</p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {showAndroid && <a href="https://groups.google.com/g/bible-notes-tester" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full bg-[#2F7ED8] px-4 py-2.5 text-center text-sm font-bold text-white transition hover:brightness-110 active:scale-95">1. Unisciti al gruppo tester</a>}
                  {showAndroid && <a href="https://play.google.com/apps/testing/it.lgdb.biblenotes" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-[#2F7ED8] bg-white px-4 py-2.5 text-center text-sm font-bold text-[#003087] transition hover:bg-[#E1ECFF] active:scale-95"><svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0"><path fill="#00D2FF" d="M3 2.5v19l11-9.5z"/><path fill="#FFE45C" d="m14 12 3.2-2.8L5.5 2.7z"/><path fill="#FF3A44" d="m14 12 3.2 2.8-11.7 6.5z"/><path fill="#00F076" d="m17.2 9.2 3.6 2c.8.5.8 1.6 0 2.1l-3.6 2L14 12z"/></svg><span>2. Accetta il test e scarica</span></a>}
                  {showIos && <a href="https://debarilorenzogabriel.github.io/-bible-notes/pwa/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-center text-sm font-bold text-slate-800 transition hover:bg-slate-50 active:scale-95 sm:col-span-2"><svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="#111827"><path d="M17.05 12.54c-.03-2.89 2.36-4.27 2.47-4.34-1.35-1.97-3.44-2.24-4.18-2.27-1.78-.18-3.47 1.05-4.37 1.05-.9 0-2.29-1.02-3.77-1-1.94.03-3.72 1.13-4.72 2.86-2.01 3.49-.51 8.66 1.45 11.5.96 1.38 2.1 2.94 3.6 2.88 1.45-.06 2-.93 3.74-.93s2.24.93 3.77.9c1.56-.02 2.55-1.41 3.5-2.8 1.1-1.62 1.56-3.18 1.58-3.26-.03-.02-3.04-1.17-3.07-4.59ZM14.16 4.06c.8-.97 1.34-2.31 1.19-3.65-1.15.05-2.55.77-3.38 1.74-.74.86-1.39 2.23-1.22 3.55 1.29.1 2.6-.65 3.41-1.64Z"/></svg><span>iPhone: apri e installa da Safari</span></a>}
                </div>
              </div>
            )}
            {!compact && (
              <ul className="mt-6 flex-1 space-y-2 text-sm text-slate-700">
                {product.features.map((f) => <li key={f} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{f}</li>)}
              </ul>
            )}
            <a href={product.link} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center justify-center gap-2 bg-brand-gradient rounded-full px-6 py-3 text-sm font-bold text-white shadow-glow transition hover:brightness-110 active:scale-95">
              {product.linkLabel}<ArrowUpRight className="h-4 w-4" />
            </a>
          </article>
        </Reveal>
      ))}
    </div>
    <div className="mt-12">
      <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0078D4]">In arrivo</p>
      <h3 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink">Prossimi prodotti Informatic Point</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">Strumenti semplici, in lavorazione. Nessuna data promessa: escono quando sono pronti.</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <article className="rounded-[1.6rem] border border-slate-200 bg-white p-6 shadow-[0_20px_50px_-34px_rgba(7,20,38,.45)]">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0078D4] font-display text-xl font-extrabold text-white">PDF</div>
          <h4 className="mt-5 font-display text-2xl font-extrabold text-ink">PDF Facile</h4>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">Unisci PDF in pochi clic, anche dal menu contestuale di Windows.</p>
          <p className="mt-4 inline-flex rounded-full bg-[#0078D4] px-3 py-1.5 text-xs font-extrabold text-white">Presto su Microsoft Store</p>
        </article>
        <article className="rounded-[1.6rem] border border-slate-200 bg-white p-6 shadow-[0_20px_50px_-34px_rgba(7,20,38,.45)]">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-600 font-display text-xl font-extrabold text-white">WQ</div>
          <h4 className="mt-5 font-display text-2xl font-extrabold text-ink">WeddingQuest</h4>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">Il gioco fotografico per gli invitati: sfide, foto e ricordi da condividere.</p>
          <p className="mt-4 inline-flex rounded-full bg-violet-600 px-3 py-1.5 text-xs font-extrabold text-white">In lavorazione</p>
        </article>
      </div>
    </div>
  </section>
  );
};

export default FeaturedProducts;
