import { TimelineEvent, MemoryPhoto } from './types';

// ==========================================
// DADOS PERSONALIZÁVEIS - ALTERE AQUI
// ==========================================

// Data de início do namoro (Ano, Mês - 1, Dia)
// Exemplo: 2022, 0 (Janeiro), 15
export const START_DATE = new Date(2023, 12, 24);

export const COUPLE_NAMES = {
  me: "Seu Nome",
  partner: "Nome Dela"
};

export const HERO_IMAGE = "../images/hero.jpeg"; // Foto principal do casal

export const TIMELINE_DATA: TimelineEvent[] = [
  {
    id: 1,
    date: "24 Dez 2023",
    title: "O dia do Sim!",
    description: "O dia que marca o começo oficial da nossa história juntos. 🤩",
    icon: 'heart'
  },
  {
    id: 2,
    date: "1 Jan 2024",
    title: "Nossa Primeira Virada de Ano juntos",
    description: "A primeira vez que passamos o Ano Novo juntos, com muita alegria e esperança para o futuro.",
    icon: 'map'
  },
  {
    id: 3,
    date: "30 Set 2024",
    title: "Nossa Viagem com a Escola",
    description: "Momentos inesquecíveis que se tornaram ainda mais especiais ao seu lado.",
    icon: 'star'
  },
  {
    id: 4,
    date: "13 Dez 2024",
    title: "Dia da Minha Formatura",
    description: "Celebrar esse momento do seu lado foi simplesmente perfeito.",
    icon: 'ring'
  },
  {
    id: 5,
    date: "23 Jan 2025",
    title: "Nossa viagem para a praia",
    description: "Dias ensolarados e noites estreladas, criando memórias que guardarei para sempre com você!",
    icon: 'ring'
  },
  {
    id: 6,
    date: "02 Mai 2025",
    title: "Nosso passeio em Curitiba",
    description: "Um feriado que se tornou inesquecível graças à sua companhia maravilhosa.",
    icon: 'ring'
  },
    {
    id: 7,
    date: "19 Jul 2025",
    title: "A formatura do Andi",
    description: "Um final de semana especial com pessoas queridas e momentos incríveis.",
    icon: 'ring'
  },
];

export const GALLERY_PHOTOS: MemoryPhoto[] = [
  { id: 1, url: "https://picsum.photos/600/800?random=1", caption: "Sorrisos bobos", aspectRatio: "aspect-[3/4]" },
  { id: 2, url: "https://picsum.photos/800/600?random=2", caption: "Aquele jantar", aspectRatio: "aspect-video" },
  { id: 3, url: "https://picsum.photos/600/600?random=3", caption: "Passeio no parque", aspectRatio: "aspect-square" },
  { id: 4, url: "https://picsum.photos/600/800?random=4", caption: "Nossa música", aspectRatio: "aspect-[3/4]" },
  { id: 5, url: "https://picsum.photos/600/600?random=5", caption: "Café da manhã", aspectRatio: "aspect-square" },
  { id: 6, url: "https://picsum.photos/800/600?random=6", caption: "Pôr do sol", aspectRatio: "aspect-video" },
];

export const LOVE_LETTER_TEXT = `
  Meu amor,

  Parece que foi ontem que nossos olhares se cruzaram pela primeira vez, mas ao mesmo tempo,
  sinto como se te conhecesse de outras vidas. Estes dois anos foram os melhores da minha jornada.

  Você me ensinou o que é paciência, cumplicidade e, acima de tudo, o que é amar de verdade.
  Cada sorriso seu ilumina meus dias mais cinzentos, e seu abraço é meu porto seguro.

  Obrigado por ser minha parceira, minha melhor amiga e meu grande amor.
  Que venham muitos e muitos anos ao seu lado.

  Te amo infinitamente.
`;
