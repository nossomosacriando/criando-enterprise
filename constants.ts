
import { Product, NavItem } from './types';
import { ASSETS } from './assets/index';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'quem-somos', label: 'Quem Somos' },
  { id: 'produtos', label: 'Produtos' },
];

/** Breakpoint lg do Tailwind: a partir dele o carrossel usa imagens em paisagem */
export const WIDE_SCREEN_QUERY = '(min-width: 1024px)';

export const PRODUCTS: Product[] = [
  {
    id: 'o-leitor',
    name: 'O Leitor - Mangá, novel e mais',
    description: 'Cansado de perder suas leituras ou de um milhão de abas abertas? O Leitor é o agregador perfeito para fãs de histórias em quadrinhos, novels e mangás. Agrupe todos os seus links em um único local e desfrute de uma experiência de leitura otimizada!',
    images: ASSETS.products.oLeitor.portrait,
    wideImages: ASSETS.products.oLeitor.landscape,
    playStore: 'https://play.google.com/store/apps/details?id=com.criando.oleitor&hl=pt_BR',
    policyPage: 'politica-o-leitor'
  },
  {
    id: 'harvest-word',
    name: 'Harvest Words: Inglês Jogando',
    description: 'Você acaba de se mudar para a charmosa vila de Bloom town, em um país completamente novo — com uma língua totalmente diferente. Depois de herdar a antiga fazenda do seu avô, você chega cheio de sonhos e desafios pela frente: cuidar da terra, conhecer os vizinhos e aprender a se comunicar nesse novo idioma!',
    images: ASSETS.products.harvestWords,
    appStore: 'https://apps.apple.com/br/app/harvest-words-ingl%C3%AAs-jogando/id6755827485',
    playStore: 'https://play.google.com/store/apps/details?id=com.nomerge.englishappgame',
    coCreatorLink: 'https://inativestudio.com',
    policyPage: 'politica-harvest-words'
  },
  {
    id: 'lime-verso',
    name: 'LimeVerso: O Universo dos Slimes',
    description: 'Adote um slime que fala, sente e evolui com você. No LimeVerso, seu Lime conversa por voz, atende quando você chama pelo nome e tem humor, fome e energia próprios. Explore quatro mundos 3D — Playground, Campo, Cidade Prude e Cidade Lazar —, divirta-se em sete minijogos como Pescaria, Pula-Carros e Super Velha, e acompanhe a evolução de Bebê a Ultra. Ganhe Essência brincando, visite a loja e monte o visual com chapéus, óculos, pets e até um carro voador. Um bichinho virtual de nova geração para todas as idades.',
    images: ASSETS.products.limeVerso,
    comingSoon: true
  }
];
