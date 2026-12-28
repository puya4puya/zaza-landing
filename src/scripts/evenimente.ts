// Pagina Evenimente: butonul „Ofertă pentru…” alege singur tipul evenimentului în formular.
// Linkul duce oricum la formular, și fără JavaScript.

const tip = document.querySelector<HTMLSelectElement>('[data-tip-eveniment]');
document.querySelectorAll<HTMLAnchorElement>('[data-tip]').forEach((buton) =>
  buton.addEventListener('click', () => {
    if (tip && buton.dataset.tip) tip.value = buton.dataset.tip;
  }),
);

// Fișierul este un modul: variabilele lui nu se amestecă cu ale celorlalte scripturi.
export {};
