// Luz suave que segue o mouse nos cards (o CSS lê --mx / --my).
export function initGlow() {
  document.querySelectorAll('[data-glow-group]').forEach((grupo) => {
    grupo.addEventListener('pointermove', (e) => {
      grupo.querySelectorAll(':scope > *').forEach((card) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });
  });
}
