// The Catalan copy: the same objects as site.ts, in Catalan, for the pages
// under /ca/. Each one is typed as its Spanish twin, so a field added to the
// Spanish copy and not here fails the build rather than rendering blank.
//
// Only words live here. Photos, anchors and anything that is not language are
// taken from the Spanish objects, so they are set in one place; links point at
// the Catalan pages through `routes` in src/i18n.ts.
//
// As in Spanish: prices, names, emails and handles are unchanged, the classes
// taught in English keep their English descriptions, and [PLACEHOLDER] marks
// copy still to come. "Ioga" is the common noun; named styles and lineages
// (Yin Yoga, Hatha Yoga, Vini Yoga, Karma Yoga) keep their usual spelling, as
// does the studio's name.
import * as es from "./site";
import { routes } from "../i18n";

const r = (key: keyof typeof routes) => routes[key].ca;

export const siteMeta: typeof es.siteMeta = {
  ...es.siteMeta,
  defaultTitle: "Estudi de ioga a Gràcia · Eixample | Adarsha Yoga",
  description:
    "Adarsha Yoga és un estudi de ioga de barri a Barcelona, al costat del metro Verdaguer. Classes grupals, sessions particulars, ioga a l’oficina i lloguer de sala.",
  navigationLabel: "Navegació principal",
  homeLabel: "Adarsha Yoga inici",
  languageLabel: "Idioma",
};

export const contact: typeof es.contact = {
  ...es.contact,
  pageTitle: "Contacte · Carrer de Girona 166, al costat de Verdaguer | Adarsha Yoga",
  description:
    "Estudi de ioga al carrer de Girona 166, Barcelona, al costat del metro Verdaguer. Escriu-nos a hello@adarshayoga.es i reserva la teva primera classe amb nosaltres.",
  heading: "Contacte",
  addressHeading: "Adreça",
  // The street's official name is Catalan; the number, door and postcode are
  // the Spanish page's.
  addressLines: ["Carrer de Girona 166", "Entresol 3", "08037 Barcelona"],
  contactHeading: "Contacte",
  intro: "Posa’t en contacte amb nosaltres enviant-nos un correu :-)",
  signoff: "Una abraçada de la Laia i en Kristoff, Adarsha Yoga",
  photoAlt: "Professors d’Adarsha Yoga asseguts junts a la sala",
  mapTitle: "Mapa d’Adarsha Yoga",
};

export const bannerCopy: typeof es.bannerCopy = {
  text: "🪷 Benvinguda/ut! Ets alumna nova o alumne nou? Consulta el nostre horari i reserva la teva primera classe aquí 🌞 →",
  href: `${r("horario")}#horario`,
};

export const navItems: typeof es.navItems = [
  { href: r("yoga"), label: "IOGA" },
  { href: r("horario"), label: "Horari" },
  { href: r("eventos"), label: "Esdeveniments" },
  { href: r("equipo"), label: "Equip" },
  { href: r("espacio"), label: "Espai" },
  { href: r("contacto"), label: "Contacte" },
];

const [homeGroup, homeIndividual, homeOficina] = es.homeCopy.practiceOptions;

export const homeCopy: typeof es.homeCopy = {
  // Split on the first sentence, as in Spanish: keep the full stop after the
  // name.
  title: "Adarsha Yoga. Ioga com a pràctica.",
  body: [
    "Avui dia és fàcil trobar el ioga com a exercici. Té els seus beneficis i els seus límits. Comença quan desenrotlles l’estora i s’acaba quan la reculls.",
    "D’altra banda: la pràctica. Una pràctica s’estén a tota la vida. És la manera de viure en el món, de relacionar-te amb el cos, la respiració i la ment.",
    "A Adarsha, tornem a la base: el ioga com a pràctica. Guanyaràs força, flexibilitat i mobilitat. Segons la classe, l’endemà tindràs agulletes. Però aquesta feina no va sola: forma part d’un camí cap a més equilibri, més claredat i més calma.",
  ],
  scheduleCta: "HORARI",
  scheduleHref: `${r("horario")}#horario`,
  heroAlt: "Pràctica de ioga a Adarsha Yoga",
  practiceHeading: "Com t’agradaria practicar?",
  practiceOptions: [
    { ...homeGroup, title: "Classes grupals", body: "Hatha Vinyasa, Yin somàtic, Ioga Integral, Força i Mobilitat i més.", cta: "Veure les classes", href: `${r("yoga")}#clases`, alt: "Classes grupals de ioga a Adarsha Yoga, Barcelona" },
    { ...homeIndividual, title: "Sessions particulars", body: "Una sessió puntual o un acompanyament continuat, a la teva mida.", cta: "Saber-ne més", href: r("individuales"), alt: "Sessió particular de ioga a Adarsha Yoga, Barcelona" },
    { ...homeOficina, title: "Ioga a l’oficina", body: "Per a equips que passen el dia asseguts.", cta: "Saber-ne més", href: r("oficina"), alt: "Ioga a l’oficina amb Adarsha Yoga" },
  ],
  alsoTitle: "Què més hi ha a Adarsha?",
  alsoBody: [
    "La Raquel Jaroslavsky, una terapeuta corporal especialitzada en sòl pelvià i sexualitat.",
    "Descobreix les seves sessions de Moviment i Consciència Pèlvica per relaxar, flexibilitzar i tonificar la musculatura del sòl pelvià.",
  ],
  alsoCta: "Raquel — Consciència Pèlvica",
  alsoHref: r("colaboradores"),
  alsoImageAlt: "Moviment i consciència pèlvica",
};

export const horarioCopy: typeof es.horarioCopy = {
  heading: "Horari",
  pageTitle: "Horari i reserves de classes de ioga | Adarsha Yoga",
  description:
    "Consulta l’horari setmanal de classes de ioga a Adarsha Yoga i reserva la teva plaça en línia. Al costat del metro Verdaguer, a Barcelona.",
  photoAlt: "Pràctica de ioga a la sala d’Adarsha Yoga, Barcelona",
};

export const eventosCopy: typeof es.eventosCopy = {
  heading: "Esdeveniments",
  pageTitle: "Workshops, tallers i esdeveniments de ioga a Barcelona | Adarsha Yoga",
  description:
    "Workshops, tallers i formacions de ioga a Adarsha Yoga, al costat del metro Verdaguer a Barcelona. Consulta els propers esdeveniments i reserva la teva plaça en línia.",
  fallback: "Carregant els propers esdeveniments…",
  fallbackLinkLabel: "Veure els esdeveniments a Momoyoga",
};

const [hathaVinyasa, dynamicHatha, yogaIntegral, yinYoga, hathaFuerza] = es.yogaCopy.classes;

export const yogaCopy: typeof es.yogaCopy = {
  pageTitle: "Classes de Hatha Vinyasa, Yin i Ioga Integral a Barcelona | Adarsha Yoga",
  description:
    "Classes de Hatha Vinyasa, Yin Yoga i Ioga Integral a Barcelona, al costat del metro Verdaguer. El ioga com a pràctica: ajustos físics, classes que s’adapten a tu i progressió.",
  introTitle: "Què ens fa diferents?",
  introQuestion: "Busques un estudi on sentir-te com a casa?",
  practiceAlt: "Pràctica de ioga a la sala d’Adarsha Yoga, Barcelona",
  groupClassAlt: "Classe grupal de ioga a Adarsha Yoga, Barcelona",
  membershipAlt: "Pràctica de ioga a la sala d’Adarsha Yoga, Barcelona",
  pillars: [
    {
      title: "Primer, la base",
      body: ["Comencem per allò que sovint es passa per alt: l’alineació i la respiració. Aprens a sentir quin múscul has d’activar i quina tensió has de deixar anar i, amb el temps, desenvolupes més connexió amb el cos. Des d’aquí, pots aprofundir en la pràctica amb més autonomia i fluir en les postures sense forçar-les."],
    },
    {
      title: "Una progressió que es nota",
      body: ["Les classes estan organitzades per grups de postures que preparen el cos de manera progressiva i segura, perquè avancis amb confiança en cada moviment. Amb una pràctica constant, t’anem presentant els diferents tipus de postures: aprens a entrar tant en una flexió com en una extensió, tant en postures dempeus com sobre el cap. Treballem el cos sencer. I un dia, gairebé sense adonar-te’n, et trobes a gust en la postura que fa uns mesos semblava impossible."],
    },
    {
      title: "Una pràctica que s’adapta a tu",
      body: ["Ens interessa la teva història: qui ets, per què practiques, què necessites en aquest moment de la teva vida. Ensenyem, però sobretot observem: tant si comences com si tens una lesió o una pràctica avançada, et donem modificacions perquè les postures s’adaptin a tu. I quan les paraules no hi arriben, un ajust físic sí, sempre amb propòsit i cura. Seguim el teu progrés de debò, setmana rere setmana, i t’acompanyem en el camí."],
    },
  ],
  classesTitle: "Classes",
  classesIntro: "[PLACEHOLDER]",
  classesCta: "Reserva la teva primera classe avui",
  classesCtaHref: `${r("horario")}#reserva`,
  pricesHeading: "Preus",
  pricesCta: "Compra la teva classe",
  classes: [
    {
      ...hathaVinyasa,
      imageAlt: "Classe de Hatha Vinyasa a Adarsha Yoga, Barcelona",
      body: "Una pràctica dinàmica i de més intensitat. Sincronitzem moviment i respiració en seqüències fluides que desafien la força i la flexibilitat, per portar la teva pràctica a un altre nivell. Mantenint l’atenció en la respiració, portem la ment a un estat de calma activa i profunda per enfortir el sistema nerviós.",
    },
    // Taught in English, so its description stays in English, as in Spanish.
    { ...dynamicHatha, imageAlt: "Classe de Hatha Vinyasa II a Adarsha Yoga, Barcelona" },
    {
      ...yogaIntegral,
      imageAlt: "Classe de Ioga Integral a Adarsha Yoga, Barcelona",
      title: "Ioga Integral",
      body: "Una modalitat més suau per a qui busca un ritme pausat i conscient, tant si vols una classe per aprendre les bases com si vols practicar durant l’embaràs o en l’etapa de la maduresa. Ens centrem en tècniques de respiració, postures estables, l’aprenentatge de l’alineació i la relaxació profunda per restaurar la vitalitat i la mobilitat de tot el cos.",
    },
    {
      ...yinYoga,
      imageAlt: "Classe de Yin Yoga a Adarsha Yoga, Barcelona",
      title: "Yin Yoga Somàtic (presencial/en línia)",
      body: "Pensada per deixar enrere el ritme del dia a dia, restaurar el sistema nerviós i retrobar l’equilibri interior. Combinem tècniques de respiració suau amb moviment somàtic i postures restauratives per alliberar tensions i accedir a un estat meditatiu.",
    },
    // English with Spanish support, announced in both, as in Spanish. The name
    // is the one on the schedule.
    { ...hathaFuerza, imageAlt: "Classe de Hatha Fuerza a Adarsha Yoga, Barcelona" },
  ],
  membershipTitle: "Què inclou la teva mensualitat",
  membership: [
    { title: "Tutoria inicial (30 min)", body: "Abans de començar, una sessió individual per saber d’on parteixes: lesions, objectius, què busques en la pràctica." },
    { title: "Comunitat", body: "Un diumenge al mes ens trobem per al Sunday Yoga Club. Primer practiquem; després connectem més enllà de l’estora amb txai, conversa i galetes fetes a casa amb molt d’amor." },
    { title: "Descompte en tallers", body: "Participació a preu reduït en tallers especials per aprofundir en postures avançades i aspectes específics de la pràctica." },
    { title: "Sessió de seguiment anual", body: "Un cop l’any, 30 minuts per revisar la teva pràctica i aprofundir-hi." },
    { title: "Material en línia", body: "[PLACEHOLDER]" },
  ],
  prices: [
    {
      title: "Classes Grupals",
      items: [
        "Mensualitat 5 classes / mes: 65 €",
        "Mensualitat il·limitada: 90 €",
        "Classe solta: 20 €",
        "Bo de 3 classes: 50 €",
        "Bo de 10 classes: 150 €",
      ],
    },
    {
      title: "Sessions Particulars",
      items: [
        "Sessió solta: 60 €",
        "Bo de 4 sessions: 180 €",
        "Bo de 10 sessions: 400 €",
      ],
    },
  ],
  individualTeaserTitle: "Sessions particulars",
  individualTeaser: "Una sessió puntual o un acompanyament continuat, a la teva mida.",
  individualTeaserCta: "Saber-ne més",
  individualTeaserHref: r("individuales"),
  officeTeaserTitle: "Ioga a l’oficina",
  officeTeaser:
    "Portem el ioga, la meditació i la respiració conscient a la teva oficina. Per a equips que passen el dia asseguts: menys tensió, més mobilitat i més claredat mental.",
  officeTeaserCta: "Saber-ne més",
  officeTeaserHref: r("oficina"),
};

// "Sessions", never "classes", as in Spanish.
export const individualesCopy: typeof es.individualesCopy = {
  pageTitle: "Sessions particulars de ioga a Barcelona | Adarsha Yoga",
  description:
    "Sessions particulars de ioga a Barcelona: una sessió puntual o un programa de pràctica personal, adaptats al teu cos, als teus ritmes i als teus objectius.",
  heading: "Sessions particulars adaptades al teu cos",
  intro: "Si busques un acompanyament exclusiu per integrar el ioga a la teva vida segons els teus propis ritmes i objectius, hem dissenyat dues maneres de treballar junts.",
  options: [
    { title: "Sessió Individual Estratègica", body: "Ideal per resoldre dubtes puntuals, si hi ha algun grup de postures que necessites aprendre de manera més profunda, o per dissenyar una seqüència personalitzada que puguis practicar de manera autònoma a casa." },
    { title: "Programa de Pràctica Personal", body: "Un procés d’acompanyament profund amb sessions setmanals o quinzenals. Treballarem de manera constant en els teus objectius perquè experimentis els beneficis del ioga de manera integral i conscient." },
  ],
  closing: "Vols començar el programa? Comencem amb una sessió per conèixer-nos, escoltar les teves necessitats i traçar el camí de la teva pràctica.",
  imageAlt: "Sessió particular de ioga a Adarsha Yoga, Barcelona",
};

export const oficinaCopy: typeof es.oficinaCopy = {
  pageTitle: "Ioga a l’oficina per a empreses a Barcelona | Adarsha Yoga",
  description:
    "Ioga, meditació i respiració conscient a la teva oficina, a Barcelona. Classes per a empreses que tenen cura de la salut física i mental del seu equip.",
  heading: "Ioga a l’oficina per a la salut física i mental del teu equip",
  body: [
    "La integració del ioga, la meditació i la respiració conscient a l’oficina transforma l’entorn laboral en un espai de concentració i benestar.",
    "En alliberar les tensions del sedentarisme i regular el sistema nerviós, l’equip recupera la mobilitat física i la claredat mental necessàries per afrontar cada repte.",
    "Tenir cura de la salut integral dels treballadors cultiva una cultura de presència i vitalitat.",
  ],
  cta: "Sol·licita més informació",
  ctaHref: `${r("contacto")}#contacto`,
  imageAlt: "Ioga a l’oficina per a empreses",
};

export const footerCopy: typeof es.footerCopy = {
  tagline: "Un refugi de ioga, presència i calma a Barcelona.",
  googleReviews: {
    ...es.footerCopy.googleReviews,
    prefix: "a Google",
    suffix: "ressenyes",
  },
  columns: {
    visit: {
      heading: "On som",
      metro: "Al costat del metro Verdaguer (L4/L5)",
      mapCta: "Veure-ho al mapa",
    },
    contact: {
      heading: "Contacte",
    },
    follow: {
      heading: "Segueix-nos",
    },
  },
};

export const espacioCopy: typeof es.espacioCopy = {
  pageTitle: "Sala de ioga per a esdeveniments a Gràcia · Eixample | Adarsha Yoga",
  description:
    "Lloga una sala de ioga de 50 m² amb llum natural al costat del metro Verdaguer, a Barcelona. Ideal per a formacions, tallers, teràpies i sessions individuals.",
  heading: "Busques un lloc on desenvolupar els teus projectes?",
  body: [
    "Adarsha Yoga és un estudi de 50 m² amb llum natural i totalment equipat, al costat del metro Verdaguer (L4/L5/T4). Obrim les nostres portes a professionals holístics, formadors de creixement personal i terapeutes del moviment.",
  ],
  uses: [
    "Formacions intensives de cap de setmana",
    "Workshops i tallers",
    "Constel·lacions familiars",
    "Sessions individuals",
    "Classes regulars en els horaris disponibles",
  ],
  emailPrefix: "Escriu-nos a",
  emailSuffix: "per a reserves i més informació.",
  emailSubject: "Lloguer de sala",
  heroAlt: "Adarsha Yoga",
  shelfAlt: "Material de ioga a Adarsha Yoga",
  tallAlt: "Llum natural a Adarsha Yoga",
  detailAlt: "Detall de l’estudi",
  details: {
    addressHeading: "Adreça",
    addressLines: ["Carrer de Girona 166, entresol 3", "Barcelona"],
    contactHeading: "Contacte",
    visitsHeading: "Visites a l’espai",
  },
  visits: ["Dilluns 18:15 - 18:30", "Dijous 13:15 - 13:30", "Divendres 18:30 - 18:45"],
};

export const colaboradoresCopy: typeof es.colaboradoresCopy = {
  ...es.colaboradoresCopy,
  pageTitle: "Sòl pelvià i moviment conscient a Barcelona | Adarsha Yoga",
  description:
    "Moviment i Consciència Pèlvica amb Raquel Jaroslavsky a Adarsha Yoga: sessions per relaxar, flexibilitzar i tonificar el sòl pelvià a Barcelona.",
  title: "Els nostres col·laboradors",
  subtitle: "Coneix altres activitats que tenen lloc a Adarsha Yoga",
  activity: "Moviment & Consciència Pèlvica",
  teacher: "amb la Raquel Jaroslavsky",
  question: "Et sents desconnectada de la teva pelvis?",
  body: [
    "La teva pelvis és el centre de la teva vitalitat: un espai de calma, força i plaer que espera ser habitat.",
    "Sovint, aquesta part del nostre cos queda oblidada o carregada de tensions i memòries que no sempre sabem com alliberar.",
    "Les sessions de Moviment i Consciència Pèlvica neixen per transformar aquesta sensació en una relació més propera, sentida i vital amb el teu propi cos, a través del moviment i la relaxació en un clima de seguretat i sense judicis.",
    "La Raquel, terapeuta corporal especialitzada en sòl pelvià i sexualitat, t’acompanyarà a redescobrir la teva anatomia i a despertar la teva pelvis. A través d’exercicis dissenyats per relaxar, flexibilitzar i tonificar la musculatura del sòl pelvià, no només millorarem la teva salut física, sinó que obrirem la porta a nous llenguatges per reconnectar amb el desig, l’energia vital i un erotisme més conscient.",
    "Regala’t un espai per habitar-te de manera plena i recuperar el teu benestar més profund.",
  ],
  mainAlt: "Sessió de moviment i consciència pèlvica",
  personalAlt: "Acompanyament personalitzat",
  scheduleHeading: "Horaris",
  schedule: "Sessions grupals: Dimecres 10:00 - 11:15 / Dimarts i Dijous 17:45 - 19:00",
  booking: { ...es.colaboradoresCopy.booking, prefix: "Reserves:" },
  pricesHeading: "Sessions de Moviment i Consciència Pèlvica",
  prices: [
    "Sessió solta grupal: 35 €",
    "Sessió individual: 50 €",
    "Quota trimestral de 2 sessions al mes: 150 €",
    "Quota trimestral de 4 sessions al mes: 300 €",
  ],
  personalizedHeading: "Acompanyament personalitzat",
  personalizedLead: "La constància és la clau per alliberar bloquejos, guanyar mobilitat i sentir canvis reals.",
  personalizedIntro: "Si busques un espai més íntim o treballar de manera específica les teves necessitats, també oferim:",
  personalizedOptions: [
    { title: "Sessions Individuals", body: "Un espai privat per aprofundir en el teu procés i al teu ritme." },
    { title: "Sessions Duo", body: "Una trobada per deixar anar tensions i reconnectar en companyia (amiga, parella o familiar)." },
    { title: "Experiències per a Grups", body: "Tallers dissenyats per sentir la pelvis i despertar l’energia vital de manera col·lectiva." },
  ],
};

const [laia, kristoff, raquel] = es.equipoCopy.members;

export const equipoCopy: typeof es.equipoCopy = {
  ...es.equipoCopy,
  pageTitle: "Professors de ioga a Barcelona | Adarsha Yoga",
  description:
    "Coneix l’equip d’Adarsha Yoga: Laia Espejo, Kristoff Malejczuk i Raquel Jaroslavsky. Professors propers que acompanyen la teva pràctica al teu propi ritme.",
  meaning: ["«Adarsha» vol dir «mirall» en sànscrit.", "Adarsha Yoga: un estudi per observar-se i transformar-se de dins cap a fora."],
  heading: "Qui som",
  intro: "Cadascú de nosaltres aporta la seva pròpia experiència, sensibilitat i estil, però compartim un mateix propòsit: acompanyar-te en el teu procés amb cura, respecte i de manera propera.",
  invite:
    "Et dediques al moviment conscient o a la salut holística? Vols formar part del nostre equip de col·laboradors? Posa’t en contacte amb nosaltres; ens encantarà saber de tu.",
  members: [
    { ...laia, role: "Professora de Ioga", title: "Fundadora", href: r("bioLaia") },
    { ...kristoff, role: "Professor de Ioga", title: "Director d’operacions", href: r("bioKristoff") },
    { ...raquel, role: "Professora de Moviment i Consciència Pèlvica", title: "Col·laboradora", href: r("colaboradores") },
  ],
};

const [laia1, laia2, laia3] = es.bioCopy.laia.sections;
const [kristoff1, kristoff2] = es.bioCopy.kristoff.sections;

export const bioCopy: typeof es.bioCopy = {
  laia: {
    ...es.bioCopy.laia,
    pageTitle: "Sobre la Laia | Adarsha Yoga",
    description:
      "Laia Espejo Dotti, fundadora d’Adarsha Yoga i professora de Hatha Vinyasa. El seu camí en el ioga, les seves formacions i la seva manera d’acompanyar la pràctica.",
    heading: "Sobre la Laia.",
    sections: [
      {
        ...laia1,
        imageAlt: "Laia Espejo Dotti asseguda a l’estudi",
        paragraphs: [
          "El ioga és un camí per a la recerca de l’infinit a l’interior, i aquesta recerca és la que dona propòsit a la meva vida.",
          "Tot allò relacionat amb el ioga ha despertat en mi una enorme curiositat des de molt petita.",
          "El meu primer contacte amb el Hatha Yoga va ser de ben petita, quan el meu pare desapareixia misteriosament a la seva habitació a “fer la pràctica”... i també vaig tenir la gran sort que, de tant en tant, em portés a practicar amb el seu professor de ioga, en Joan Enreig, que ensenyava Vini Yoga segons la tradició de Desikachar, amb un enfocament molt terapèutic i individualitzat.",
          "Als quinze anys, el meu interès per la pràctica ja era ferm i vaig començar a practicar amb en Joan cada setmana. Des del principi, em va transmetre un ensenyament que em va marcar profundament i que sempre m’acompanyarà: “tot és a la respiració”.",
        ],
      },
      {
        ...laia2,
        imageAlt: "Laia Espejo Dotti practicant ioga",
        paragraphs: [
          "Sempre he tingut una gran sensibilitat i, en molts moments, això feia que la meva ment s’omplís de pensaments que em costava gestionar.",
          "Durant anys, vaig practicar la mateixa seqüència d’àsanes a la meva habitació, sense expectatives i amb entrega.",
          "En el sentir de la meva respiració vaig trobar la calma que tant necessitava. El ioga es va convertir en el meu refugi, en el meu lloc segur, en el pilar espiritual de la meva vida.",
          "El 2020 vaig fer la meva primera formació de Hatha Vinyasa de 200 h a l’Escuela Mandiram i una formació de 50 h de Filosofia del Ioga amb Naren Herrero. Per primer cop a la vida tenia la sensació d’estar estudiant una cosa que m’interessava profundament. Va ser en aquell moment que em vaig adonar que volia ser professora de ioga.",
          "Aleshores vaig descobrir la pràctica d’Ashtanga Vinyasa i em va captivar l’estil Mysore: l’autopràctica, l’autonomia, el silenci. Al cap d’un temps vaig fer un intensiu amb Petri Räisänen a Purple Valley Yoga Tenerife, on em van interessar sobretot els seus ajustos terapèutics; un dia va dir \"el ioga és autoteràpia\".",
          "El 2022 vaig completar 200 h de formació de Ioga Integral en Filosofia, Psicologia del Ioga i Pràctiques Avançades d’Observació. Va ser amb Tomás Zorzo, un dels professors pioners en la introducció de l’Ashtanga Vinyasa a Espanya. Durant aquesta formació vivencial vaig tornar a connectar amb les meves arrels de Vini Yoga, i em vaig adonar del poder que té la pràctica senzilla i de com gaudia de practicar sense expectatives. També de la importància de ballar i d’explorar camins més somàtics.",
        ],
      },
      {
        ...laia3,
        imageAlt: "Retrat de Laia Espejo Dotti",
        paragraphs: [
          "El maig de 2022 vaig fundar Adarsha Yoga, un estudi de ioga holístic. Aquest projecte va néixer de la meva necessitat de trobar un lloc on impartir totes les meves classes, per poder acompanyar el procés dels meus alumnes de manera més propera, i també de la il·lusió de crear una xarxa multidisciplinària dins del món del ioga i les teràpies holístiques.",
          "Aquell mateix any vaig començar a practicar amb el meu estimat professor Aleix Griñó. Va marcar un abans i un després en la meva pràctica personal: a través del mòdul \"Lo sutil mueve lo denso\", vaig descobrir que el que més m’interessa són els aspectes energètics de la pràctica.",
          "Actualment practico Hatha Vinyasa a l’estil Mysore a Viveka Yoga Shala amb els meus professors Sebastian Arbondo i Aleix Griñó, amb qui he fet la Formació de Professors de Hatha Vinyasa Yoga de Nivell Intermedi.",
          "Paral·lelament, estic cursant la formació de Teràpia Gestalt a l’Escuela Gestalt Barcelona, que acabaré el desembre de 2026, després de tres anys intensos. Així, aprofundint en la psicologia moderna i el potencial del creixement humà, podré acompanyar millor el procés emocional i el desenvolupament personal dels meus alumnes.",
        ],
      },
    ],
    signoff: "Namasté!",
  },
  kristoff: {
    ...es.bioCopy.kristoff,
    pageTitle: "Sobre en Kristoff | Adarsha Yoga",
    description:
      "Kristoff Malejczuk, professor de Hatha Vinyasa a Adarsha Yoga. D’enginyer a Califòrnia a professor de ioga a Barcelona: el seu recorregut i el seu enfocament.",
    heading: "Sobre en Kristoff.",
    sections: [
      {
        ...kristoff1,
        imageAlt: "Kristoff Malejczuk en la postura de la roda",
        paragraphs: [
          "El 2019 vaig començar a practicar ioga a la seu d’Apple a Califòrnia, per invitació d’una amiga. A principis del 2021, el ioga àsana s’havia convertit en la meva única forma d’exercici físic.",
          "El 2022 em vaig unir a HAUM Studios, a San Francisco. La meva pràctica va fer grans salts i aviat vaig voler aprofundir-hi més. Això em va portar a inscriure’m en una formació de professorat de 200 hores en Hatha Vinyasa amb Danni Pomplun i Yvonne Kingsley, cofundadors de HAUM. Aquesta experiència em va obrir el cor: un canvi de paradigma profund després d’una vida funcionant des del cap! Vaig acabar la formació el 2023, i va ser l’espurna que em va portar a deixar la meva feina d’enginyer a principis del 2024.",
        ],
      },
      {
        ...kristoff2,
        imageAlt: "Kristoff Malejczuk en una planxa lateral amb la cama enlairada",
        paragraphs: [
          "La meva següent aventura va ser un any de motxilla per Llatinoamèrica. El 2025 em vaig trobar amb en Gabriel, un gran exemple de Karma Yoga en forma de propietari d’un hostal als Andes colombians. Reconeixent-lo com a mestre, vaig passar un mes de servei al seu hostal, Yambolombia. Després vaig anar cap a la selva amazònica, on vaig conèixer una altra gran mestra, la Mare Selva.",
          "La tardor del 2025 em vaig traslladar a Barcelona i vaig començar a practicar Hatha Yoga a l’estil Mysore amb l’Aleix Griñó. Des del 2026 faig classes regularment a Adarsha Yoga. La tardor del 2026 vaig completar un retir de meditació Vipassana de 10 dies. Actualment estic cursant la meva segona formació de professorat de 200 hores, a Viveka Yoga Shala, amb els seus cofundadors, Aleix Griñó i Sebas Arbondo.",
        ],
      },
    ],
    // website, instagram and the English section are the Spanish page's.
  },
};
