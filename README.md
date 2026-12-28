# ZAZA landing

Pagină de prezentare (concept) pentru ZAZA Resto & Pub, Timișoara. Așezarea „Carusel mare”.

Adresa paginii: https://puya4puya.github.io/zaza-landing/

Pagina este un concept, nu site-ul oficial. Cere motoarelor de căutare să nu o indexeze (`noindex`).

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

- `src/data/site.ts`: toate textele, prețurile, programul și contactul. Aici se schimbă conținutul.
- `src/components/`: câte un fișier pentru fiecare secțiune a paginii.
- `src/styles/global.css`: culorile, fonturile și așezarea.
- `src/scripts/pagina.ts`: caruselele, aparițiile la derulare și formularul.
- `src/assets/img/`: fotografiile. Astro le transformă singur în AVIF și WebP, la mai multe lățimi.
- `.github/workflows/publica.yml`: publică pagina la fiecare push pe `main`.

## Cum se publică

Un push pe ramura `main` pornește un workflow GitHub Actions. El construiește site-ul și pune rezultatul pe ramura `gh-pages`, pe care o servește GitHub Pages.

## Ce rămâne de confirmat cu localul

- Telefonul principal și adresa de email.
- Prețurile și preparatele afișate.
- Dreptul de a folosi fotografiile.
- Formularul de ofertă este o machetă: încă nu trimite nimic.
