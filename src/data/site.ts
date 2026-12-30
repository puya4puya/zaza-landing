// Tot conținutul paginii stă aici, într-un singur loc.
// Componentele doar îl afișează. Așa schimbăm un preț sau un text fără să umblăm la HTML.
import type { ImageMetadata } from 'astro';

import heroRau from '../assets/img/hero-rau.jpg';
import heroRauTelefon from '../assets/img/hero-rau-telefon.jpg';
import heroRooftop from '../assets/img/hero-rooftop.jpg';
import heroGradina from '../assets/img/hero-gradina.jpg';
import chefFoto from '../assets/img/chef.jpg';
import cerb from '../assets/img/preparat-cotlet-de-cerb.jpg';
import ton from '../assets/img/preparat-ton-rosu.jpg';
import obrajori from '../assets/img/preparat-obrajori-de-vita.jpg';
import ribEye from '../assets/img/preparat-rib-eye.jpg';
import burger from '../assets/img/preparat-burger-zaza.jpg';
import spatiuRau from '../assets/img/spatiu-rau.jpg';
import spatiuGradina from '../assets/img/spatii/card-gradina.jpg';
import spatiuRooftop from '../assets/img/spatii/card-rooftop.jpg';
import spatiuInterior from '../assets/img/spatii/card-interior.jpg';
import fundalInterior from '../assets/img/fundal-interior.jpg';

// Pagina este un concept de prezentare. Cât timp e `true`, cerem motoarelor de căutare să nu o indexeze.
export const ESTE_CONCEPT = true;

export const seo = {
  title: 'ZAZA Resto & Pub Timișoara — gastronomie de autor pe Bega, rooftop și evenimente',
  description:
    'Restaurant și pub pe malul Begăi, în Timișoara: terasă pe barcă, grădină, rooftop cu 140 de locuri. Preparate de autor, catering și evenimente.',
};

export const nav = [
  { href: '#meniu', text: 'Gastronomie', peTelefon: true },
  { href: '#spatii', text: 'Spații', peTelefon: false },
  { href: '#evenimente', text: 'Evenimente', peTelefon: false },
  { href: '#vizita', text: 'Program și adresă', peTelefon: false },
];

export const hero = {
  titlu: ['Arta. Gustul.', 'Apusul.'],
  subtitlu: 'Gastronomie de autor, pe malul Begăi',
  buton: { text: 'Rezervați o masă' },
};

export interface Slide {
  foto: ImageMetadata;
  fotoTelefon?: ImageMetadata;
  alt: string;
  eticheta: string;
  butonAria: string;
  clasa: string;
}

export const slides: Slide[] = [
  {
    foto: heroRau,
    fotoTelefon: heroRauTelefon,
    alt: 'Terasa plutitoare ZAZA pe Bega, seara, cu pânze crem și ghirlande de becuri; câțiva oaspeți stau la mese',
    eticheta: 'Pe râu',
    butonAria: 'Arată terasa de pe râu',
    clasa: 'im0',
  },
  {
    foto: heroRooftop,
    alt: 'Rooftop-ul ZAZA noaptea, cu oaspeți la mese-butoi, sub ghirlande de becuri',
    eticheta: 'Pe rooftop',
    butonAria: 'Arată rooftop-ul',
    clasa: 'im1',
  },
  {
    foto: heroGradina,
    alt: 'Grădina ZAZA văzută de sus, seara, cu umbrele albe și oaspeți la mese',
    eticheta: 'În grădină',
    butonAria: 'Arată grădina',
    clasa: 'im2',
  },
];

export const chef = {
  foto: chefFoto,
  alt: 'Chef Nicolae Ciprian Guștere, în tunică bleumarin, cu brațele încrucișate',
  // \u00a0 = spațiu care nu se rupe: numele rămâne pe același rând.
  titlu: 'Semnătura chef-ului Nicolae\u00a0Ciprian\u00a0Guștere',
  text: 'Ingrediente alese cu grijă, rețete păstrate cu răbdare. Alături, o selecție de 70 de etichete de vin.',
};

export interface Preparat {
  foto: ImageMetadata;
  nume: string;
  descriere: string;
  pretLei: number;
  alt: string;
  pozitie: string;
}

export const preparate: Preparat[] = [
  {
    foto: cerb,
    nume: 'Cotlet de cerb',
    descriere: 'Hribi sote, millefeuille de cartofi, sos de prune afumate',
    pretLei: 85,
    alt: 'Cotlet de cerb cu sos de prune, într-o tigaie de fontă',
    pozitie: '50% 50%',
  },
  {
    foto: ton,
    nume: 'Ton roșu în crustă de panko',
    descriere: 'Orez negru, broccoli, sos de leuștean',
    pretLei: 85,
    alt: 'Ton roșu în crustă de panko pe orez negru, pe o farfurie gri',
    pozitie: '62% 50%',
  },
  {
    foto: obrajori,
    nume: 'Obrăjori de vită',
    descriere: 'Sos de cimbru cu usturoi și smântână, piure de cartofi',
    pretLei: 76,
    alt: 'Obrăjori de vită cu sos, pe piure de cartofi',
    pozitie: '52% 50%',
  },
  {
    foto: ribEye,
    nume: 'Rib Eye Premium Black Angus',
    descriere: 'Ciuperci king oyster, piure de cartofi cu praz, chimichurri',
    pretLei: 175,
    alt: 'Rib eye la grătar cu piure și sos chimichurri',
    pozitie: '55% 50%',
  },
  {
    foto: burger,
    nume: 'Burger ZAZA',
    descriere: 'Vită black angus, mere granny smith, bacon, cheddar, sos Zaza BBQ, cartofi dippers',
    pretLei: 56,
    alt: 'Burger ZAZA cu cartofi dippers și sos, pe un platou de lemn',
    pozitie: '50% 50%',
  },
];

// Adresa de bază a site-ului („/zaza-landing/” pe GitHub Pages), pusă în fața linkurilor către alte pagini.
const base = import.meta.env.BASE_URL;

export const meniuComplet = { text: 'Vedeți meniul complet', href: `${base}meniu/` };

export interface Spatiu {
  /** Numele din adresă: /spatii/pe-rau/. Textele paginii stau în spatii.ts, sub același nume. */
  id: string;
  href: string;
  foto: ImageMetadata;
  nume: string;
  text: string;
  alt: string;
}

export const spatii: Spatiu[] = [
  {
    id: 'pe-rau',
    href: `${base}spatii/pe-rau/`,
    foto: spatiuRau,
    nume: 'Pe râu',
    text: 'Terasa plutitoare, în lumina caldă a serii.',
    alt: 'Mese pe terasa plutitoare, sub pânze și becuri, cu câțiva oaspeți',
  },
  {
    id: 'in-gradina',
    href: `${base}spatii/in-gradina/`,
    foto: spatiuGradina,
    nume: 'În grădină',
    text: 'Prânzuri tihnite și mese în grup.',
    alt: 'Grădina ZAZA seara, cu oaspeți la mese lungi și în picioare',
  },
  {
    id: 'pe-rooftop',
    href: `${base}spatii/pe-rooftop/`,
    foto: spatiuRooftop,
    nume: 'Pe rooftop',
    text: '140 de locuri, pentru serile de vară.',
    alt: 'Rooftop-ul ZAZA noaptea, cu oaspeți la o masă-butoi, sub ghirlande de becuri',
  },
  {
    id: 'la-interior',
    href: `${base}spatii/la-interior/`,
    foto: spatiuInterior,
    nume: 'La interior',
    text: 'O atmosferă intimă, în orice anotimp.',
    alt: 'Sala ZAZA, cu bar din lemn, lămpi rotunde și un portret pictat pe perete',
  },
];

// Recenzii Google de 5 stele, citate exact, în limba în care au fost scrise.
// `cand` este vechimea recenziei la data exportului (decembrie 2026).
export const recenzii = {
  titlu: 'Recenziile clienților',
  subtitlu: 'O selecție de recenzii Google de 5 stele, în limba originală',
  sursa: 'Recenzie Google',
  lista: [
    { limba: 'en', text: '“Amazing burger, the best I\'ve ever tried”', cand: 'acum 2 luni' },
    {
      limba: 'en',
      text: '“The food is delicious. The view is perfect if you choose a seat on the boat on the water.”',
      cand: 'acum 2 luni',
    },
    { limba: 'en', text: '“The food, service and location are excellent!”', cand: 'acum 4 luni' },
    { limba: 'en', text: '“Absolutely every single dish that we tried tasted fantastic.”', cand: 'acum un an' },
    {
      limba: 'en',
      text: '“Alongside Bega river, this restaurant offers a tranquil escape from the city bustle.”',
      cand: 'acum 2 ani',
    },
  ],
};

export const evenimente = {
  titlu: 'Evenimente memorabile, la ZAZA sau la dumneavoastră',
  servicii: [
    {
      nume: 'Evenimente la ZAZA',
      text: 'Corporate, conferințe, aniversări, botezuri și nunți. Bufet suedez sau servire la masă.',
    },
    {
      nume: 'Catering',
      text: 'Preparate premium, livrate la locația aleasă, inclusiv prânzul zilnic pentru companii.',
    },
    {
      nume: 'Home Service',
      text: 'Un bucătar și un ospătar ZAZA, la dumneavoastră acasă, pentru un eveniment privat.',
    },
  ],
  pagina: { text: 'Vedeți pagina de evenimente', href: `${base}evenimente/` },
};

// Formularul de ofertă. Încă nu trimite nimic: este o machetă, până alegem cum ajung cererile la local.
export const oferta = {
  titlu: 'Solicitați o ofertă',
  // Fiecare spațiu are o fotografie care apare discret în fundalul secțiunii.
  spatii: [
    { nume: 'La interior', foto: fundalInterior, pozitie: '50% 62%', ales: false },
    { nume: 'Pe râu', foto: heroRau, pozitie: '60% 50%', ales: true },
    { nume: 'În grădină', foto: heroGradina, pozitie: '50% 70%', ales: false },
    { nume: 'Pe rooftop', foto: heroRooftop, pozitie: '50% 40%', ales: false },
  ],
  tipuri: ['Eveniment corporate', 'Conferință', 'Aniversare', 'Botez', 'Nuntă', 'Catering', 'Home Service'],
  buton: 'Trimiteți cererea',
  nota: 'Formular de machetă, încă neconectat.',
  notaTrimis: 'Aceasta este o machetă: cererea nu a fost trimisă.',
};

export const contact = {
  program: ['Luni – vineri, 10:00 – 24:00', 'Sâmbătă – duminică, 11:00 – 24:00'],
  adresa: ['Bd. Vasile Pârvan nr. 9', 'Timișoara'],
  // De confirmat cu localul: acesta este telefonul principal?
  telefon: { text: '0763 723 962', href: 'tel:+40763723962' },
  email: { text: 'office@zazarestopub.ro', href: 'mailto:office@zazarestopub.ro' },
  siteOficial: { text: 'zazarestopub.ro', href: 'https://zazarestopub.ro/' },
};
