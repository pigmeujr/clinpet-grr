// Filtro de galeria com FLIP: as fotos que ficam deslizam suavemente
// para ocupar o espaço das que saíram.
export function initGalleryFilter() {
  const grid = document.querySelector('[data-gallery]');
  if (!grid) return;
  const itens = [...grid.children];
  const botoes = document.querySelectorAll('[data-filter]');
  const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  botoes.forEach((b) =>
    b.addEventListener('click', () => {
      botoes.forEach((x) => x.classList.toggle('is-on', x === b));
      const cat = b.dataset.filter;
      // FIRST
      const antes = new Map(itens.map((el) => [el, el.getBoundingClientRect()]));
      // muda o layout
      itens.forEach((el) => el.classList.toggle('is-hidden', cat !== 'todos' && el.dataset.cat !== cat));
      if (reduz) return;
      // LAST + INVERT + PLAY
      itens.forEach((el) => {
        if (el.classList.contains('is-hidden')) return;
        const a = antes.get(el), d = el.getBoundingClientRect();
        if (a.width === 0) {
          el.animate([{ opacity: 0, transform: 'scale(.85)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.2,.8,.2,1)' });
          return;
        }
        const dx = a.left - d.left, dy = a.top - d.top, sx = a.width / d.width, sy = a.height / d.height;
        if (!dx && !dy && sx === 1 && sy === 1) return;
        el.animate(
          [{ transformOrigin: 'top left', transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` }, { transformOrigin: 'top left', transform: 'none' }],
          { duration: 550, easing: 'cubic-bezier(.2,.8,.2,1)' }
        );
      });
    })
  );
}
