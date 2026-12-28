// Pagina Meniu: arată câte o categorie. Categoria aleasă rămâne în adresă (/meniu/#pizza),
// deci un link trimis cuiva deschide exact acea parte a meniului.

const bara = document.querySelector<HTMLElement>('[data-categorii]');
const categorii = [...document.querySelectorAll<HTMLElement>('[data-categorie]')];
const misca = window.matchMedia('(prefers-reduced-motion: reduce)');

function arata(id: string): HTMLElement | undefined {
  const aleasa = categorii.find((c) => c.id === id);
  if (!bara || !aleasa) return;
  categorii.forEach((c) => c.classList.toggle('cur', c === aleasa));
  bara.querySelectorAll<HTMLAnchorElement>('a').forEach((a) => {
    if (a.hash !== `#${id}`) return a.removeAttribute('aria-current');
    a.setAttribute('aria-current', 'true');
    bara.scrollTo({ left: a.offsetLeft - 20, behavior: misca.matches ? 'auto' : 'smooth' });
  });
  return aleasa;
}

document.addEventListener('click', (e) => {
  // Ctrl, Cmd sau Shift + clic deschid linkul în altă filă: nu ne băgăm.
  if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  const link = (e.target as Element).closest<HTMLAnchorElement>('[data-categorii] a, [data-urmeaza]');
  if (!link) return;
  const aleasa = arata(link.hash.slice(1));
  if (!aleasa || !bara) return;
  e.preventDefault();
  history.replaceState(null, '', link.hash);
  // Dacă începutul listei a trecut de marginea de sus, urcăm la el.
  if (aleasa.getBoundingClientRect().top < bara.offsetHeight) {
    aleasa.scrollIntoView({ block: 'start', behavior: misca.matches ? 'auto' : 'smooth' });
  }
  // Butonul „Urmează” tocmai a dispărut; mutăm focusul pe titlul nou, pentru tastatură și cititoare de ecran.
  if ('urmeaza' in link.dataset) aleasa.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
});

const dinAdresa = () => arata(decodeURIComponent(location.hash.slice(1)));
window.addEventListener('hashchange', dinAdresa);
dinAdresa();

// Fișierul este un modul: variabilele lui nu se amestecă cu ale celorlalte scripturi.
export {};
