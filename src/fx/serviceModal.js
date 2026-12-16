import { SERVICOS, linkWhatsApp } from '../config.js';

// Janela que nasce do card: a caixa sai exatamente da posição e do
// tamanho do serviço clicado e cresce até o centro (técnica FLIP).
export function initServiceModal() {
  const modal = document.querySelector('[data-modal]');
  const box = modal.querySelector('.modal__box');
  const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let origem = null;

  const preencher = (s) => {
    modal.querySelector('.modal__img').src = s.foto;
    modal.querySelector('.modal__img').alt = s.titulo;
    modal.querySelector('[data-m-kicker]').textContent = s.kicker;
    modal.querySelector('[data-m-title]').textContent = s.titulo;
    modal.querySelector('[data-m-text]').textContent = s.texto;
    modal.querySelector('[data-m-list]').innerHTML = s.itens.map((i) => `<li><svg><use href="#i-check"/></svg>${i}</li>`).join('');
    modal.querySelector('[data-m-wa]').href = linkWhatsApp(`Olá! Vim pelo site da ClinPet e gostaria de agendar: ${s.titulo}.`);
  };

  const transformDe = (r) => {
    const d = box.getBoundingClientRect();
    return `translate(${r.left - d.left}px, ${r.top - d.top}px) scale(${r.width / d.width}, ${r.height / d.height})`;
  };

  const abrir = (card) => {
    origem = card;
    preencher(SERVICOS[card.dataset.svc]);
    modal.hidden = false;
    document.body.classList.add('no-scroll');
    requestAnimationFrame(() => modal.classList.add('is-open'));
    if (!reduz) {
      box.animate([{ transform: transformDe(card.getBoundingClientRect()), opacity: 0.4, borderRadius: '18px' }, { transform: 'none', opacity: 1 }], {
        duration: 520, easing: 'cubic-bezier(.2,.9,.25,1)', transformOrigin: 'top left',
      });
    }
    modal.querySelector('.modal__close').focus({ preventScroll: true });
  };

  const fechar = () => {
    modal.classList.remove('is-open');
    const fim = () => { modal.hidden = true; document.body.classList.remove('no-scroll'); origem?.focus({ preventScroll: true }); };
    if (reduz || !origem) return fim();
    const anim = box.animate([{ transform: 'none', opacity: 1 }, { transform: transformDe(origem.getBoundingClientRect()), opacity: 0 }], {
      duration: 380, easing: 'cubic-bezier(.5,0,.75,0)', transformOrigin: 'top left',
    });
    anim.onfinish = fim;
  };

  document.querySelectorAll('[data-svc]').forEach((c) => c.addEventListener('click', () => abrir(c)));
  modal.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', fechar));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) fechar(); });
}
