import { TimelineEvent, MemoryPhoto } from './types';

// ==============================================================================
// IMPORTAÇÃO DAS IMAGENS
// Caminho corrigido: ./src/assets/img/nome-do-arquivo.jpeg
// ==============================================================================

// Hero (Capa)
import heroImg from './src/assets/img/hero.jpeg';

// Imagens da Timeline
import simImg from './src/assets/img/sim.jpeg';
import viradaImg from './src/assets/img/virada.jpeg';
import escolaImg from './src/assets/img/escola.jpeg';
import formaturaImg from './src/assets/img/formatura.jpeg';
import praiaImg from './src/assets/img/praia.jpeg';
import passeioImg from './src/assets/img/passeio.jpeg';
import formaturaAndiImg from './src/assets/img/formaturaAndi.jpeg';

// Imagens da Galeria
import img1 from './src/assets/img/1.jpeg';
import img2 from './src/assets/img/2.jpeg';
import img3 from './src/assets/img/3.jpeg';
import img4 from './src/assets/img/4.jpeg';
import img5 from './src/assets/img/5.jpeg';
import img6 from './src/assets/img/6.jpeg';
import img7 from './src/assets/img/7.jpeg';
import img8 from './src/assets/img/8.jpeg';

// ==========================================
// DADOS
// ==========================================

export const START_DATE = new Date(2023, 11, 24); // 24/12/2023 (Mês 11)

export const COUPLE_NAMES = {
  me: "Eduardo",
  partner: "Lara"
};

export const HERO_IMAGE = heroImg; 

export const TIMELINE_DATA: TimelineEvent[] = [
  {
    id: 1,
    date: "24 Dez 2023",
    title: "O dia do Sim!",
    description: "O dia que marca o começo oficial da nossa história juntos. 🤩",
    image: simImg
  },
  {
    id: 2,
    date: "1 Jan 2024",
    title: "Nossa Primeira Virada de Ano juntos",
    description: "A primeira vez que passamos o Ano Novo juntos, com muita alegria e esperança para o futuro.",
    image: viradaImg
  },
  {
    id: 3,
    date: "30 Set 2024",
    title: "Nossa Viagem com a Escola",
    description: "Momentos inesquecíveis que se tornaram ainda mais especiais ao seu lado.",
    image: escolaImg
  },
  {
    id: 4,
    date: "13 Dez 2024",
    title: "Dia da Minha Formatura",
    description: "Celebrar esse momento do seu lado foi simplesmente perfeito.",
    image: formaturaImg
  },
  {
    id: 5,
    date: "23 Jan 2025",
    title: "Nossa viagem para a praia",
    description: "Dias ensolarados e muita água salgada, memórias que guardarei para sempre com você!",
    image: praiaImg
  },
  {
    id: 6,
    date: "02 Mai 2025",
    title: "Nosso passeio em Curitiba",
    description: "Um feriado que se tornou inesquecível graças à sua companhia maravilhosa.",
    image: passeioImg
  },
    {
    id: 7,
    date: "19 Jul 2025",
    title: "A formatura do Andi",
    description: "Um final de semana especial com pessoas queridas e momentos incríveis.",
    image: formaturaAndiImg
  },
];

export const GALLERY_PHOTOS: MemoryPhoto[] = [
  { id: 1, url: img1, caption: "Primeiro peixe", aspectRatio: "aspect-[3/4]" },
  { id: 2, url: img2, caption: "Aniver da vó", aspectRatio: "aspect-[3/4]" },
  { id: 3, url: img3, caption: "Janta no Dewes", aspectRatio: "aspect-square" },
  { id: 4, url: img4, caption: "Noite Gelada", aspectRatio: "aspect-square" },
  { id: 5, url: img5, caption: "Tarde em Popi", aspectRatio: "aspect-square" },
  { id: 6, url: img6, caption: "Minha formatura", aspectRatio: "aspect-[3/4]" },
  { id: 7, url: img7, caption: "Formatura do São Vicente", aspectRatio: "aspect-[3/4]" },
  { id: 8, url: img8, caption: "Tarde no Sete Lagoas", aspectRatio: "aspect-[3/4]" },
];

export const LOVE_LETTER_TEXT = `
  Minha princesa!

  Você sempre quis que eu escrevesse uma carta não é mesmo? 

  Como você sabe que a minha letra e a minha criatividade com lápis e canetas não são lá aquelas coisas, decidi fazer de uma maneira um pouquinho diferente, mas com o mesmo amor e carinho de sempre.

  Nesses dois anos juntos, eu só tenho a agradecer, pois desde que você chegou na minha vida, tudo mudou, mas posso te dizer com toda certeza que foi para melhor.

  Você chegou e me fez ver de perto como a vida fica mais bonita quando temos alguém para dividi-la, ainda mais tratando-se de um serzinho tão especial e amado como você é meu amor.

  Obrigado por ser a melhor namorada que Deus poderia me dar.
  Espero poder comemorar mais muitos e muitos anos do seu lado meu bem.

  Eu te amo infinitamente!
`;