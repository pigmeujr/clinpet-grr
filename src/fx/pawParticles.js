// Partículas que fogem do mouse: patinhas flutuando no fundo do topo.
// Cada uma tem uma "casa"; o mouse empurra e uma mola traz de volta.
export function initPawParticles() {
  const canvas = document.querySelector('.hero__paws');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const hero = canvas.parentElement;
  const pata = new Path2D('M6 9.5a2.1 2.6 0 1 0 0 .01zM10 5.6a2.1 2.7 0 1 0 0 .01zM14.6 5.6a2.1 2.7 0 1 0 0 .01zM18.4 9.6a2.1 2.6 0 1 0 0 .01zM12.3 11.3c-2.6 0-6 3.6-6 6.3 0 2 1.6 2.7 3 2.7 1.3 0 2-.7 3-.7s1.8.7 3.1.7c1.4 0 3-.7 3-2.7 0-2.7-3.4-6.3-6.1-6.3z');
  let W, H, dpr, pts = [], mouse = { x: -9999, y: -9999 }, visivel = true;

  const criar = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = hero.offsetWidth; H = hero.offsetHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.width = `${W}px`; canvas.style.height = `${H}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round((W * H) / 26000);
    pts = Array.from({ length: n }, () => {
      const hx = Math.random() * W, hy = Math.random() * H;
      return { hx, hy, x: hx, y: hy, vx: 0, vy: 0, r: 0.5 + Math.random() * 0.9, rot: Math.random() * 6.28, a: 0.05 + Math.random() * 0.12, f: Math.random() * 6.28 };
    });
  };

  const desenhar = (t) => {
    if (!visivel) return requestAnimationFrame(desenhar);
    ctx.clearRect(0, 0, W, H);
    for (const p of pts) {
      const bobX = Math.sin(t / 1800 + p.f) * 6, bobY = Math.cos(t / 2200 + p.f) * 8;
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy, R = 130;
      if (d2 < R * R) {
        const d = Math.sqrt(d2) || 1, forca = (1 - d / R) * 2.4;
        p.vx += (dx / d) * forca; p.vy += (dy / d) * forca;
      }
      p.vx += (p.hx + bobX - p.x) * 0.012; p.vy += (p.hy + bobY - p.y) * 0.012;
      p.vx *= 0.9; p.vy *= 0.9; p.x += p.vx; p.y += p.vy;
      ctx.save();
      ctx.translate(p.x, p.y); ctx.rotate(p.rot + p.vx * 0.05); ctx.scale(p.r, p.r); ctx.translate(-12, -12);
      ctx.fillStyle = `rgba(255,255,255,${p.a})`;
      ctx.fill(pata);
      ctx.restore();
    }
    requestAnimationFrame(desenhar);
  };

  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  hero.addEventListener('pointerleave', () => (mouse.x = mouse.y = -9999));
  new IntersectionObserver(([e]) => (visivel = e.isIntersecting)).observe(hero);
  let to; window.addEventListener('resize', () => { clearTimeout(to); to = setTimeout(criar, 200); });
  criar();
  requestAnimationFrame(desenhar);
}
