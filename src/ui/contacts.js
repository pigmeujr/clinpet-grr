import { LOJA, linkWhatsApp, linkRota, linkMapa } from '../config.js';

const NOMES = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const CURTOS = ['Dom.', 'Seg.', 'Ter.', 'Qua.', 'Qui.', 'Sex.', 'Sáb.'];
// "08:00" -> "8h", "11:30" -> "11h30"
const hora = (hhmm) => hhmm.replace(/^0/, '').replace(':00', 'h').replace(':', 'h');
const minutos = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
const turnos = (dia) => LOJA.horarios[dia] || [];

// Hora atual em Brasília, independente do fuso de quem abre o site
function agoraBrasilia() {
  const p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
  const get = (t) => p.find((x) => x.type === t).value;
  const dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { dia, min: (Number(get('hour')) % 24) * 60 + Number(get('minute')) };
}

function status() {
  const { dia, min } = agoraBrasilia();
  const hoje = turnos(dia);
  const atual = hoje.find(([a, f]) => min >= minutos(a) && min < minutos(f));
  if (atual) return { aberto: true, titulo: 'Aberto agora', texto: `até ${hora(atual[1])}` };

  // ainda abre hoje? (ex.: pausa do almoço)
  const depois = hoje.find(([a]) => minutos(a) > min);
  if (depois) {
    const almoco = hoje.some(([, f]) => minutos(f) <= min);
    return { aberto: false, titulo: almoco ? 'Pausa para almoço' : 'Fechado agora', texto: `abre hoje às ${hora(depois[0])}` };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (dia + i) % 7;
    if (!turnos(d).length) continue;
    const quando = i === 1 ? 'amanhã' : NOMES[d].toLowerCase();
    return { aberto: false, titulo: 'Fechado agora', texto: `abre ${quando} às ${hora(turnos(d)[0][0])}` };
  }
  return { aberto: false, titulo: 'Fechado', texto: '' };
}

// Agrupa dias seguidos com o mesmo horário: "Segunda a Sexta"
function grupos() {
  const lista = [];
  [1, 2, 3, 4, 5, 6, 0].forEach((d) => {
    const chave = JSON.stringify(LOJA.horarios[d] || null);
    const ult = lista[lista.length - 1];
    if (ult && ult.chave === chave) ult.dias.push(d);
    else lista.push({ chave, dias: [d], t: turnos(d) });
  });
  return lista.map((g) => {
    const ini = g.dias[0], fim = g.dias[g.dias.length - 1];
    return {
      dias: g.dias,
      nome: ini === fim ? NOMES[ini] : `${NOMES[ini]} a ${NOMES[fim]}`,
      curto: ini === fim ? CURTOS[ini] : `${CURTOS[ini]} a ${CURTOS[fim].toLowerCase()}`,
      turnos: g.t.map(([a, f]) => `${hora(a)} às ${hora(f)}`),
    };
  });
}

export function initContacts() {
  document.querySelectorAll('[data-wa]').forEach((a) => { a.href = linkWhatsApp(); a.target = '_blank'; a.rel = 'noopener'; });
  document.querySelectorAll('[data-tel]').forEach((a) => (a.href = `tel:+${LOJA.whatsapp}`));
  document.querySelectorAll('[data-tel-text]').forEach((s) => (s.textContent = LOJA.telefone));
  document.querySelectorAll('[data-ig]').forEach((a) => { a.href = LOJA.instagram; a.target = '_blank'; a.rel = 'noopener'; });
  document.querySelectorAll('[data-ig-text]').forEach((s) => (s.textContent = LOJA.instagramUser));
  document.querySelectorAll('[data-rota]').forEach((a) => (a.href = linkRota()));
  const mapa = document.querySelector('[data-map]');
  if (mapa) mapa.src = linkMapa();
  document.querySelectorAll('[data-year]').forEach((s) => (s.textContent = new Date().getFullYear()));

  const gs = grupos();
  const hoje = agoraBrasilia().dia;
  const lista = document.querySelector('[data-hours]');
  if (lista) {
    lista.innerHTML = gs
      .map((g) => `<li class="${g.dias.includes(hoje) ? 'is-today' : ''}"><span>${g.nome}</span><strong>${g.turnos.length ? g.turnos.join('<br>') : 'Fechado'}</strong></li>`)
      .join('');
  }
  const inline = gs.filter((g) => g.turnos.length).map((g) => `${g.curto}: ${g.turnos.join(' e ')}`).join(' · ');
  document.querySelectorAll('[data-hours-inline]').forEach((s) => (s.textContent = inline));

  const st = status();
  document.querySelectorAll('[data-status-title]').forEach((s) => (s.textContent = st.titulo));
  document.querySelectorAll('[data-status-text]').forEach((s) => (s.textContent = st.texto));
  document.querySelectorAll('[data-status-line]').forEach((s) => (s.textContent = `${st.titulo} · ${st.texto}`));
  document.body.classList.toggle('is-closed', !st.aberto);
}
