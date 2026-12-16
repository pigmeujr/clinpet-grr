import { CIRURGIAS, TOTAL_CIRURGIAS } from '../data/cirurgias.js';
import { linkWhatsApp } from '../config.js';

// Seção "Cirurgias que realizamos": abas por especialidade, busca com
// destaque do termo e cada cirurgia vira um atalho para o WhatsApp.
const semAcento = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function initSurgeries() {
  const raiz = document.querySelector('[data-surg]');
  if (!raiz) return;
  const abas = raiz.querySelector('[data-surg-tabs]');
  const lista = raiz.querySelector('[data-surg-list]');
  const vazio = raiz.querySelector('[data-surg-empty]');
  const busca = raiz.querySelector('[data-surg-search]');
  const contador = raiz.querySelector('[data-surg-count]');
  let atual = CIRURGIAS[0].id;

  const todas = CIRURGIAS.flatMap((c) => c.itens.map((nome) => ({ nome, cat: c })));
  const categorias = [{ id: 'todas', nome: 'Todas', icone: 'i-paw', itens: todas.map((t) => t.nome) }, ...CIRURGIAS];

  abas.innerHTML = categorias
    .map((c) => `<button role="tab" data-cat="${c.id}" aria-selected="${c.id === atual}"><svg><use href="#${c.icone}"/></svg>${c.nome}<span>${c.itens.length}</span></button>`)
    .join('');

  const chip = ({ nome, cat }, i, termo = '') => {
    let rotulo = esc(nome);
    if (termo) {
      const ini = semAcento(nome).indexOf(termo);
      if (ini >= 0) rotulo = `${esc(nome.slice(0, ini))}<mark>${esc(nome.slice(ini, ini + termo.length))}</mark>${esc(nome.slice(ini + termo.length))}`;
    }
    const msg = `Olá! Vim pelo site da ClinPet e gostaria de informações sobre: ${nome.replace('*', '')}.`;
    return `<li style="--i:${i}"><a href="${linkWhatsApp(msg)}" target="_blank" rel="noopener" title="Perguntar no WhatsApp">
      <span class="surg__ic"><svg><use href="#${cat.icone}"/></svg></span>
      <span class="surg__name">${rotulo}${termo ? `<small>${cat.nome}</small>` : ''}</span>
      <span class="surg__ask"><svg><use href="#i-whats"/></svg></span></a></li>`;
  };

  const mostrar = (itens, termo = '') => {
    lista.classList.remove('is-anim');
    lista.innerHTML = itens.map((it, i) => chip(it, Math.min(i, 18), termo)).join('');
    void lista.offsetWidth; // reinicia a animação em cascata
    lista.classList.add('is-anim');
    vazio.hidden = itens.length > 0;
    contador.textContent = termo
      ? `${itens.length} resultado${itens.length === 1 ? '' : 's'}`
      : `${itens.length} de ${TOTAL_CIRURGIAS} procedimentos`;
  };

  const mostrarCategoria = (id) => {
    atual = id;
    abas.querySelectorAll('button').forEach((b) => b.setAttribute('aria-selected', b.dataset.cat === id));
    mostrar(id === 'todas' ? todas : todas.filter((t) => t.cat.id === id));
  };

  abas.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    busca.value = '';
    mostrarCategoria(b.dataset.cat);
  });

  busca.addEventListener('input', () => {
    const termo = semAcento(busca.value.trim());
    if (!termo) return mostrarCategoria(atual);
    abas.querySelectorAll('button').forEach((b) => b.setAttribute('aria-selected', 'false'));
    mostrar(todas.filter((t) => semAcento(t.nome).includes(termo) || semAcento(t.cat.nome).includes(termo)), termo);
  });

  mostrarCategoria(atual);
}
