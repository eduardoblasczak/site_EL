import { TimelineEvent, MemoryPhoto } from './types';

// ==========================================
// DADOS PERSONALIZÁVEIS - ALTERE AQUI
// ==========================================

// Data de início do namoro (Ano, Mês - 1, Dia)
// Exemplo: 2022, 0 (Janeiro), 15
export const START_DATE = new Date(2022, 1, 14); // 14 de Fevereiro de 2022

export const COUPLE_NAMES = {
  me: "Seu Nome",
  partner: "Nome Dela"
};

export const HERO_IMAGE = "https://picsum.photos/1200/800?grayscale"; // Foto principal do casal

export const TIMELINE_DATA: TimelineEvent[] = [
  {
    id: 1,
    date: "14 Fev 2022",
    title: "Onde tudo começou",
    description: "O dia do nosso primeiro beijo sob a luz das estrelas. Eu sabia ali que minha vida mudaria para sempre.",
    icon: 'heart'
  },
  {
    id: 2,
    date: "10 Ago 2022",
    title: "Nossa Primeira Viagem",
    description: "Aquele final de semana na praia. Rimos até a barriga doer e vimos o nascer do sol juntos.",
    icon: 'map'
  },
  {
    id: 3,
    date: "25 Dez 2023",
    title: "Nosso Natal Especial",
    description: "A primeira vez que passamos o Natal com as nossas famílias reunidas. Um momento de união.",
    icon: 'star'
  },
  {
    id: 4,
    date: "Hoje",
    title: "2 Anos de Nós",
    description: "E aqui estamos, mais fortes e apaixonados do que nunca. Pronto para os próximos capítulos.",
    icon: 'ring'
  }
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
