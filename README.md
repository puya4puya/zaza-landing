# ZAZA landing

Pagină de prezentare (concept) pentru ZAZA Resto & Pub, Timișoara. Așezarea „Carusel mare”.

Adresa paginii: https://puya4puya.github.io/zaza-landing/

Pagina este un concept, nu site-ul oficial. Cere motoarelor de căutare să nu o indexeze (`noindex`).

## Pagini

- `/`: prima pagină.
- `/meniu/`: meniul complet, câte o categorie. Un link ca `/meniu/#pizza` deschide direct categoria.
- `/evenimente/`: evenimente corporate și private, cu formularul de ofertă.

## Comenzi

Instalează dependențele (o singură dată):

```sh
npm install
```

Pornește pagina pe calculator, cu reîncărcare automată:

```sh
npm run dev
```

Construiește varianta finală în folderul `dist/`:

```sh
npm run build
```

## Unde este fiecare lucru

- `src/data/site.ts`: textele primei pagini, programul și contactul.
- `src/data/meniu.ts`: categoriile, preparatele și prețurile din Meniu. Rib Eye, burgerul și celelalte preparate-vedetă au prețul și în `site.ts`; schimbați-l în ambele locuri.
- `src/data/evenimente.ts`: textele paginii Evenimente.
- `src/pages/`: câte un fișier pentru fiecare pagină.
- `src/layouts/Pagina.astro`: scheletul comun al paginilor.
- `src/components/`: câte un fișier pentru fiecare secțiune.
- `src/styles/global.css`: culorile, fonturile și așezarea primei pagini.
- `src/styles/pagini.css`: ce au în plus Meniu și Evenimente.
- `src/scripts/`: `pagina.ts` merge pe toate paginile, `meniu.ts` și `evenimente.ts` doar pe ale lor.
- `src/assets/img/`: fotografiile. Astro le transformă singur în AVIF și WebP, la mai multe lățimi.
- `.github/workflows/publica.yml`: publică pagina la fiecare push pe `main`.

## Cum se publică

Un push pe ramura `main` pornește un workflow GitHub Actions. El construiește site-ul și pune rezultatul pe ramura `gh-pages`, pe care o servește GitHub Pages.

## Ce rămâne de confirmat cu localul

- Telefonul principal și adresa de email.
- Prețurile și preparatele afișate.
- Dreptul de a folosi fotografiile.
- Formularul de ofertă este o machetă: încă nu trimite nimic.
