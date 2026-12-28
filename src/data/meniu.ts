// Tot meniul, într-un singur loc. Aici se schimbă un preț, un preparat sau ordinea categoriilor.
// Prețurile sunt preluate de pe zazarestopub.ro și sunt de confirmat cu localul.
import type { ImageMetadata } from 'astro';

import ribEye from '../assets/img/preparat-rib-eye.jpg';
import ton from '../assets/img/preparat-ton-rosu.jpg';
import burgerZaza from '../assets/img/preparat-burger-zaza.jpg';
import rata from '../assets/img/meniu/piept-de-rata.jpg';
import pizzaBurrata from '../assets/img/meniu/pizza-burrata.jpg';
import pizzaMargherita from '../assets/img/meniu/pizza-margherita.jpg';
import tagliatelle from '../assets/img/meniu/tagliatelle-creveti.jpg';
import tartar from '../assets/img/meniu/tartar-de-ton.jpg';
import supaHribi from '../assets/img/meniu/supa-hribi.jpg';
import salataVita from '../assets/img/meniu/salata-muschi-vita.jpg';
import aripioare from '../assets/img/meniu/aripioare.jpg';
import micDejun from '../assets/img/meniu/mic-dejun-englezesc.jpg';
import lavaCake from '../assets/img/meniu/lava-cake.jpg';

export interface FotoMeniu {
  src: ImageMetadata;
  alt: string;
  pozitie: string;
}

export interface Pozitie {
  nume: string;
  descriere?: string;
  pretLei: number;
}

export interface Categorie {
  /** Apare în adresă: /meniu/#pizza */
  id: string;
  nume: string;
  nota?: string;
  /** Prima fotografie poartă titlul. A doua apare doar pe laptop, la listele lungi. */
  foto: FotoMeniu;
  fotoDoi?: FotoMeniu;
  pozitii: Pozitie[];
}

export const categorii: Categorie[] = [
  {
    id: 'principale',
    nume: 'Feluri principale',
    foto: { src: ribEye, alt: 'Rib eye la grătar cu piure și sos chimichurri', pozitie: '55% 50%' },
    fotoDoi: { src: rata, alt: 'Piept de rață feliat, cu piure și sparanghel', pozitie: '50% 50%' },
    pozitii: [
      {
        nume: 'Rib Eye Premium Black Angus',
        descriere: 'Ciuperci king oyster, piure de cartofi cu praz, chimichurri',
        pretLei: 175,
      },
      { nume: 'Cotlet de vițel', descriere: 'Ciuperci king oyster, cartofi dauphinoise, sos de trufe', pretLei: 154 },
      { nume: 'Cotlet de cerb', descriere: 'Hribi sote, millefeuille de cartofi, sos de prune afumate', pretLei: 85 },
      { nume: 'Piept de rață', descriere: 'Piure de păstârnac, sparanghel, sos de mango', pretLei: 81 },
      { nume: 'Obrăjori de vită', descriere: 'Sos de cimbru cu usturoi și smântână, piure de cartofi', pretLei: 76 },
      {
        nume: 'Stinco de porc',
        descriere: 'Cartofi copți, salată de castraveți murați la soare, hrean ras',
        pretLei: 75,
      },
      { nume: 'Wiener schnitzel', descriere: 'Piure, dulceață de ardei iute', pretLei: 69 },
      {
        nume: 'Porc chop',
        descriere: 'Crumble de pâine, mămăligă cu brânză de burduf, sos de ardei copt cu afumătură',
        pretLei: 64,
      },
      {
        nume: 'Mușchiuleț de porc umplut cu hribi',
        descriere: 'Arancini de cartofi cu parmezan, sparanghel, sos de trufe',
        pretLei: 62,
      },
      { nume: 'Pui coquelet', descriere: 'Sparanghel, cartofi zdrobiți, sos demi-glace', pretLei: 62 },
      { nume: 'Scăricică de porc', descriere: 'Cartofi dippers, sos de usturoi', pretLei: 62 },
      { nume: 'Tocăniță din creste de cocoș', descriere: 'Găluște de făină în unt, cu praz', pretLei: 57 },
      {
        nume: 'Ceafă de porc gătită lent',
        descriere: 'Verdețuri, mămăligă în crustă de panko, ou poșat, sos demi-glace',
        pretLei: 55,
      },
      {
        nume: 'Piept de pui cu roșii uscate',
        descriere: 'Broccoli cu fulgi de migdale crocante, piure de fenicul, sos de brânzeturi',
        pretLei: 55,
      },
    ],
  },
  {
    id: 'peste',
    nume: 'Pește',
    foto: { src: ton, alt: 'Ton roșu în crustă de panko, pe orez negru', pozitie: '62% 50%' },
    pozitii: [
      { nume: 'Ton roșu în crustă de panko', descriere: 'Orez negru, broccoli, sos de leuștean', pretLei: 85 },
      {
        nume: 'File de halibut poșat',
        descriere: 'Crumble de roșii uscate și bacon, sparanghel, cartofi dauphinoise, sos de homar',
        pretLei: 72,
      },
      { nume: 'Somon tempura', descriere: 'Budincă de conopidă cu broccoli, sos butter-lemon', pretLei: 64 },
      { nume: 'Fish & Chips', descriere: 'File de cod, cartofi dippers, sos de iaurt cu mărar', pretLei: 59 },
    ],
  },
  {
    id: 'burgeri',
    nume: 'Burgeri',
    foto: { src: burgerZaza, alt: 'Burger ZAZA cu cartofi dippers și sos', pozitie: '50% 50%' },
    pozitii: [
      {
        nume: 'Burger ZAZA',
        descriere: 'Vită black angus, mere granny smith, bacon, cheddar, sos Zaza BBQ, cartofi dippers',
        pretLei: 56,
      },
      {
        nume: 'Burger de bizon',
        descriere: 'Sos hot mammouth, rucola, ardei copt, cheddar, bacon crocant, cartofi dippers',
        pretLei: 62,
      },
      {
        nume: 'Salmon Burger',
        descriere: 'Somon proaspăt, salată creață, sos de iaurt cu mărar, cartofi wedges',
        pretLei: 67,
      },
      {
        nume: 'Halloumi burger',
        descriere: 'Brânză halloumi, pleurotus crocant, maioneză cu oregano, cartofi wedges',
        pretLei: 55,
      },
      {
        nume: 'Chicken crispy burger',
        descriere: 'Pulpă de pui dezosată, cheddar, sos de usturoi, cartofi wedges',
        pretLei: 51,
      },
    ],
  },
  {
    id: 'pizza',
    nume: 'Pizza',
    nota: 'La cuptor cu lemne',
    foto: { src: pizzaBurrata, alt: 'Pizza cu burrata, mortadella și fistic', pozitie: '50% 50%' },
    fotoDoi: { src: pizzaMargherita, alt: 'Pizza Margherita cu busuioc', pozitie: '50% 50%' },
    pozitii: [
      {
        nume: 'Burrata, mortadella e pistacchio',
        descriere: 'Sos de roșii, mozzarella, burrata, mortadella, fistic',
        pretLei: 51,
      },
      {
        nume: 'Rucola, Crudo e Grana',
        descriere: 'Mozzarella, prosciutto crudo, roșii cherry, rucola, parmigiano',
        pretLei: 51,
      },
      { nume: 'Bufala', descriere: 'Sos de roșii, bufala, busuioc proaspăt', pretLei: 50 },
      {
        nume: 'ZAZA',
        descriere: 'Pesto de busuioc, smântână dulce, cartof copt, bacon, roșii cherry, rucola',
        pretLei: 49,
      },
      { nume: 'Quattro Formaggi', descriere: 'Mozzarella, gorgonzola, cheddar, parmigiano', pretLei: 49 },
      { nume: 'Tonno', descriere: 'Mozzarella, ton, porumb, ceapă roșie, capere, măsline', pretLei: 49 },
      { nume: 'Trio e Bufala', descriere: 'Ventricina, salam Milano, bufala, prosciutto crudo', pretLei: 49 },
      { nume: 'Quattro Stagioni', descriere: 'Șuncă cotto, salam Milano, ciuperci, măsline', pretLei: 47 },
      { nume: 'Prosciutto Funghi', descriere: 'Mozzarella, șuncă cotto, ciuperci', pretLei: 47 },
      {
        nume: 'Vegetariana',
        descriere: 'Dovlecel, praz, ardei colorat, ciuperci, roșii cherry, ceapă roșie',
        pretLei: 47,
      },
      { nume: 'Capricciosa', descriere: 'Șuncă cotto, ciuperci, porumb, măsline', pretLei: 46 },
      { nume: 'Cârnăciori de bere', descriere: 'Mozzarella, cârnăciori de bere, ardei iute', pretLei: 46 },
      { nume: 'Diavola', descriere: 'Mozzarella, ventricina, ardei verde iute', pretLei: 45 },
      { nume: 'Salami', descriere: 'Mozzarella, salam Milano', pretLei: 44 },
      { nume: 'Margherita', descriere: 'Sos de roșii, mozzarella, busuioc proaspăt', pretLei: 38 },
      { nume: 'Baguette ZAZA', descriere: 'Ulei de măsline, sare, oregano, usturoi', pretLei: 15 },
      { nume: 'Pane', descriere: 'Ulei de măsline, sare, oregano, rozmarin', pretLei: 15 },
    ],
  },
  {
    id: 'paste',
    nume: 'Paste',
    foto: { src: tagliatelle, alt: 'Tagliatelle cu creveți și roșii cherry', pozitie: '50% 60%' },
    pozitii: [
      { nume: 'Tagliatelle cu creveți', descriere: 'Roșii cherry', pretLei: 55 },
      { nume: 'Tagliatelle cu mușchi de vită', descriere: 'Roșii cherry', pretLei: 54 },
      { nume: 'Tagliatelle cu hribi și trufe', pretLei: 51 },
      { nume: 'Spaghete carbonara', pretLei: 46 },
      { nume: 'Spaghete aglio olio', descriere: 'Roșii cherry, parmezan', pretLei: 42 },
    ],
  },
  {
    id: 'gustari',
    nume: 'Gustări',
    foto: { src: tartar, alt: 'Tartar de ton cu pâine prăjită', pozitie: '50% 50%' },
    pozitii: [
      { nume: 'Tartar de ton', descriere: 'Castraveți verzi, roșii deshidratate', pretLei: 71 },
      { nume: 'Burrata', descriere: 'Roșii cherry, mixt de măsline, busuioc proaspăt, ulei aromat', pretLei: 38 },
      { nume: 'Salată de icre de știucă', descriere: 'Ceapă roșie, lime', pretLei: 36 },
      { nume: 'Pate de fazan', descriere: 'Dulceață de ceapă roșie, unt franțuzesc', pretLei: 34 },
      { nume: 'Humus cu năut crocant', descriere: 'Caviar de rodie, rodie proaspătă, tortilla', pretLei: 28 },
      { nume: 'Salată de vinete', descriere: 'Roșii, telemea', pretLei: 28 },
      { nume: 'Camembert copt cu semințe', descriere: 'Dulceață de ardei iute cu mandarine', pretLei: 35 },
      { nume: 'Lasagna de vinete à la parmigiana', pretLei: 35 },
      { nume: 'Bulz ardelenesc', descriere: 'Cârnați de casă, slănină, brânză de burduf', pretLei: 34 },
      { nume: 'Bile de cheddar în crustă de cărbune', descriere: 'Sos remoulade', pretLei: 28 },
      { nume: 'Bule de brânză cu jalapeño', descriere: 'Sos de iaurt cu mărar', pretLei: 28 },
    ],
  },
  {
    id: 'supe',
    nume: 'Supe și ciorbe',
    foto: { src: supaHribi, alt: 'Supă cremă de hribi, cu crutoane alături', pozitie: '60% 50%' },
    pozitii: [
      { nume: 'Supă cremă de hribi cu trufe', pretLei: 27 },
      { nume: 'Ciorbă de văcuță', descriere: 'Leuștean proaspăt', pretLei: 27 },
      { nume: 'Ciorbă de burtă', descriere: 'Smântână, ardei', pretLei: 27 },
      { nume: 'Supă de fazan', descriere: 'Tăiței de casă', pretLei: 24 },
    ],
  },
  {
    id: 'salate',
    nume: 'Salate',
    foto: { src: salataVita, alt: 'Salată cu mușchi de vită și crumble de pâine', pozitie: '50% 50%' },
    pozitii: [
      { nume: 'Salată de crudități cu creveți', descriere: 'Dressing de portocale', pretLei: 49 },
      {
        nume: 'Salată cu mușchi de vită',
        descriere: 'Alune de pădure, crumble de pâine, dressing cu ton și capere',
        pretLei: 47,
      },
      { nume: 'Salată Caesar cu piept de pui', descriere: 'Rucola, roșii cherry, dressing cu anchoa', pretLei: 42 },
      {
        nume: 'Salată mixtă cu halloumi',
        descriere: 'Avocado tempura, dressing de zmeură, semințe de dovleac',
        pretLei: 42,
      },
      { nume: 'Salată de rucola', descriere: 'Roșii cherry, parmezan', pretLei: 24 },
      { nume: 'Salată de ardei copți cu usturoi', pretLei: 18 },
      { nume: 'Ardei picanți murați umpluți cu varză', pretLei: 16 },
      { nume: 'Salată de castraveți murați la soare', pretLei: 15 },
    ],
  },
  {
    id: 'bere',
    nume: 'La o bere',
    foto: { src: aripioare, alt: 'Aripioare de pui picante, în bol cu hârtie', pozitie: '50% 40%' },
    pozitii: [
      { nume: 'Fish & Chips', descriere: 'File de cod, cartofi dippers, sos de iaurt cu mărar', pretLei: 59 },
      { nume: 'Pizza cu cârnăciori de bere', descriere: 'Mozzarella, cârnăciori de bere, ardei iute', pretLei: 46 },
      { nume: 'Aripioare de pui picante', pretLei: 43 },
      { nume: 'Bile de cheddar în crustă de cărbune', descriere: 'Sos remoulade', pretLei: 28 },
      { nume: 'Bule de brânză cu jalapeño', descriere: 'Sos de iaurt cu mărar', pretLei: 28 },
    ],
  },
  {
    id: 'brunch',
    nume: 'Brunch',
    nota: 'Între 10:00 și 12:00',
    foto: { src: micDejun, alt: 'Mic dejun englezesc servit în tigaie de fontă', pozitie: '60% 60%' },
    pozitii: [
      {
        nume: 'English Breakfast',
        descriere: 'Ochiuri, bacon prăjit, ciuperci sote, roșii coapte, cașcaval, pâine prăjită',
        pretLei: 38,
      },
      { nume: 'Cașcaval pane', descriere: 'Cartofi prăjiți, sos remoulade', pretLei: 35 },
      {
        nume: 'Găigană pufoasă',
        descriere: 'Cremă de brânză și unt, bacon crocant, roșii cherry, castraveți',
        pretLei: 31,
      },
      { nume: 'Frigănele', descriere: 'Roșii, telemea de vacă', pretLei: 27 },
      { nume: 'Omletă cu șuncă', descriere: 'Telemea, roșii, castraveți', pretLei: 27 },
      { nume: 'Șuncă cu ouă', pretLei: 25 },
    ],
  },
  {
    id: 'deserturi',
    nume: 'Deserturi',
    foto: { src: lavaCake, alt: 'Lava cake de fistic cu înghețată de zmeură', pozitie: '50% 50%' },
    pozitii: [
      { nume: 'Lava cake de fistic', descriere: 'Înghețată de zmeură, caramel sărat', pretLei: 38 },
      { nume: 'Glob de tiramisu', descriere: 'Jeleu de cafea, crocant de pișcoturi', pretLei: 36 },
      {
        nume: 'Desert ZAZA',
        descriere: 'Sufleu de ciocolată belgiană, înghețată de casă, crumble de biscuiți cu rom',
        pretLei: 35,
      },
      { nume: 'Papanași', descriere: 'Sos de vanilie, dulceață de afine', pretLei: 33 },
      { nume: 'Clătite cu mac', descriere: 'Gem de vișine, sos de vanilie', pretLei: 32 },
      { nume: 'Înghețată de vanilie cu ulei XAPA', pretLei: 18 },
    ],
  },
  {
    id: 'sosuri',
    nume: 'Sosuri',
    foto: { src: burgerZaza, alt: 'Burger ZAZA cu cartofi și un bol de sos', pozitie: '20% 50%' },
    pozitii: [
      { nume: 'Hot mammouth', pretLei: 9 },
      { nume: 'Aioli', pretLei: 7 },
      { nume: 'BBQ Zaza', pretLei: 7 },
      { nume: 'Roșii dulce', pretLei: 7 },
      { nume: 'Iaurt cu mărar', pretLei: 7 },
      { nume: 'Smântână cu usturoi și oregano', pretLei: 7 },
    ],
  },
];
