// Confete de patinhas e corações: gravidade, giro e resistência do ar.
export function initConfetti() {
  const canvas = document.querySelector('.confetti');
  const ctx = canvas.getContext('2d');
  const pata = new Path2D('M6 9.5a2.1 2.6 0 1 0 0 .01zM10 5.6a2.1 2.7 0 1 0 0 .01zM14.6 5.6a2.1 2.7 0 1 0 0 .01zM18.4 9.6a2.1 2.6 0 1 0 0 .01zM12.3 11.3c-2.6 0-6 3.6-6 6.3 0 2 1.6 2.7 3 2.7 1.3 0 2-.7 3-.7s1.8.7 3.1.7c1.4 0 3-.7 3-2.7 0-2.7-3.4-6.3-6.1-6.3z');
  const coracao = new Path2D('M12 21s-7.5-4.6-9.6-9.2C.9 8.5 2.8 4 6.8 4c2.1 0 3.6 1.2 5.2 3 1.6-1.8 3.1-3 5.2-3 4 0 5.9 4.5 4.4 7.8C19.5 16.4 12 21 12 21z');
  const cores = ['#e63946', '#ff8fa3', '#1d6fa5', '#7cc6fe', '#ffffff', '#f4a261'];
  let pecas = [], rodando = false;

  const ajustar = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  ajustar(); window.addEventListener('resize', ajustar);

  const loop = () => {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    pecas = pecas.filter((p) => p.y < innerHeight + 40 && p.vida-- > 0);
    for (const p of pecas) {
      p.vy += 0.32; p.vx *= 0.985; p.vy *= 0.985; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(p.s * Math.cos(p.rot * 1.3), p.s); ctx.translate(-12, -12);
      ctx.fillStyle = p.cor; ctx.fill(p.forma); ctx.restore();
    }
    if (pecas.length) requestAnimationFrame(loop); else { rodando = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
  };

  const soltar = (x, y, n = 70) => {
    for (let i = 0; i < n; i++) {
      const ang = -Math.PI / 2 + (Math.random() - 0.5) * 2.2, vel = 7 + Math.random() * 10;
      pecas.push({ x, y, vx: Math.cos(ang) * vel, vy: Math.sin(ang) * vel, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, s: 0.6 + Math.random() * 0.7, cor: cores[(Math.random() * cores.length) | 0], forma: Math.random() < 0.7 ? pata : coracao, vida: 260 });
    }
    if (!rodando) { rodando = true; requestAnimationFrame(loop); }
  };

  document.querySelectorAll('[data-confetti]').forEach((b) =>
    b.addEventListener('click', () => {
      const r = b.getBoundingClientRect();
      soltar(r.left + r.width / 2, r.top + r.height / 2);
      b.classList.remove('is-pop'); void b.offsetWidth; b.classList.add('is-pop');
    })
  );
}
