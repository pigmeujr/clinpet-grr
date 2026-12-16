// Arrastar para deslizar: o carrossel segue o dedo/mouse e, ao soltar,
// continua deslizando com atrito até parar.
export function initDrag() {
  document.querySelectorAll('[data-drag]').forEach((wrap) => {
    const track = wrap.querySelector('.drag__track');
    let x = 0, v = 0, arrastando = false, inicioX = 0, base = 0, ultimoX = 0, ultimoT = 0, raf;
    const limites = () => {
      const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
      return { min: Math.min(0, wrap.clientWidth - track.scrollWidth), max: 0, pad };
    };
    const aplicar = () => (track.style.transform = `translate3d(${x}px,0,0)`);
    const inercia = () => {
      const { min, max } = limites();
      x += v; v *= 0.94;
      if (x > max) { x += (max - x) * 0.2; v *= 0.5; }
      if (x < min) { x += (min - x) * 0.2; v *= 0.5; }
      aplicar();
      if (Math.abs(v) > 0.1 || x > max + 0.5 || x < min - 0.5) raf = requestAnimationFrame(inercia);
    };
    wrap.addEventListener('pointerdown', (e) => {
      arrastando = true; cancelAnimationFrame(raf);
      inicioX = ultimoX = e.clientX; base = x; ultimoT = performance.now(); v = 0;
      wrap.setPointerCapture(e.pointerId); wrap.classList.add('is-dragging');
    });
    wrap.addEventListener('pointermove', (e) => {
      if (!arrastando) return;
      const { min, max } = limites();
      let nx = base + (e.clientX - inicioX);
      if (nx > max) nx = max + (nx - max) * 0.35;
      if (nx < min) nx = min + (nx - min) * 0.35;
      const t = performance.now();
      v = ((e.clientX - ultimoX) / Math.max(1, t - ultimoT)) * 16;
      ultimoX = e.clientX; ultimoT = t; x = nx; aplicar();
    });
    const soltar = () => { if (!arrastando) return; arrastando = false; wrap.classList.remove('is-dragging'); raf = requestAnimationFrame(inercia); };
    wrap.addEventListener('pointerup', soltar);
    wrap.addEventListener('pointercancel', soltar);
    window.addEventListener('resize', () => { const { min } = limites(); x = Math.max(min, Math.min(0, x)); aplicar(); });
  });
}
