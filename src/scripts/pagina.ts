// Tot JavaScript-ul paginii. Fără el pagina rămâne întreagă și lizibilă:
// scriptul doar adaugă mișcare (carusele, apariții line) și răspunsul formularului.

const misca = window.matchMedia('(prefers-reduced-motion: reduce)');
const lin = (): ScrollBehavior => (misca.matches ? 'auto' : 'smooth');

// ---------- 1. Caruselul mare din primul ecran ----------
function hero() {
  const cutie = document.querySelector<HTMLElement>('[data-hero]');
  if (!cutie) return;
  const foto = [...cutie.querySelectorAll<HTMLImageElement>('[data-slide]')];
  const puncte = [...cutie.querySelectorAll<HTMLButtonElement>('[data-punct]')];
  const eticheta = cutie.querySelector<HTMLElement>('[data-cap]');
  const pauza = cutie.querySelector<HTMLButtonElement>('[data-pauza]');
  const PAS = 5000; // o fotografie nouă la 5 secunde
  let i = 0;
  let ceas: number | undefined;
  let oprit = misca.matches; // cine a cerut mișcare redusă pornește caruselul doar dacă vrea

  function arata(n: number) {
    i = (n + foto.length) % foto.length;
    foto.forEach((f, k) => {
      const cur = k === i;
      f.classList.toggle('cur', cur);
      f.classList.toggle('on', cur);
      if (cur) f.removeAttribute('aria-hidden');
      else f.setAttribute('aria-hidden', 'true');
    });
    puncte.forEach((p, k) => p.setAttribute('aria-current', k === i ? 'true' : 'false'));
    if (eticheta) eticheta.textContent = foto[i].dataset.eticheta ?? '';
  }
  function stop() {
    window.clearInterval(ceas);
    ceas = undefined;
  }
  function start() {
    stop();
    if (!oprit && !document.hidden) ceas = window.setInterval(() => arata(i + 1), PAS);
  }
  function scrie() {
    if (!pauza) return;
    pauza.setAttribute('aria-pressed', String(oprit));
    pauza.setAttribute('aria-label', oprit ? 'Pornește schimbarea fotografiilor' : 'Oprește schimbarea fotografiilor');
  }

  function alege(n: number) {
    oprit = true; // cine alege singur o fotografie o păstrează
    scrie();
    stop();
    arata(n);
  }
  puncte.forEach((p, k) => p.addEventListener('click', () => alege(k)));

  // Glisare cu degetul: spre stânga vine fotografia următoare, spre dreapta cea dinainte.
  // Derularea paginii rămâne a browserului (`touch-action: pan-y` în global.css): atunci primim `pointercancel`.
  let deLa: { x: number; y: number } | undefined;
  cutie.addEventListener('pointerdown', (e) => {
    deLa = e.isPrimary && e.pointerType !== 'mouse' ? { x: e.clientX, y: e.clientY } : undefined;
  });
  cutie.addEventListener('pointercancel', () => (deLa = undefined));
  cutie.addEventListener('pointerup', (e) => {
    if (!deLa || !e.isPrimary) return;
    const dx = e.clientX - deLa.x;
    const dy = e.clientY - deLa.y;
    deLa = undefined;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) alege(i + (dx < 0 ? 1 : -1));
  });
  pauza?.addEventListener('click', () => {
    oprit = !oprit;
    scrie();
    start();
  });
  document.addEventListener('visibilitychange', start);

  scrie();
  // Două cadre mai târziu, ca zoomul primei fotografii să pornească lin.
  requestAnimationFrame(() => requestAnimationFrame(() => foto[i]?.classList.add('on')));
  start();
}

// ---------- 2. Caruselele cu săgeți (preparate, spații, recenzii) ----------
function carusele() {
  document.querySelectorAll<HTMLElement>('[data-carusel]').forEach((zona) => {
    const sir = zona.querySelector<HTMLElement>('[data-sir]');
    if (!sir) return;
    const pas = () => {
      const [a, b] = [sir.children[0], sir.children[1]];
      return a && b ? b.getBoundingClientRect().left - a.getBoundingClientRect().left : sir.clientWidth;
    };
    let atins = false; // după prima atingere, caruselul nu mai merge singur
    const opreste = () => (atins = true);
    ['pointerdown', 'wheel', 'touchstart', 'keydown'].forEach((ev) => sir.addEventListener(ev, opreste, { passive: true }));

    zona.querySelectorAll<HTMLButtonElement>('[data-pas]').forEach((b) =>
      b.addEventListener('click', () => {
        opreste();
        sir.scrollBy({ left: Number(b.dataset.pas) * pas(), behavior: lin() });
      }),
    );

    const auto = Number(sir.dataset.auto);
    if (!auto || misca.matches) return;
    let seVede = false;
    new IntersectionObserver((es) => es.forEach((e) => (seVede = e.isIntersecting)), { threshold: 0.6 }).observe(sir);
    window.setInterval(() => {
      if (atins || !seVede || document.hidden || sir.matches(':hover, :focus-within')) return;
      const laCapat = sir.scrollLeft + sir.clientWidth >= sir.scrollWidth - 4;
      sir.scrollTo({ left: laCapat ? 0 : sir.scrollLeft + pas(), behavior: 'smooth' });
    }, auto);
  });
}

// ---------- 3. Apariție lină la derulare ----------
function aparitii() {
  if (misca.matches || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.remove('pre');
        io.unobserve(e.target);
      }),
    { rootMargin: '0px 0px -8% 0px' },
  );
  const prag = window.innerHeight * 0.92;
  document.querySelectorAll<HTMLElement>('.rise').forEach((el) => {
    // Ascundem doar ce este sub ecran; ce se vede deja rămâne pe loc.
    if (el.getBoundingClientRect().top > prag) {
      el.classList.add('pre');
      io.observe(el);
    }
  });
}

// ---------- 4. Formularul de ofertă (machetă: nu trimite nimic) ----------
function oferta() {
  const form = document.querySelector<HTMLFormElement>('[data-oferta]');
  if (!form) return;
  const fundaluri = [...document.querySelectorAll<HTMLElement>('[data-fundal]')];
  const alegeri = [...form.querySelectorAll<HTMLInputElement>('input[name="spatiu"]')];
  alegeri.forEach((a, k) =>
    a.addEventListener('change', () => fundaluri.forEach((f, j) => f.classList.toggle('cur', j === k))),
  );
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nota = form.querySelector<HTMLElement>('[data-nota]');
    if (nota) nota.textContent = form.dataset.notaTrimis ?? '';
  });
}

hero();
carusele();
aparitii();
oferta();
