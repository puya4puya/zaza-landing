// Conținutul celor patru pagini de spații: /spatii/pe-rau/, /spatii/in-gradina/, /spatii/pe-rooftop/, /spatii/la-interior/.
// Numele, adresa și fotografia de card stau în site.ts. Prețurile preparatelor vin din meniu.ts.
import type { ImageMetadata } from 'astro';
import { categorii, type Pozitie } from './meniu';

import heroRau from '../assets/img/hero-rau.jpg';
import heroRauTelefon from '../assets/img/hero-rau-telefon.jpg';
import heroGradina from '../assets/img/hero-gradina.jpg';
import heroRooftop from '../assets/img/hero-rooftop.jpg';
import interiorErou from '../assets/img/spatii/interior-erou.jpg';
import interiorBar from '../assets/img/spatii/interior-bar.jpg';
import rooftopMasa from '../assets/img/spatii/rooftop-masa-butoi.jpg';
import branzeturi from '../assets/img/spatii/branzeturi-si-vin.jpg';
import rauZiua from '../assets/img/spatii/rau-ziua.jpg';
import rauMal from '../assets/img/spatii/rau-de-pe-mal.jpg';
import gradinaZiua from '../assets/img/spatii/gradina-ziua.jpg';
import rooftopCina from '../assets/img/spatii/rooftop-cina.jpg';

import ton from '../assets/img/preparat-ton-rosu.jpg';
import cerb from '../assets/img/preparat-cotlet-de-cerb.jpg';
import obrajori from '../assets/img/preparat-obrajori-de-vita.jpg';
import burger from '../assets/img/preparat-burger-zaza.jpg';
import tagliatelle from '../assets/img/meniu/tagliatelle-creveti.jpg';
import tartar from '../assets/img/meniu/tartar-de-ton.jpg';
import pizzaBurrata from '../assets/img/meniu/pizza-burrata.jpg';
import pizzaMargherita from '../assets/img/meniu/pizza-margherita.jpg';
import salataVita from '../assets/img/meniu/salata-muschi-vita.jpg';
import aripioare from '../assets/img/meniu/aripioare.jpg';
import lavaCake from '../assets/img/meniu/lava-cake.jpg';
import micDejun from '../assets/img/meniu/mic-dejun-englezesc.jpg';

export interface Foto {
  src: ImageMetadata;
  alt: string;
  /** Ce parte din fotografie rămâne vizibilă când este tăiată (object-position). */
  pozitie: string;
}

export interface PreparatAles extends Pozitie {
  foto: ImageMetadata;
}

export interface PaginaSpatiu {
  /** Același `id` ca în `spatii` din site.ts. */
  id: string;
  seo: { titlu: string; descriere: string };
  /** `pozitie` se aplică pe telefon; `telefon` este o fotografie separată, dacă există. */
  erou: Foto & { telefon?: ImageMetadata };
  subtitlu: string;
  despre: { titlu: string; text: string; lista: string[]; foto: Foto };
  /** Secțiunea pe fond închis. `cifra` este numărul mare, `inainte` este textul de deasupra lui. */
  semnatura: { inainte?: string; cifra?: string; titlu?: string; text: string; foto: Foto };
  /** Recenzii de 5 stele, citate exact. */
  recenzii: { text: string; sursa: string }[];
  preparate: PreparatAles[];
}

/** Caută preparatul în meniu.ts. Dacă numele nu mai există acolo, construirea site-ului se oprește cu o eroare clară. */
function dinMeniu(nume: string, foto: ImageMetadata, numeAfisat = nume): PreparatAles {
  const gasit = categorii.flatMap((c) => c.pozitii).find((p) => p.nume === nume);
  if (!gasit) throw new Error(`Preparatul „${nume}” nu există în src/data/meniu.ts`);
  return { ...gasit, nume: numeAfisat, foto };
}

export const texte = {
  rezervare: 'Vă așteptăm la masă',
  oferta: 'Solicitați o ofertă pentru eveniment',
  preparate: 'Din meniul chef-ului',
  celelalte: 'Celelalte spații',
};

export const paginiSpatii: PaginaSpatiu[] = [
  {
    id: 'pe-rau',
    seo: {
      titlu: 'Terasă pe râu în Timișoara, pe Bega — ZAZA Resto & Pub',
      descriere:
        'Mese pe barca ZAZA, ancorată pe Bega, în Timișoara. Prânzuri pe malul apei, cine în doi și mese cu prietenii. Rezervați la 0763 723 962.',
    },
    erou: {
      src: heroRau,
      telefon: heroRauTelefon,
      alt: 'Terasa plutitoare ZAZA pe Bega, seara, cu pânze crem și ghirlande de becuri',
      pozitie: '71% 50%',
    },
    subtitlu: 'La masă pe terasa plutitoare de pe Bega',
    despre: {
      titlu: 'O masă chiar pe apă',
      text: 'Barca ZAZA stă ancorată la mal, sub pânze crem și ghirlande de becuri. Treceți puntea și alegeți o masă lângă balustradă, cu vedere spre Bega și sălciile de pe celălalt mal.',
      lista: ['Prânzuri pe malul apei', 'Cine în doi', 'Mese cu prietenii'],
      foto: {
        src: rauZiua,
        alt: 'Puntea din lemn a bărcii ZAZA, ziua, cu mese și scaune colorate, sub o pânză cu logo-ul ZAZA',
        pozitie: '50% 60%',
      },
    },
    semnatura: {
      titlu: 'Ziua, barca arată altfel',
      text: 'La prânz, pânzele țin umbră peste mese. De la masă vedeți bărcile care trec pe Bega.',
      foto: {
        src: rauMal,
        alt: 'Barca ZAZA la mal, într-o zi senină, cu oaspeți la mese și o tablă ZAZA pe iarbă',
        pozitie: '30% 60%',
      },
    },
    recenzii: [
      {
        text: '“The view is perfect if you choose a seat on the boat on the water.”',
        sursa: 'Recenzie Google · acum 2 luni',
      },
      {
        text: '“Definitely try to make a reservation for a table on the boat on the Bega river.”',
        sursa: 'Recenzie Google · acum 5 ani',
      },
    ],
    preparate: [
      dinMeniu('Ton roșu în crustă de panko', ton),
      dinMeniu('Tagliatelle cu creveți', tagliatelle),
      dinMeniu('Tartar de ton', tartar),
    ],
  },
  {
    id: 'in-gradina',
    seo: {
      titlu: 'Restaurant cu grădină în Timișoara — ZAZA Resto & Pub',
      descriere:
        'Grădina ZAZA, lângă Bega, în Timișoara: prânzuri tihnite, mese în grup, aniversări și botezuri. Rezervați la 0763 723 962.',
    },
    erou: {
      src: heroGradina,
      alt: 'Grădina ZAZA văzută de sus, seara, cu umbrele albe, pergole de lemn și oaspeți la mese',
      pozitie: '88% 50%',
    },
    subtitlu: 'Prânzuri tihnite și mese în grup',
    despre: {
      titlu: 'Loc pentru toată masa',
      text: 'O curte pavată, cu un copac bătrân, pergole de lemn și jardiniere între mese. Seara se aprind luminile de pe gard, iar mesele lungi se umplu.',
      lista: ['Prânzuri tihnite', 'Mese în grup', 'Aniversări și botezuri'],
      foto: {
        src: gradinaZiua,
        alt: 'Grădina ZAZA ziua, cu mese în jurul unui copac bătrân și jardiniere cu flori',
        pozitie: '30% 40%',
      },
    },
    semnatura: {
      inainte: 'Brunch',
      cifra: '10–12',
      text: 'Meniul de brunch se servește între 10:00 și 12:00: English Breakfast, găigană pufoasă și altele.',
      foto: {
        src: micDejun,
        alt: 'Mic dejun englezesc servit în tigaie de fontă',
        pozitie: '60% 60%',
      },
    },
    recenzii: [
      {
        text: '“…plenty of space in the backyard for the kids to run…”',
        sursa: 'Recenzie Google · acum 3 ani',
      },
      {
        text: '“Nice and cosy place for a night out or for a party, big terrace.”',
        sursa: 'Recenzie Google · acum 8 ani',
      },
    ],
    preparate: [
      dinMeniu('Burger ZAZA', burger),
      dinMeniu('Burrata, mortadella e pistacchio', pizzaBurrata),
      dinMeniu('Salată cu mușchi de vită', salataVita),
    ],
  },
  {
    id: 'pe-rooftop',
    seo: {
      titlu: 'Rooftop în Timișoara, 140 de locuri — ZAZA Resto & Pub',
      descriere:
        'Rooftop-ul ZAZA, lângă Bega, în Timișoara: 140 de locuri pentru serile de vară, ieșiri cu prietenii și petreceri. Rezervați la 0763 723 962.',
    },
    erou: {
      src: heroRooftop,
      alt: 'Rooftop-ul ZAZA noaptea, cu oaspeți la mese-butoi, sub ghirlande de becuri',
      pozitie: '78% 50%',
    },
    subtitlu: 'Seri de vară sub ghirlande de becuri',
    despre: {
      titlu: 'Seara urcă pe acoperiș',
      text: 'Podea de lemn, mese-butoi cu scaune înalte și canapele pe margine. Barul este sus, la câțiva pași de masă.',
      lista: ['Ieșiri cu prietenii', 'Petreceri de vară', 'Seri cu echipa'],
      foto: {
        src: rooftopCina,
        alt: 'Oaspeți la cină pe o terasă ZAZA, seara, sub pânze și becuri, cu artificii pe cer',
        pozitie: '55% 60%',
      },
    },
    semnatura: {
      cifra: '140',
      titlu: 'de locuri',
      text: 'Pentru o masă cu prietenii sau pentru un eveniment. Spuneți‑ne câți invitați aveți și vă pregătim o ofertă.',
      foto: {
        src: rooftopMasa,
        alt: 'Două prietene râd la o masă-butoi, pe rooftop-ul ZAZA',
        pozitie: '50% 30%',
      },
    },
    recenzii: [
      {
        text: '“A really nice, cozy and relaxing place with a terrace on a boat, a rooftop, really nice for spending the summer evenings near the Bega River.”',
        sursa: 'Recenzie Google · acum 7 ani',
      },
      {
        text: '“We stopped by for a late lunch and grabbed a table on the rooftop.”',
        sursa: 'Recenzie Trip.com · acum 2 luni',
      },
    ],
    preparate: [
      dinMeniu('Aripioare de pui picante', aripioare),
      dinMeniu('Burger ZAZA', burger),
      dinMeniu('Margherita', pizzaMargherita, 'Pizza Margherita'),
    ],
  },
  {
    id: 'la-interior',
    seo: {
      titlu: 'Restaurant la interior, lângă Bega, Timișoara — ZAZA Resto & Pub',
      descriere:
        'Sala ZAZA din Timișoara: o atmosferă intimă, 70 de etichete de vin, cine în doi, prânzuri de lucru și conferințe. Rezervați la 0763 723 962.',
    },
    erou: {
      src: interiorErou,
      alt: 'Sala ZAZA, cu bar din lemn, lămpi rotunde și ferestre spre lumină',
      pozitie: '62% 50%',
    },
    subtitlu: 'O atmosferă intimă, în orice anotimp',
    despre: {
      titlu: 'Barul, lămpile și portretul de pe perete',
      text: 'Un bar lung din lemn, lămpi mari și rotunde, plăci cu model pe jos. În capătul sălii vă privește un portret pictat, lângă un mesaj despre muzica bună.',
      lista: ['Cine în doi', 'Prânzuri de lucru', 'Conferințe și training-uri'],
      foto: {
        src: interiorBar,
        alt: 'Barul din lemn din sala ZAZA, cu scaune din metal și lemn și plăci cu model pe jos',
        pozitie: '60% 60%',
      },
    },
    semnatura: {
      cifra: '70',
      titlu: 'de etichete de vin',
      text: 'O selecție care însoțește meniul chef-ului Nicolae Ciprian Guștere, de la platoul de brânzeturi până la cotletul de cerb.',
      foto: {
        src: branzeturi,
        alt: 'Platou de brânzeturi cu nuci, pâine și un pahar de vin roșu',
        pozitie: '50% 60%',
      },
    },
    recenzii: [
      {
        text: '“Although the place is pretty big, it has an intimate vibe, especially with the candle being lit for you…”',
        sursa: 'Recenzie Google · acum un an',
      },
      {
        text: '“Good music, good drinks (especially the homemade lemonade) and cool atmosphere.”',
        sursa: 'Recenzie Google · acum 4 ani',
      },
    ],
    preparate: [
      dinMeniu('Cotlet de cerb', cerb),
      dinMeniu('Obrăjori de vită', obrajori),
      dinMeniu('Lava cake de fistic', lavaCake),
    ],
  },
];
