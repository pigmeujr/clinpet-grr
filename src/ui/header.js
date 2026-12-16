// Topo: fica sólido ao rolar, menu do celular e link ativo conforme a seção.
export function initHeader() {
  const header = document.querySelector('.header');
  const burger = document.querySelector('.burger');
  const links = [...document.querySelectorAll('.nav a')];

  const onScroll = () => header.classList.toggle('is-solid', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  burger.addEventListener('click', () => {
    const aberto = header.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', aberto);
    document.body.classList.toggle('no-scroll', aberto);
  });
  links.forEach((a) =>
    a.addEventListener('click', () => {
      header.classList.remove('menu-open');
      burger.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('no-scroll');
    })
  );

  const secoes = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${e.target.id}`));
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  secoes.forEach((s) => io.observe(s));
}
