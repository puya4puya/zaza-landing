// @ts-check
import { defineConfig } from 'astro/config';

// Pagina este servită de GitHub Pages la https://puya4puya.github.io/zaza-landing/
// `site` = domeniul, `base` = folderul (numele repository-ului).
// La mutarea pe domeniul real: schimbăm `site` și ștergem `base`.
export default defineConfig({
  site: 'https://puya4puya.github.io',
  base: '/zaza-landing',
  trailingSlash: 'always',
  build: {
    // CSS-ul este mic, îl punem direct în HTML: o cerere mai puțin înainte de prima afișare.
    inlineStylesheets: 'always',
  },
});
