// Odômetro: cada dígito é um rolo 0-9 que gira até o número certo.
export function initOdometer() {
  const els = document.querySelectorAll('[data-odometer]');
  els.forEach((el) => {
    const valor = el.dataset.odometer;
    el.setAttribute('aria-label', valor);
    el.innerHTML = [...valor]
      .map((c, i) =>
        /\d/.test(c)
          ? `<span class="odo" aria-hidden="true"><span class="odo__reel" style="--d:${c};--i:${i}">${'0123456789'.split('').map((n) => `<span>${n}</span>`).join('')}</span></span>`
          : `<span aria-hidden="true">${c}</span>`
      )
      .join('');
  });
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('odo-go'); io.unobserve(e.target); } }),
    { threshold: 0.6 }
  );
  els.forEach((el) => io.observe(el));
}
