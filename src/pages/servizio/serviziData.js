// serviziData.js
import proget from "../../assets/progettazione.jpg";
import messa from "../../assets/messa-in-opera.jpg";
import software from "../../assets/software.jpg";
import assistenza from "../../assets/assistenza.jpg";
import consulenza from "../../assets/consulenza_tecnica.jpg";

const serviziData = [
  {
    slug: "progettazione",
    titolo: "Progettazione su Misura",
    descrizione: `Ogni grande progetto inizia da una grande idea. Noi di Futur Elettra trasformiamo le tue esigenze in soluzioni elettriche concrete e performanti. Ci occupiamo della progettazione di:

- Impianti elettrici civili e industriali
- Quadri elettrici e automazione
- Sistemi domotici e di controllo
- Soluzioni energetiche sostenibili

Il nostro team tecnico lavora a stretto contatto con te per realizzare impianti sicuri, affidabili e personalizzati.`,
    image: proget,
    cta: {
      testo: "Contattaci ora per una consulenza gratuita!",
      link: "/contact",
    },
  },
  {
    slug: "messa-in-opera",
    titolo: "Messa in Opera Professionale",
    descrizione: `Diamo vita ai tuoi impianti con precisione, efficienza e competenza. La nostra squadra si occupa dell’installazione completa, con attenzione ai dettagli e nel rispetto delle normative vigenti.

- Montaggio impianti elettrici e quadri
- Collaudi e verifiche funzionali
- Coordinamento in cantiere
- Rispetto dei tempi e del budget

Dal progetto alla realtà, ci pensiamo noi.`,
    image: messa,
    cta: {
      testo: "Richiedi un sopralluogo gratuito",
      link: "/contact",
    },
  },
  {
    slug: "assistenza-a-360",
    titolo: "Assistenza e Manutenzione a 360°",
    descrizione: `Non lasciamo mai soli i nostri clienti. Offriamo un servizio di assistenza completo per mantenere i tuoi impianti sempre al massimo delle prestazioni.

- Pronto intervento in caso di guasti
- Manutenzione programmata e preventiva
- Aggiornamenti impianti obsoleti
- Supporto tecnico continuo

Che sia un’emergenza o un controllo di routine, siamo sempre al tuo fianco.`,
    image: assistenza,
    cta: {
      testo: "Parla con un tecnico adesso",
      link: "/contact",
    },
  },
  {
    slug: "software",
    titolo: "Software e Automazione Intelligente",
    descrizione: `Sviluppiamo software personalizzati per la gestione e il controllo degli impianti elettrici, ottimizzando i processi e migliorando l’efficienza.

- Interfacce intuitive per monitoraggio e gestione
- Software per quadri elettrici e PLC
- Integrazione con sistemi domotici
- Soluzioni su misura per ogni esigenza

Diamo al tuo impianto una mente digitale.`,
    image: software,
    cta: {
      testo: "Richiedi una demo gratuita",
      link: "/contact",
    },
  },
  {
    slug: "consulenza",
    titolo: "Consulenza Tecnica Specializzata",
    descrizione: `Hai un'idea ma non sai da dove iniziare? Ti guidiamo nella scelta delle soluzioni migliori, dalla progettazione alla realizzazione, offrendoti supporto tecnico e strategico.

- Analisi dei fabbisogni
- Studi di fattibilità
- Consulenza normativa e sicurezza
- Affiancamento in ogni fase del progetto

Un partner esperto al tuo fianco, sempre.`,
    image: consulenza,
    cta: {
      testo: "Prenota una consulenza gratuita",
      link: "/contact",
    },
  },
];

export default serviziData;
