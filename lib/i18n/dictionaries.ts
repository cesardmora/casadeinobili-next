import type { Locale } from '@/types';

export type TranslationKey = keyof typeof dictionaries.en;

export const dictionaries = {
  es: {
    // Navigation
    nav_logo_main: 'Case dei',
    nav_logo_sup: 'ESTATES',
    nav_collection: 'La Colección',
    nav_about: 'Nosotros',
    nav_weddings: 'Bodas',
    nav_island: 'Korčula',
    nav_contact: 'Contacto',

    // Hero
    hero_location: 'Korčula, Croacia',
    hero_title_1: 'Case dei',
    hero_title_2: 'Nobili',
    hero_subtitle: `Cuatro residencias históricas en la isla de Korčula.
Cada una, un capítulo habitable de la historia dálmata.`,
    hero_cta1: 'Explorar la Colección',
    hero_cta2: 'Bodas y Eventos',
    hero_scroll: 'Descubrir',

    // About
    about_eyebrow: 'Nuestra Filosofía',
    about_title_1: 'CASE DEI ',
    about_title_2: 'NOBILI',
    about_text1:
      'Dentro de las murallas medievales de Korčula, Case dei Nobili es una colección curada de residencias góticas y renacentistas que pertenecieron a las familias nobles de la isla. Cuidadosamente restauradas con respeto por su patrimonio arquitectónico, cada casa preserva el espíritu de siglos pasados — arcos de piedra, techos abovedados y proporciones nobles — mientras ofrece la comodidad y el refinamiento de la vida contemporánea.',
    about_text2:
      'A pocos pasos de la Catedral y del ritmo tranquilo del casco antiguo de Korčula, estas residencias invitan a los huéspedes a experimentar el Adriático no como visitantes, sino como residentes temporales de su historia. Case dei Nobili no es una colección de hoteles, sino un conjunto curado de hogares históricos para quienes valoran la autenticidad, el patrimonio y un raro sentido del lugar.',
    about_airbnb: 'Ya disponible en Airbnb — El Dúplex del Siglo XIV',
    stat1_label: 'Siglo · Propiedad más antigua',
    stat2_label: 'Residencias Nobles',
    stat3_label: 'm² · Palacio Gótico',
    stat4_label: 'Hasta el mar · Casa KPK',
    about_btn: 'Sobre Nosotros',

    // Collection
    collection_eyebrow: 'Las Propiedades',
    collection_title: 'Cuatro residencias\nextraordinarias',

    // Weddings
    wed_eyebrow: 'Bodas y Celebraciones',
    wed_title: 'Un escenario para\nvotos inolvidables',
    wed_text: 'Las murallas medievales de Korčula, el brillo del Adriático, un palacio gótico iluminado por velas — algunas ceremonias merecen un escenario que ningún salón de hotel puede ofrecer. Case dei Nobili está disponible exclusivamente para bodas íntimas, aniversarios y celebraciones privadas.',
    wf1_title: 'Alquiler Exclusivo de Propiedad',
    wf1_desc: 'Toda la propiedad — y su historia — es solo vuestra.',
    wf2_title: 'Proveedores Locales Curados',
    wf2_desc: 'Acceso exclusivo a nuestra red de caterings, floristas, músicos y oficiantes dálmatas.',
    wf3_title: 'Celebraciones de Varios Días',
    wf3_desc: 'Desde cenas íntimas de ensayo hasta recepciones y brunches de despedida en múltiples propiedades.',
    wed_btn: 'Consulta de Boda',

    // Island
    isl_eyebrow: 'El Escenario',
    isl_title: 'Korčula — la isla que\nel tiempo refinó',
    isl1_title: 'Historia y Cultura',
    isl1_text:
      'Korčula es a menudo descrita como una de las ciudades históricas más bellas del Adriático. Elevándose sobre el mar en una pequeña península, el casco antiguo es un asentamiento medieval compacto construido casi enteramente con piedra local. Sus torres, murallas y calles estrechas reflejan siglos de influencia veneciana y comercio marítimo.',
    isl2_title: 'Gastronomía y Vino',
    isl2_text:
      'Vino blanco Pošip, Grk, mariscos frescos. Korčula es uno de los mejores destinos gastronómicos de Croacia.',
    isl3_title: 'Navegación y el Mar',
    isl3_text:
      'Aguas cristalinas, calas escondidas y conexiones directas con Hvar, Dubrovnik y el archipiélago dálmata.',

    // Contact
    contact_eyebrow: 'Contacto',
    contact_title: 'Reservas y Consultas',
    contact_text:
      'Para reservas, consultas de disponibilidad o información sobre bodas y eventos privados, contáctenos directamente.',
    contact_email_label: 'Concierge:',
    contact_note: 'Korčula, Croacia',
  },
  en: {
    // Navigation
    nav_logo_main: 'Case dei',
    nav_logo_sup: 'ESTATES',
    nav_collection: 'The Collection',
    nav_about: 'About',
    nav_weddings: 'Weddings',
    nav_island: 'Korčula',
    nav_contact: 'Contact',

    // Hero
    hero_location: 'Korčula, Croatia',
    hero_title_1: 'Case dei',
    hero_title_2: 'Nobili',
    hero_subtitle: `Four historic residences on the island of Korčula.
Each one, a livable chapter of Dalmatian history.`,
    hero_cta1: 'Explore the Collection',
    hero_cta2: 'Weddings & Events',
    hero_scroll: 'Discover',

    // About
    about_eyebrow: 'Our Philosophy',
    about_title_1: 'CASE DEI ',
    about_title_2: 'NOBILI',
    about_text1:
      'Within the medieval walls of Korčula, Case dei Nobili is a curated collection of Gothic and Renaissance residences once belonging to the island\'s noble families. Carefully restored with respect for their architectural heritage, each house preserves the spirit of centuries past—stone arches, vaulted ceilings, and noble proportions—while offering the comfort and refinement of contemporary living.',
    about_text2:
      'Just steps from the Cathedral and the quiet rhythm of Korčula\'s old town, these residences invite guests to experience the Adriatic not as visitors, but as temporary residents of its history. Case dei Nobili is not a hotel collection, but a curated ensemble of historic homes for those who value authenticity, heritage, and a rare sense of place.',
    about_airbnb: 'Now available on Airbnb — The XIV Century Duplex',
    stat1_label: 'Century · Oldest property',
    stat2_label: 'Noble Residences',
    stat3_label: 'm² · Gothic Palace',
    stat4_label: 'To the sea · KPK House',
    about_btn: 'About Us',

    // Collection
    collection_eyebrow: 'The Properties',
    collection_title: 'Four extraordinary\nresidences',

    // Weddings
    wed_eyebrow: 'Weddings & Celebrations',
    wed_title: 'A setting for\nunforgettable vows',
    wed_text: 'The medieval walls of Korčula, the shimmer of the Adriatic, a candlelit Gothic palace — some ceremonies deserve a setting no hotel ballroom can offer. Case dei Nobili is available exclusively for intimate weddings, anniversaries and private celebrations.',
    wf1_title: 'Exclusive Property Hire',
    wf1_desc: 'The entire property — and its history — is yours alone.',
    wf2_title: 'Curated Local Vendors',
    wf2_desc: 'Exclusive access to our network of caterers, florists, musicians and Dalmatian officiants.',
    wf3_title: 'Multi-Day Celebrations',
    wf3_desc: 'From intimate rehearsal dinners to the reception and farewell brunch across multiple properties.',
    wed_btn: 'Wedding Enquiry',

    // Island
    isl_eyebrow: 'The Setting',
    isl_title: 'Korčula — the island\nrefined by time',
    isl1_title: 'History & Culture',
    isl1_text:
      'Korčula is often described as one of the most beautiful historic towns on the Adriatic. Rising from the sea on a small peninsula, the old town is a compact medieval settlement built almost entirely from local limestone. Its towers, walls and narrow streets reflect centuries of Venetian influence and maritime trade.',
    isl2_title: 'Gastronomy & Wine',
    isl2_text:
      'Pošip white wine, Grk, fresh seafood. Korčula is one of Croatia\'s finest gastronomic destinations.',
    isl3_title: 'Sailing & The Sea',
    isl3_text:
      'Crystal-clear waters, hidden coves, and direct connections to Hvar, Dubrovnik and the Dalmatian archipelago.',

    // Contact
    contact_eyebrow: 'Contact',
    contact_title: 'Bookings & Enquiries',
    contact_text:
      'For bookings, availability enquiries, or information about weddings and private events, contact us directly.',
    contact_email_label: 'Concierge:',
    contact_note: 'Korčula, Croatia',
  },
  hr: {
    // Navigation
    nav_logo_main: 'Case dei',
    nav_logo_sup: 'ESTATES',
    nav_collection: 'Kolekcija',
    nav_about: 'O nama',
    nav_weddings: 'Vjenčanja',
    nav_island: 'Korčula',
    nav_contact: 'Kontakt',

    // Hero
    hero_location: 'Korčula, Hrvatska',
    hero_title_1: 'Case dei',
    hero_title_2: 'Nobili',
    hero_subtitle: `Četiri povijesne rezidencije na otoku Korčuli.
Svaka, poglavlje dalmatinske povijesti koje možete živjeti.`,
    hero_cta1: 'Istražite Kolekciju',
    hero_cta2: 'Vjenčanja i Događaji',
    hero_scroll: 'Otkrijte',

    // About
    about_eyebrow: 'Naša Filozofija',
    about_title_1: 'CASE DEI ',
    about_title_2: 'NOBILI',
    about_text1:
      'Unutar srednjovjekovnih zidina Korčule, Case dei Nobili je kustoska zbirka gotičkih i renesansnih rezidencija koje su nekoć pripadale plemićkim obiteljima otoka. Pažljivo obnovljene s poštovanjem prema njihovoj arhitektonskoj baštini, svaka kuća čuva duh proteklih stoljeća — kamene lukove, svodaste stropove i plemićke proporcije — uz udobnost i rafinman suvremenog života.',
    about_text2:
      'Samo nekoliko koraka od Katedrale i tihog ritma korčulanskog starog grada, ove rezidencije pozivaju goste da dožive Jadran ne kao posjetitelji, već kao privremeni stanovnici njegove povijesti. Case dei Nobili nije hotelska kolekcija, već kustoski ansambl povijesnih domova za one koji cijene autentičnost, baštinu i rijedak osjećaj za mjesto.',
    about_airbnb: 'Sada dostupno na Airbnb — Duplex iz XIV. stoljeća',
    stat1_label: 'Stoljeće · Najstarija nekretnina',
    stat2_label: 'Plemićke Rezidencije',
    stat3_label: 'm² · Gotička Palača',
    stat4_label: 'Do mora · KPK Kuća',
    about_btn: 'O nama',

    // Collection
    collection_eyebrow: 'Nekretnine',
    collection_title: 'Četiri iznimne\nrezidencije',

    // Weddings
    wed_eyebrow: 'Vjenčanja i Proslave',
    wed_title: 'Mjesto za\nnezaboravne zavjete',
    wed_text: 'Srednjovjekovni zidovi Korčule, blještavilo Jadrana, gotička palača osvijetljena svijećama — neke ceremonije zaslužuju prostor koji nijedan hotelski salon ne može ponuditi. Case dei Nobili dostupan je isključivo za intimna vjenčanja, godišnjice i privatne proslave.',
    wf1_title: 'Ekskluzivni Najam Nekretnine',
    wf1_desc: 'Cijela nekretnina — i njezina povijest — samo su vaši.',
    wf2_title: 'Odabrani Lokalni Dobavljači',
    wf2_desc: 'Ekskluzivni pristup našoj mreži cateringa, florista, glazbenika i dalmatinskih službenika.',
    wf3_title: 'Višednevne Proslave',
    wf3_desc: 'Od intimnih probnih večera do recepcije i oproštajnog bruncha kroz više nekretnina.',
    wed_btn: 'Upit za Vjenčanje',

    // Island
    isl_eyebrow: 'Okruženje',
    isl_title: 'Korčula — otok koji\nje vrijeme usavršilo',
    isl1_title: 'Povijest i Kultura',
    isl1_text:
      'Korčula se često opisuje kao jedan od najljepših povijesnih gradova na Jadranu. Uzdižući se iz mora na malom poluotoku, stari grad je kompaktno srednjovjekovno naselje izgrađeno gotovo u potpunosti od lokalnog kamena. Njegovi tornjevi, zidine i uske ulice odražavaju stoljeća mletačkog utjecaja i pomorske trgovine.',
    isl2_title: 'Gastronomija i Vino',
    isl2_text:
      'Bijelo vino Pošip, Grk, svježi plodovi mora. Korčula je jedna od najboljih gastronomskih destinacija u Hrvatskoj.',
    isl3_title: 'Jedrenje i More',
    isl3_text:
      'Kristalno čiste vode, skrivene uvale i izravne veze s Hvarom, Dubrovnikom i dalmatinskim arhipelagom.',

    // Contact
    contact_eyebrow: 'Kontakt',
    contact_title: 'Rezervacije i Upiti',
    contact_text:
      'Za rezervacije, upite o dostupnosti ili informacije o vjenčanjima i privatnim događajima, kontaktirajte nas izravno.',
    contact_email_label: 'Concierge:',
    contact_note: 'Korčula, Hrvatska',
  },
};
