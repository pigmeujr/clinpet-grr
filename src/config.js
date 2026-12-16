// Dados da ClinPet. Troque aqui e o site inteiro atualiza.
export const LOJA = {
  nome: 'ClinPet',
  telefone: '(27) 99944-2545',
  // WhatsApp com DDI 55 + DDD, só números
  whatsapp: '5527999442545',
  mensagemWhatsApp: 'Olá! Vim pelo site da ClinPet e gostaria de agendar um horário para o meu pet.',
  endereco: 'R. Oldemar Faria Santos, 300 - Guriri Sul, São Mateus - ES, 29945-530',
  instagram: "https://www.instagram.com/clinpetguriri/",
  instagramUser: "@clinpetguriri",
  // Horários (0 = domingo ... 6 = sábado): lista de turnos. null = fechado.
  horarios: {
    0: null,
    1: [["08:00", "11:30"], ["13:00", "17:00"]],
    2: [["08:00", "11:30"], ["13:00", "17:00"]],
    3: [["08:00", "11:30"], ["13:00", "17:00"]],
    4: [["08:00", "11:30"], ["13:00", "17:00"]],
    5: [["08:00", "11:30"], ["13:00", "17:00"]],
    6: [["08:00", "11:30"]],
  },
};

export const linkWhatsApp = (msg = LOJA.mensagemWhatsApp) =>
  `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(msg)}`;

export const linkRota = () =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(LOJA.endereco)}`;

export const linkMapa = () =>
  `https://maps.google.com/maps?q=${encodeURIComponent('ClinPet ' + LOJA.endereco)}&z=16&output=embed`;

// Detalhes de cada serviço (aparecem na janela ao clicar no card)
const img = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&h=560&q=70`;
export const SERVICOS = {
  consultas: {
    kicker: 'Clínica veterinária', titulo: 'Consultas',
    texto: 'Avaliação completa, do focinho à ponta do rabo. Ideal para check-ups de rotina, filhotes recém-chegados ou quando algo parece diferente.',
    itens: ['Exame físico completo', 'Orientação de alimentação e cuidados', 'Retorno e acompanhamento'],
    foto: img('1628009368231-7bb7cfcb0def'),
  },
  vacinas: {
    kicker: 'Prevenção', titulo: 'Vacinação',
    texto: 'Protocolo de vacinas montado de acordo com a idade e o estilo de vida do seu pet, com carteirinha sempre em dia.',
    itens: ['Vacinas para cães e gatos', 'Antirrábica', 'Vermifugação e controle de pulgas'],
    foto: img('1587300003388-59208cc962cb'),
  },
  cirurgia: {
    kicker: 'Centro cirúrgico', titulo: 'Castração e cirurgias',
    texto: 'Procedimentos feitos com planejamento, cuidado com a dor e acompanhamento no pós-operatório para seu pet voltar pra casa tranquilo.',
    itens: ['Castração de cães e gatos, machos e fêmeas', 'Ortopedia, tecidos moles, olhos, boca e mais', 'Mais de 50 procedimentos: veja a lista na seção Cirurgias'],
    foto: img('1599443015574-be5fe8a05783'),
  },
  exames: {
    kicker: 'Diagnóstico', titulo: 'Exames',
    texto: 'Coleta de exames para chegar ao diagnóstico certo e acompanhar o tratamento de perto.',
    itens: ['Hemograma e bioquímicos', 'Exames pré-cirúrgicos', 'Acompanhamento de tratamentos'],
    foto: img('1581594693702-fbdc51b2763b'),
  },
  banho: {
    kicker: 'Estética animal', titulo: 'Banho & Tosa',
    texto: 'Banho com produtos próprios para pets, secagem cuidadosa e tosa do jeitinho que você pedir. Seu pet volta cheiroso e feliz.',
    itens: ['Banho com hidratação', 'Tosa higiênica, na máquina ou tesoura', 'Corte de unhas e limpeza de ouvidos'],
    foto: img('1647002380358-fc70ed2f04e0'),
  },
  petshop: {
    kicker: 'Loja', titulo: 'Pet Shop',
    texto: 'Rações, petiscos, brinquedos, caminhas e acessórios. Passa aqui depois da consulta e já leva tudo de uma vez.',
    itens: ['Rações e petiscos', 'Brinquedos e caminhas', 'Coleiras, guias e higiene'],
    foto: img('1581888227599-779811939961'),
  },
};
