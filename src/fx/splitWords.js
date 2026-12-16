// Revela um título palavra por palavra.
export function initSplitWords() {
  let ordem = 0;
  document.querySelectorAll('[data-split]').forEach((el) => {
    const palavras = el.textContent.trim().split(/\s+/);
    el.setAttribute('aria-label', el.textContent.trim());
    el.innerHTML = palavras
      .map((p) => `<span class="w" aria-hidden="true"><span style="--i:${ordem++}">${p}</span></span>`)
      .join(' ');
  });
  requestAnimationFrame(() => document.documentElement.classList.add('split-ready'));
}
