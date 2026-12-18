import {
  Globe,
  LifeBuoy,
  Share2,
  PenTool,
  DraftingCompass,
  AppWindow,
  Table,
  Smartphone,
  Database,
  Bot,
} from "lucide-react";

/* ------------------------------------------------------------------
   CONTENUTI DEL SITO — modifica solo questo file per aggiornare testi,
   contatti, servizi, privacy policy.
------------------------------------------------------------------- */

export const BUSINESS = {
  name: "Informatic Point",
  claim: "Servizi informatici e digitali",
  city: "Molfetta",
  province: "(BA)",
  region: "Puglia",
  phoneDisplay: "+39 366 436 6208",
  phoneHref: "+393664366208",
  whatsappNumber: "393664366208",
  // NOTE: email segnaposto — sostituisci con la tua casella reale
  email: "debari.lorenzogabriel@gmail.com",
  // NOTE: dati segnaposto — completa con i tuoi riferimenti fiscali
  piva: "P.IVA / C.F. — Lavoratore autonomo occasionale (ex art. 2222 c.c.)",
  legalOwner: "Titolare: Lorenzo Gabriel de Bari",
  instagram: "https://www.instagram.com/informatic_point/",
  facebook: "https://www.facebook.com/informaticpoint.it/",
};

export const NAV_LINKS = [
  { label: "Servizi", path: "/servizi" },
  { label: "Lavori", path: "/portfolio" },
  { label: "Chi sono", path: "/chi-sono" },
  { label: "Contatti", path: "/contatti" },
];

export const MARQUEE_ITEMS = [
  "Siti Web",
  "Assistenza Informatica",
  "Social Media",
  "Grafica & Loghi",
  "CAD 2D / 3D",
  "Gestionali Custom",
  "Molfetta · Puglia",
];

export const FEATURED_PRODUCTS = [
  {
    id: "dicoauto",
    badge: "Prodotto di punta",
    name: "DiCoAuto",
    tagline: "Dichiarazioni di conformità, senza caos tra i documenti",
    description:
      "Applicazione web locale per creare in modo semplice e organizzato le Dichiarazioni di conformità, con gestione dei documenti e apertura delle Dichiarazioni in PDF.",
    features: [
      "Creazione guidata delle Dichiarazioni di conformità",
      "Gestione organizzata dei documenti",
      "Apertura delle Dichiarazioni in PDF",
      "Canale pubblico con installer e note di versione",
    ],
    demoSteps: ["Compila i dati", "Controlla la dichiarazione", "Apri il PDF"],
    linkLabel: "Vedi DiCoAuto-Releases su GitHub",
    link: "https://github.com/debarilorenzogabriel/DiCoAuto-Releases",
  },
  {
    id: "bible-notes",
    badge: "Prodotto di punta",
    name: "Bible Notes",
    tagline: "App Android per lo studio biblico e gli appunti",
    description:
      "App Android nativa in Kotlin e Jetpack Compose per prendere appunti in modo semplice e organizzato, con etichette e riferimenti biblici cliccabili.",
    features: [
      "Editor di note per lo studio personale",
      "Etichette per organizzare gli appunti",
      "Riferimenti biblici cliccabili",
      "Apertura dei versetti in JW Library o su jw.org",
    ],
    demoSteps: ["Scrivi la nota", "Aggiungi un'etichetta", "Apri il riferimento"],
    linkLabel: "Vedi Bible Notes su GitHub",
    link: "https://github.com/debarilorenzogabriel/-bible-notes",
  },
];

export const SERVICES = [
  {
    id: "siti-web",
    icon: Globe,
    title: "Realizzazione Siti Web",
    short: "Siti moderni, veloci e ottimizzati SEO per farsi trovare dai clienti.",
    subtitle: "Vetrine aziendali, landing page e progetti ad alta conversione.",
    description:
      "Progetto siti web moderni, ultra-veloci e completamente responsive, ottimizzati per i motori di ricerca. Un design su misura che racconta la tua attività e trasforma i visitatori in clienti.",
    features: [
      "Design responsive e mobile-first",
      "Ottimizzazione SEO e velocità",
      "Pannello di gestione semplice",
      "Integrazione Google Maps e WhatsApp",
    ],
  },
  {
    id: "assistenza-it",
    icon: LifeBuoy,
    title: "Assistenza Informatica",
    short: "Supporto rapido per PC, reti e sicurezza, a casa o in ufficio.",
    subtitle: "Supporto tecnico hardware, software e sicurezza delle reti.",
    description:
      "Diagnosi rapida, riparazione computer, configurazione reti aziendali, backup sicuri e rimozione malware per privati e studi professionali.",
    features: [
      "Riparazione hardware e upgrade SSD/RAM",
      "Reti Wi-Fi e LAN sicure",
      "Backup automatici cloud e locali",
      "Assistenza remota in tempo reale",
    ],
  },
  {
    id: "social-media",
    icon: Share2,
    title: "Gestione Social Media",
    short: "Contenuti e campagne che aumentano visibilità e contatti.",
    subtitle: "Social media marketing e campagne pubblicitarie mirate.",
    description:
      "Strategie di contenuto ingaggianti su Instagram, Facebook e LinkedIn per far crescere la visibilità del tuo brand e generare contatti qualificati.",
    features: [
      "Piano editoriale mensile su misura",
      "Grafiche e reel professionali",
      "Campagne Meta Ads e lead generation",
      "Reportistica e analisi dei risultati",
    ],
  },
  {
    id: "grafica-loghi",
    icon: PenTool,
    title: "Grafica e Loghi",
    short: "Loghi e immagine coordinata che trasmettono autorevolezza.",
    subtitle: "Brand identity, logotipi e materiale pubblicitario.",
    description:
      "Progettazione di loghi unici, immagini coordinate, biglietti da visita, brochure e banner digitali che trasmettono autorevolezza e stile.",
    features: [
      "Studio grafico del logo e brand manual",
      "Biglietti da visita, volantini e pieghevoli",
      "Banner pubblicitari e grafiche web",
      "Vettorializzazione e formati pronti all'uso",
    ],
  },
  {
    id: "cad-tecnica",
    icon: DraftingCompass,
    title: "Disegno CAD",
    short: "Planimetrie e tavole impianti in AutoCAD, da schizzo, PDF o elenco materiali.",
    subtitle: "Ridisegno CAD, tavole impianti e as-built ordinati.",
    description:
      "Trasformo indicazioni, disegni a mano, foto, PDF ed elenchi dei materiali utilizzati in elaborati CAD ordinati in AutoCAD. Servono misure o una planimetria di base per la scala corretta; progettazione e firma restano al tecnico abilitato.",
    features: [
      "Ridisegno da schizzo, foto o PDF",
      "Tavole elettriche, meccaniche e idriche",
      "Climatizzazione e rivelazione incendi",
      "As-built ed elenco elaborati Excel",
    ],
  },
  {
    id: "applicazioni-custom",
    icon: AppWindow,
    title: "Applicazioni e Gestionali Personalizzati",
    short: "Software su misura per automatizzare il lavoro della tua azienda.",
    subtitle: "Software web e desktop costruiti sui tuoi flussi di lavoro.",
    description:
      "Sviluppo gestionali personalizzati, database, CRM e web app pensati esattamente per i flussi di lavoro specifici della tua azienda.",
    features: [
      "Software cloud accessibile ovunque",
      "Automazione di flussi e fatturazione",
      "Integrazione API e database sicuri",
      "Interfaccia intuitiva, senza canoni inutili",
    ],
  },
  {
    id: "excel-office",
    icon: Table,
    title: "Excel, Office e LibreOffice",
    short: "Tracker, dashboard e documenti ordinati con formule che funzionano.",
    subtitle: "Fogli di calcolo e documenti professionali su misura.",
    description: "Tracker per budget, fatture, inventario e attività: formule, menu a tendina, totali e dashboard chiare in Excel, Google Sheets o LibreOffice.",
    features: ["Formule e dashboard", "Menu a tendina e controlli", "Documenti Word/PowerPoint", "Esempi pronti all'uso"],
  },
  {
    id: "app-android",
    icon: Smartphone,
    title: "App Android Kotlin",
    short: "Nuove funzioni, correzioni e schermate moderne in Jetpack Compose.",
    subtitle: "Sviluppo e manutenzione app Android.",
    description: "Correzioni bug, nuove schermate e funzioni per app Android esistenti, con Kotlin e Jetpack Compose.",
    features: ["Bug fix mirati", "Nuove schermate Compose", "Dati locali", "Test manuale"],
  },
  {
    id: "database-automazioni",
    icon: Database,
    title: "Database e Automazioni",
    short: "SQL, MySQL e script Python per eliminare lavoro ripetitivo.",
    subtitle: "Dati in ordine e processi automatici.",
    description: "Database SQL/MySQL, importazioni, report e automazioni Python/JavaScript per risparmiare tempo ogni settimana.",
    features: ["Database SQL/MySQL", "Automazioni Python", "Report automatici", "Integrazioni API"],
  },
];


export const PRICING = [
  { id:"landing", area:"Software", name:"Landing page", price:"da €290", detail:"Una pagina per presentare un servizio o raccogliere contatti.", includes:["Design responsive","Testi guidati e CTA WhatsApp","SEO di base"] },
  { id:"vetrina", area:"Software", name:"Sito vetrina", price:"da €590", detail:"Sito aziendale completo per farsi trovare e contattare.", includes:["Fino a circa 6 pagine","Servizi, portfolio e contatti","SEO locale di base"] },
  { id:"tracker", area:"Software", name:"Tracker Excel / Sheets", price:"da €90", detail:"Foglio con formule, totali e dashboard per il tuo lavoro.", includes:["Excel, Google Sheets o LibreOffice","Formule e menu a tendina","Esempi pronti all'uso"] },
  { id:"android", area:"Software", name:"Fix / funzione Android", price:"da €120", detail:"Correzione bug o piccola funzione in app Kotlin esistente.", includes:["Analisi del problema","Kotlin / Jetpack Compose","Test manuale"] },
  { id:"automazione", area:"Software", name:"Automazione / database", price:"da €150", detail:"Script, report o database per eliminare lavoro ripetitivo.", includes:["Python / JavaScript / SQL","Import ed export dati","Report automatici"] },
  { id:"assistenza", area:"Software", name:"Assistenza informatica", price:"da €35/ora", detail:"PC, reti, configurazioni e supporto per privati e attività.", includes:["Diagnosi chiara","Intervento a Molfetta e dintorni","Preventivo prima di iniziare"] },
  { id:"cad-ridisegno", area:"Disegno CAD", name:"Ridisegno CAD", price:"da €50", detail:"Da schizzo, disegno a mano, foto o PDF a planimetria pulita in AutoCAD: civile base con muri, porte, finestre e layout.", includes:["Planimetria pulita in AutoCAD","Muri, porte, finestre e layout","Da schizzo, foto o PDF"] },
  { id:"cad-impianti", area:"Disegno CAD", name:"Tavole impianti", price:"da €90", detail:"Tavole elettriche, meccaniche, idriche, climatizzazione e rivelazione incendi, anche dall'elenco dei materiali utilizzati.", includes:["Simboli, legenda e quote","Cartiglio ed elaborati ordinati","Anche da elenco materiali"] },
  { id:"cad-asbuilt", area:"Disegno CAD", name:"Completo / As-built", price:"da €150", detail:"Aggiornamento di tavole esistenti con numerazione di dispositivi e materiali ed elenco elaborati Excel per tipologia.", includes:["Aggiornamento tavole esistenti","Numerazione dispositivi e materiali","Elenco elaborati Excel per tipologia"] },
];


export const MAINTENANCE_PLANS = [
  {
    id: "base", name: "Manutenzione Base", shortName: "Base", price: 29, priceLabel: "€29/mese",
    detail: "Per tenere sito o strumento aggiornato senza pensarci ogni mese.",
    includes: [
      "Controllo mensile di aggiornamenti e funzionamento",
      "Verifica backup, se applicabile al progetto",
      "Piccole modifiche a testi o immagini fino a 30 minuti/mese",
      "Supporto via WhatsApp o e-mail in orario lavorativo",
      "Breve riepilogo delle attività svolte",
    ],
  },
  {
    id: "plus", name: "Manutenzione Plus", shortName: "Plus", price: 59, priceLabel: "€59/mese", recommended: true,
    detail: "Per attività che aggiornano contenuti e vogliono un controllo più completo.",
    includes: [
      "Tutto il piano Base",
      "Modifiche o assistenza fino a 1,5 ore/mese",
      "Aggiornamento contenuti forniti dal cliente",
      "Controllo mensile velocità, SEO di base e collegamenti",
      "Verifica backup e report mensile più dettagliato",
    ],
  },
  {
    id: "pro", name: "Manutenzione Pro", shortName: "Pro", price: 99, priceLabel: "€99/mese",
    detail: "Per chi usa sito, tracker o automazioni ogni settimana e vuole priorità.",
    includes: [
      "Tutto il piano Plus",
      "Modifiche, assistenza o piccole ottimizzazioni fino a 3 ore/mese",
      "Controlli di backup e sicurezza più frequenti, se applicabili",
      "Gestione prioritaria delle richieste incluse nel piano",
      "Consulenza mensile fino a 30 minuti, inclusa nelle 3 ore",
    ],
  },
];

export const FAQ_ITEMS = [
  {
    question: "Quanto costa un sito web?",
    answer: "Una landing page parte da €290 e un sito vetrina da €590. Il calcolatore preventivo sul sito mostra una stima trasparente in base a pagine e opzioni; il preventivo finale è gratuito e viene confermato prima di iniziare.",
  },
  {
    question: "Il preventivo è gratuito e senza impegno?",
    answer: "Sì. Raccontami cosa ti serve tramite WhatsApp o il modulo contatti: ricevi una proposta con attività incluse, tempi stimati e prezzo. Puoi decidere con calma, senza impegno.",
  },
  {
    question: "Quanto tempo serve per realizzare un progetto?",
    answer: "Dipende da contenuti, funzioni e rapidità con cui ricevo testi, foto e accessi necessari. Nel preventivo indico una stima dei tempi prima di iniziare e ti aggiorno durante il lavoro.",
  },
  {
    question: "Dominio, hosting e costi di terzi sono inclusi?",
    answer: "Non sono inclusi salvo indicazione scritta nel preventivo. Ti aiuto a scegliere dominio e hosting adatti e, quando possibile, a intestare i servizi direttamente a te, così restano tuoi.",
  },
  {
    question: "Posso aggiornare testi e foto dopo la consegna?",
    answer: "Sì. In base al progetto posso preparare una gestione semplice oppure occuparmene io con un piano di manutenzione mensile da €29. Le nuove funzioni vengono sempre preventivate prima.",
  },
  {
    question: "La manutenzione mensile è obbligatoria?",
    answer: "No, è facoltativa. I piani Base, Plus e Pro costano rispettivamente €29, €59 e €99 al mese e includono controlli, backup quando applicabile e un monte ore chiaro per piccole modifiche o assistenza. Dominio, hosting, licenze e nuove funzioni non sono inclusi.",
  },
  {
    question: "Lavori solo a Molfetta?",
    answer: "Sono a Molfetta e lavoro anche a Bisceglie, Giovinazzo, Terlizzi, Ruvo di Puglia, Bitonto e Bari. Siti web, tracker Excel, app Android e automazioni possono essere seguiti anche a distanza in tutta Italia.",
  },
  {
    question: "Come funziona l'assistenza informatica?",
    answer: "L'assistenza parte da €35 all'ora. Prima spiego diagnosi, intervento proposto e costo stimato; ricambi, licenze e costi di terzi sono esclusi e vengono concordati prima dell'acquisto.",
  },
  {
    question: "Puoi lavorare su un file Excel, un'app Android o un'automazione già esistente?",
    answer: "Sì, dopo una breve analisi del materiale esistente. Tracker Excel e Sheets partono da €90, correzioni o piccole funzioni Android da €120 e automazioni o database da €150; se il lavoro è più ampio, lo preventiviamo prima.",
  },
];

export const LOCAL_AREAS = ["Molfetta","Bisceglie","Giovinazzo","Terlizzi","Ruvo di Puglia","Bitonto","Bari"];

export const PORTFOLIO_PROJECTS = [
  { id:"dicoauto", category:"Software gestionale", name:"DiCoAuto", text:"Applicazione web locale per creare Dichiarazioni di conformità in modo organizzato, gestire i documenti e aprire le Dichiarazioni in PDF.", tech:"Web app locale · PDF · installer pubblico", link:"https://github.com/debarilorenzogabriel/DiCoAuto-Releases", linkLabel:"Repository su GitHub" },
  { id:"bible-notes", category:"App Android", name:"Bible Notes", text:"App Android nativa gratuita per appunti di studio biblico, con etichette e riferimenti cliccabili verso JW Library/jw.org.", tech:"Kotlin · Jetpack Compose · Android", link:"https://github.com/debarilorenzogabriel/-bible-notes", linkLabel:"Repository su GitHub" },
  { id:"informatic-point", category:"Sito web", name:"Informatic Point", text:"Questo stesso sito: vetrina React veloce e mobile-first, demo interattive, prezzi indicativi e contatti WhatsApp/e-mail.", tech:"React · Vite · Tailwind CSS", link:"https://github.com/debarilorenzogabriel/informatic-point", linkLabel:"Codice su GitHub" },
  { id:"tracker", category:"Excel e template", name:"Tracker e template digitali", text:"Tracker con formule e dashboard per budget, fatture, inventario e attività, in Excel, Google Sheets e LibreOffice.", tech:"Excel · Google Sheets · LibreOffice", link:"/contatti?servizio=Tracker%20Excel%20%2F%20Sheets&prezzo=da%20%E2%82%AC90", linkLabel:"Richiedi un tracker simile" },
];

export const WHY_POINTS = [
  {
    title: "Radicato a Molfetta",
    text: "Conosco il territorio e le imprese della Puglia: parliamo faccia a faccia, senza call center.",
  },
  {
    title: "Risposte rapide",
    text: "Ogni messaggio riceve risposta in tempi brevi, con soluzioni chiare e concrete.",
  },
  {
    title: "Prezzi trasparenti",
    text: "Preventivi chiari e dettagliati, senza sorprese in fattura né costi nascosti.",
  },
  {
    title: "Supporto continuo",
    text: "Non sparisco dopo la consegna: resto il tuo punto di riferimento nel tempo.",
  },
];


export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Ti ascolto",
    text: "Raccontami la tua attività e il tuo obiettivo: analizziamo insieme la soluzione giusta.",
  },
  {
    step: "02",
    title: "Preventivo chiaro",
    text: "Ricevi un preventivo dettagliato, gratuito e senza impegno, in tempi rapidi.",
  },
  {
    step: "03",
    title: "Realizzazione",
    text: "Lavoro con aggiornamenti costanti, finché il risultato non ti soddisfa.",
  },
  {
    step: "04",
    title: "Supporto",
    text: "Dopo la consegna resto al tuo fianco per aggiornamenti e assistenza.",
  },
];

export const VALUES = [
  "Chiarezza prima della tecnologia",
  "Soluzioni su misura, mai pacchetti preconfezionati",
  "Puntualità e rispetto delle scadenze",
  "Formazione: il cliente capisce ciò che usa",
];

export const STACK_CHIPS = [
  "HTML · CSS · JavaScript",
  "React",
  "WordPress",
  "Python",
  "AutoCAD",
  "Adobe Creative Suite",
  "Meta Business Suite",
  "MySQL",
];

export const PORTFOLIO_CATEGORIES = [
  "Siti Web",
  "Gestionali",
  "Grafica & Loghi",
  "Social Media",
  "CAD & Tecnica",
];

export const PRIVACY_SECTIONS = [
  {
    id: "titolare",
    title: "1. Titolare del trattamento",
    body: [
      "Il titolare del trattamento dei dati personali è Informatic Point — Lorenzo Gabriel de Bari, con sede a Molfetta (BA), contattabile all'indirizzo e-mail e ai recapiti indicati nella sezione «Contatti» del presente sito.",
    ],
  },
  {
    id: "dati-raccolti",
    title: "2. Dati raccolti e finalità",
    body: [
      "Il presente sito non utilizza database propri né moduli di invio automatico dei dati. I dati personali (nome, e-mail, numero di telefono e contenuto del messaggio) vengono comunicati dall'utente esclusivamente tramite i canali di contatto diretti (postа elettronica e WhatsApp) e utilizzati dal titolare al solo fine di rispondere alle richieste ricevute, fornire preventivi ed erogare i servizi richiesti.",
      "L'accettazione è facoltativa; tuttavia, senza fornire i dati necessari non sarà possibile ricevere risposta alle richieste inviate.",
    ],
  },
  {
    id: "base-giuridica",
    title: "3. Base giuridica del trattamento",
    body: [
      "Il trattamento è effettuato sulla base dell'esecuzione di misure precontrattuali e contrattuali (art. 6, lett. b del Regolamento UE 2016/679) nonché del legittimo interesse del titolare a gestire le richieste ricevute.",
    ],
  },
  {
    id: "conservazione",
    title: "4. Modalità e durata della conservazione",
    body: [
      "I dati sono trattati con strumenti informatici e cartacei, con logiche strettamente correlate alle finalità sopra indicate. I dati relativi alle richieste di contatto sono conservati per il tempo necessario a gestirle e, in caso di rapporto contrattuale, per gli obblighi di legge e fiscali eventualmente applicabili.",
    ],
  },
  {
    id: "cookie",
    title: "5. Cookie",
    body: [
      "Il sito non utilizza cookie di profilazione né strumenti di tracciamento di terze parti. Per capire in forma anonima quali pulsanti vengono usati, il browser salva localmente sul dispositivo (localStorage) semplici conteggi di clic WhatsApp, preventivo e download: questi dati non vengono trasmessi a Informatic Point né a terzi, non identificano l'utente e possono essere azzerati dalla pagina Statistiche locali o cancellando i dati del browser.",
    ],
  },
  {
    id: "diritti",
    title: "6. Diritti dell'interessato",
    body: [
      "Ai sensi degli artt. 15-22 del Regolamento UE 2016/679 l'interessato ha il diritto di: accedere ai propri dati personali, chiederne la rettifica o la cancellazione, limitarne il trattamento, opporvisi per motivi legittimi, richiederne la portabilità e proporre reclamo al Garante per la protezione dei dati personali.",
      "Per esercitare i propri diritti è possibile scrivere al titolare tramite i recapiti indicati nella pagina «Contatti».",
    ],
  },
  {
    id: "aggiornamenti",
    title: "7. Aggiornamenti della policy",
    body: [
      "La presente informativa può essere modificata in qualsiasi momento. Le modifiche verranno pubblicate su questa pagina con indicazione della data di aggiornamento. Ultimo aggiornamento: 15/12/2026.",
    ],
  },
];

export const GOOGLE_REVIEWS = { enabled: false, profileUrl: "", reviews: [] };

export const IMAGES = {
  molfetta:
    "https://images.unsplash.com/photo-1579795793974-50a421b4811b?auto=format&fit=crop&w=1200&q=80",
  workspace:
    "https://images.unsplash.com/photo-1787839193855-766a9d729b91?auto=format&fit=crop&w=1200&q=80",
  desk:
    "https://images.pexels.com/photos/16307279/pexels-photo-16307279.jpeg?auto=compress&cs=tinysrgb&w=1200",
};
