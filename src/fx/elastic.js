// Botão elástico: física de mola. Ao passar o mouse ele "estica" na direção
// do cursor; ao clicar, afunda e volta balançando até parar.
export function initElastic() {
  document.querySelectorAll('[data-elastic]').forEach((btn) => {
    let x = 0, y = 0, s = 1, vx = 0, vy = 0, vs = 0, tx = 0, ty = 0, ts = 1, rodando = false;
    const K = 0.16, ATRITO = 0.78;
    const passo = () => {
      vx = (vx + (tx - x) * K) * ATRITO; x += vx;
      vy = (vy + (ty - y) * K) * ATRITO; y += vy;
      vs = (vs + (ts - s) * K) * ATRITO; s += vs;
      btn.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) scale(${s.toFixed(4)})`;
      const parado = Math.abs(vx) + Math.abs(vy) + Math.abs(vs) < 0.001 && Math.abs(tx - x) + Math.abs(ty - y) < 0.05 && Math.abs(ts - s) < 0.001;
      if (parado) { rodando = false; return; }
      requestAnimationFrame(passo);
    };
    const mexer = () => { if (!rodando) { rodando = true; requestAnimationFrame(passo); } };
    btn.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = btn.getBoundingClientRect();
      tx = (e.clientX - (r.left + r.width / 2)) * 0.25;
      ty = (e.clientY - (r.top + r.height / 2)) * 0.35;
      mexer();
    });
    btn.addEventListener('pointerleave', () => { tx = ty = 0; ts = 1; mexer(); });
    btn.addEventListener('pointerdown', () => { ts = 0.88; mexer(); });
    btn.addEventListener('pointerup', () => { ts = 1; vs += 0.06; mexer(); });
  });
}
