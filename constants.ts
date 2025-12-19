import { TimelineEvent, MemoryPhoto } from './types';

// ==========================================
// DADOS PERSONALIZÁVEIS - ALTERE AQUI
// ==========================================

// Data de início do namoro (Ano, Mês - 1, Dia)
// Exemplo: 2022, 0 (Janeiro), 15
export const START_DATE = new Date(2023, 12, 24);

export const COUPLE_NAMES = {
  me: "Eduardo",
  partner: "Lara"
};

export const HERO_IMAGE = "../images/hero.jpeg"; // Foto principal do casal

export const TIMELINE_DATA: TimelineEvent[] = [
  {
    id: 1,
    date: "24 Dez 2023",
    title: "O dia do Sim!",
    description: "O dia que marca o começo oficial da nossa história juntos. 🤩",
    image: "../images/sim.jpeg"
  },
  {
    id: 2,
    date: "1 Jan 2024",
    title: "Nossa Primeira Virada de Ano juntos",
    description: "A primeira vez que passamos o Ano Novo juntos, com muita alegria e esperança para o futuro.",
    image: "../images/virada.jpeg"
  },
  {
    id: 3,
    date: "30 Set 2024",
    title: "Nossa Viagem com a Escola",
    description: "Momentos inesquecíveis que se tornaram ainda mais especiais ao seu lado.",
    image: "../images/escola.jpeg"
  },
  {
    id: 4,
    date: "13 Dez 2024",
    title: "Dia da Minha Formatura",
    description: "Celebrar esse momento do seu lado foi simplesmente perfeito.",
    image: "../images/formatura.jpeg"
  },
  {
    id: 5,
    date: "23 Jan 2025",
    title: "Nossa viagem para a praia",
    description: "Dias ensolarados e muita água salgada, memórias que guardarei para sempre com você!",
    image: "../images/praia.jpeg"
  },
  {
    id: 6,
    date: "02 Mai 2025",
    title: "Nosso passeio em Curitiba",
    description: "Um feriado que se tornou inesquecível graças à sua companhia maravilhosa.",
    image: "../images/passeio.jpeg"
  },
    {
    id: 7,
    date: "19 Jul 2025",
    title: "A formatura do Andi",
    description: "Um final de semana especial com pessoas queridas e momentos incríveis.",
    image: "../images/formaturaAndi.jpeg"
  },
];

export const GALLERY_PHOTOS: MemoryPhoto[] = [
  { id: 1, url: "../images/1.jpeg", caption: "Primeiro peixe", aspectRatio: "aspect-[3/4]" },
  { id: 2, url: "../images/2.jpeg", caption: "Aniver da vó", aspectRatio: "aspect-[3/4]" },
  { id: 3, url: "../images/3.jpeg", caption: "Janta no Dewes", aspectRatio: "aspect" },
  { id: 4, url: "../images/4.jpeg", caption: "Noite Gelada", aspectRatio: "aspect" },
  { id: 5, url: "../images/5.jpeg", caption: "Tarde em Popi", aspectRatio: "aspect-" },
  { id: 6, url: "../images/6.jpeg", caption: "Minha formatura", aspectRatio: "aspect-[3/4]" },
  { id: 7, url: "../images/7.jpeg", caption: "Formatura do São Vicente", aspectRatio: "aspect-[3/4]" },
  { id: 8, url: "../images/8.jpeg", caption: "Tarde no Sete Lagoas", aspectRatio: "aspect-[3/4]" },
];

export const LOVE_LETTER_TEXT = `
  Minha princesa!

  Você sempre quis que eu escrevesse uma carta não é mesmo? 

  Como você sabe que qa minha letra e a minha criatividade com lápis e canetas não são lá aquelas coisas, decidi fazer de uma maneira um pouquinho diferente, mas com o mesmo amor e carinho de sempre.

  Nesses dois anos juntos, eu só tenho a agradecer, pois desde que você chegou na minha vida, tudo mudou, mas posso te dizer com toda certeza que foi para melhor.

  Você chegou e me fez ver de perto como a vida fica mais bonita quando temos alguém para dividi-la, ainda mais tratando-se de um serzinho tão especial e amado como você é meu amor.

  Obrigado por ser a melhor namorada que Deus poderia me dar.
  Espero poder comemorar mais muitos e muitos anos do seu lado meu bem.

  Eu te amo infinitamente!
`;
