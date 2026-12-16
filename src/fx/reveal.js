// Elementos com [data-reveal] sobem e aparecem ao entrar na tela,
// com atraso em cascata para os que entram juntos.
export function initReveal() {
  const io = new IntersectionObserver(
    (entries) => {
      const vis = entries.filter((e) => e.isIntersecting || e.boundingClientRect.top < 0);
      vis.forEach((e, i) => {
        e.target.style.setProperty('--delay', `${i * 80}ms`);
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
  );
  document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
}
