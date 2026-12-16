// Lista de cirurgias da ClinPet (fonte: material da própria clínica).
// Para acrescentar uma cirurgia, basta incluir o nome na categoria certa.
export const CIRURGIAS = [
  {
    id: 'reproducao', nome: 'Castração e reprodução', icone: 'i-heart',
    itens: [
      'Castração de cães e gatos, machos e fêmeas*',
      'Piometra / hidrometra / hemometra',
      'Cesarianas',
      'Mastectomia total e parcial',
      'Episioplastias',
      'Retirada de pólipos vaginais',
      'Neo-óstio prepucial em machos',
      'Penectomias em felinos e caninos',
      'TVT (tumor de Sticker)',
    ],
  },
  {
    id: 'abdomen', nome: 'Abdômen e tecidos moles', icone: 'i-scissors',
    itens: [
      'Laparotomias exploratórias',
      'Gastrotomias',
      'Enterotomias',
      'Esplenectomia',
      'Retirada de corpos estranhos',
      'Megacólon',
      'Esofagostomia',
      'Redução de prolapso retal',
      'Hérnias inguinais',
      'Hérnias umbilicais',
      'Hérnias perianais',
      'Remoção de glândulas paranais',
    ],
  },
  {
    id: 'urinario', nome: 'Sistema urinário', icone: 'i-drop',
    itens: [
      'Retirada de cálculos em bexiga',
      'Retirada de cálculos renais',
      'Desobstruções uretrais',
      'Prolapso uretral',
      'Coleta de urina por punção guiada por ultrassom',
    ],
  },
  {
    id: 'ortopedia', nome: 'Ortopedia', icone: 'i-bone',
    itens: [
      'Cirurgias ortopédicas',
      'Ruptura do ligamento cruzado',
      'Luxação de patela',
      'Colocefalectomia',
      'Fraturas de fêmur',
      'Fraturas de tíbia e fíbula',
      'Fraturas expostas',
      'Fixação externa de fraturas',
      'Fixação com pinos, fios de cerclagem, placas e parafusos',
      'Amputação de membros',
      'Amputação de dígitos',
    ],
  },
  {
    id: 'olhos', nome: 'Olhos', icone: 'i-eye',
    itens: [
      'Enucleação do globo ocular',
      'Entrópio',
      'Ectrópio',
      'Imbricação de glândula lacrimal',
      'Flap conjuntival',
    ],
  },
  {
    id: 'cabeca', nome: 'Boca, cabeça e ouvidos', icone: 'i-tooth',
    itens: [
      'Limpeza de tártaro',
      'Extração de dentes',
      'Fraturas mandibulares',
      'Fraturas maxilares',
      'Cirurgia de palato',
      'Sialocele e outros distúrbios',
      'Ablação do canal auditivo',
      'Otohematoma',
      'Colocação de sondas nasoesofágicas e esofágicas',
    ],
  },
  {
    id: 'pele', nome: 'Pele e tumores', icone: 'i-shield',
    itens: [
      'Exérese de tumores de pele',
      'Drenagem de ferimentos',
      'Pioderma de dobras',
      'Higroma',
    ],
  },
];

export const TOTAL_CIRURGIAS = CIRURGIAS.reduce((n, c) => n + c.itens.length, 0);
