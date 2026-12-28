// Conținutul paginii Evenimente.
import type { ImageMetadata } from 'astro';

import rooftop from '../assets/img/hero-rooftop.jpg';
import interior from '../assets/img/spatiu-interior.jpg';
import gradina from '../assets/img/spatiu-gradina.jpg';

export const antetEvenimente = {
  titlu: 'Evenimente memorabile',
  subtitlu: 'Corporate sau private, pe malul Begăi, în Timișoara',
  buton: 'Solicitați o ofertă',
  foto: rooftop,
  alt: 'Rooftop-ul ZAZA noaptea, cu oaspeți la mese-butoi, sub ghirlande de becuri',
};

export interface SectiuneEvenimente {
  id: string;
  titlu: string;
  text: string;
  lista: string[];
  foto: ImageMetadata;
  alt: string;
  pozitie: string;
  buton: string;
  /** Tipul ales automat în formular când se apasă butonul. Este un `valoare` din `tipuri`. */
  tip: string;
}

export const sectiuni: SectiuneEvenimente[] = [
  {
    id: 'corporate',
    titlu: 'Evenimente corporate',
    text: 'Pentru întâlniri de lucru și seri cu echipa, cu meniul pregătit de chef.',
    lista: ['Conferințe și gale', 'Prezentări de produse', 'Training-uri și workshop-uri', 'Petreceri de vară'],
    foto: interior,
    alt: 'Sala ZAZA, cu bar din lemn, lămpi rotunde și un portret pictat pe perete',
    pozitie: '50% 50%',
    buton: 'Ofertă pentru firmă',
    tip: 'corporate',
  },
  {
    id: 'private',
    titlu: 'Evenimente private',
    text: 'Pentru zilele pe care le sărbătoriți cu cei dragi.',
    lista: ['Nunți', 'Botezuri', 'Aniversări'],
    foto: gradina,
    alt: 'Grădina ZAZA seara, cu oaspeți la mese lungi și în picioare',
    pozitie: '50% 60%',
    buton: 'Ofertă pentru eveniment privat',
    tip: 'nunta',
  },
];

export const titluSpatii = 'Alegeți spațiul';

// Butonul și notele formularului sunt cele de pe prima pagină (`oferta` din site.ts).
export const formular = {
  titlu: 'Solicitați o ofertă',
  text: 'Spuneți-ne ce pregătiți și câți invitați aveți. Masa poate fi bufet suedez sau servită.',
  telefon: 'Preferați la telefon?',
  tipuri: [
    { valoare: 'corporate', text: 'Eveniment corporate' },
    { valoare: 'conferinta', text: 'Conferință' },
    { valoare: 'nunta', text: 'Nuntă' },
    { valoare: 'botez', text: 'Botez' },
    { valoare: 'aniversare', text: 'Aniversare' },
    { valoare: 'alt', text: 'Alt eveniment' },
  ],
};
