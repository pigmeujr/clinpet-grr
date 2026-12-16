// Palavras que se alternam numa janela de uma linha (laço sem "pulo").
export function initRotator() {
  document.querySelectorAll('.rotator__track').forEach((track) => {
    const total = track.children.length;
    track.appendChild(track.children[0].cloneNode(true));
    const janela = track.parentElement;
    // largura acompanha a palavra atual
    const ajustar = (i) => (janela.style.width = `${track.children[i].offsetWidth}px`);
    let i = 0;
    ajustar(0);
    document.fonts?.ready.then(() => ajustar(i));
    setInterval(() => {
      i++;
      track.style.transition = 'transform .6s cubic-bezier(.7,0,.2,1)';
      track.style.transform = `translateY(${i * -1.6}em)`;
      ajustar(i);
      if (i === total) {
        setTimeout(() => {
          track.style.transition = 'none';
          track.style.transform = 'translateY(0)';
          i = 0;
        }, 650);
      }
    }, 2200);
  });
}
