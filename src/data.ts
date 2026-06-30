import { Service, Testimonial, GalleryItem } from "./types";

export const SERVICES_DATA: Service[] = [
  {
    id: "desentupimento",
    title: "Desentupimento em Geral",
    description: "Desentupimento completo em pias, vasos, ralos, redes pluviais e esgotos com rapidez.",
    longDescription: "Desentupimento de pias, ralos, vasos sanitários e tubulações em geral. Contamos com equipes prontas para solucionar qualquer obstrução com agilidade extrema e técnicas limpas que evitam o quebra-quebra no seu imóvel.",
    icon: "Wrench",
    priceRange: "Atendimento Rápido 24h",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "fossas",
    title: "Esvaziamento de Fossas Sépticas",
    description: "Manutenção preventiva, esgotamento e limpeza profissional de fossas sépticas.",
    longDescription: "Serviço especializado de manutenção e esvaziamento de fossas sépticas residenciais, comerciais e industriais. Garantimos a destinação ecológica e regulamentada de resíduos com equipamentos de sucção de alta pressão.",
    icon: "ShieldAlert",
    priceRange: "Atendimento Rápido 24h",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "gordura",
    title: "Limpeza de Caixas de Gordura",
    description: "Limpeza completa, desobstrução profunda e manutenção periódica de caixas de gordura.",
    longDescription: "Limpeza e manutenção de caixas de gordura, realizando raspagem e desobstrução para prevenir mau cheiro, transbordamentos e a atração de pragas urbanas.",
    icon: "Layers",
    priceRange: "Atendimento Rápido 24h",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "reservatorios",
    title: "Limpeza de Reservatórios de Água",
    description: "Manutenção e limpeza de reservatórios de água com desinfecção e laudos de potabilidade.",
    longDescription: "Serviço profissional de limpeza e desinfecção de sistemas de armazenamento de água, incluindo caixas d'água de todos os tamanhos, garantindo que sua água permaneça totalmente potável e livre de impurezas.",
    icon: "Droplets",
    priceRange: "Atendimento Rápido 24h",
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "vazamentos",
    title: "Vazamentos Hidráulicos",
    description: "Manutenção em vazamentos hidráulicos em caixas de água e redes de encanamento internas.",
    longDescription: "Identificação rápida e reparação de vazamentos hidráulicos de qualquer complexidade, tanto nas caixas de água quanto em vazamentos internos nas paredes e pisos do seu imóvel.",
    icon: "GlassWater",
    priceRange: "Atendimento Rápido 24h",
    image: "https://images.unsplash.com/photo-1617155093730-a8bf47be792d?auto=format&fit=crop&w=600&q=80"
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "t1",
    name: "Carlos Eduardo Gimenes",
    role: "Síndico Predial",
    rating: 5,
    text: "Tivemos um refluxo de esgoto coletivo em pleno sábado à noite. O atendimento da DM Desentupidora foi incrível! Mandaram um caminhão de hidrojateamento em 25 minutos e resolveram o cano do subsolo de forma limpa e profissional. Recomendo fortemente para condomínios.",
    avatar: "CG",
    serviceUsed: "Redes de Esgoto / Hidrojateamento",
    date: "Aos 3 dias atrás"
  },
  {
    id: "t2",
    name: "Mariana Santos Ribeiro",
    role: "Dona de Casa",
    rating: 5,
    text: "Meus filhos jogaram brinquedo dentro do vaso sanitário e deu um desespero! Mandei mensagem no WhatsApp deles e em poucos minutos o técnico já estava a caminho. O atendimento foi super rápido e eficiente. Atendimento 10 estrelas!",
    avatar: "MR",
    serviceUsed: "Vaso Sanitário",
    date: "Há 1 semana"
  },
  {
    id: "t3",
    name: "Ricardo de Paula",
    role: "Proprietário de Restaurante",
    rating: 5,
    text: "Trabalho com agilidade máxima na cozinha e não posso ter mau cheiro. O plano recorrente de limpeza de caixa de gordura da DM Desentupidora é pontual, ágil e limpo. Eles vêm de madrugada, executam a raspagem e nos salvam da vigilância sanitária. Parabéns!",
    avatar: "RP",
    serviceUsed: "Caixa de Gordura",
    date: "Há 2 semanas"
  },
  {
    id: "t4",
    name: "Juliana Andrade",
    role: "Proprietária Residencial",
    rating: 5,
    text: "Com as chuvas fortes, meu ralo do quintal transbordou e começou a entrar água na sala. Liguei para a DM após conversar pelo chat. A vistoria grátis detectou folhas acumuladas e obstrução por terra. Resolveram tudo em 1 hora. Valor super justo e honesto.",
    avatar: "JA",
    serviceUsed: "Desentupimento de Ralo Pluvial",
    date: "Há 1 mês"
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: "g2",
    title: "Manutenção de Caixa de Gordura",
    category: "Caixa de Gordura",
    imageUrl: "https://images.unsplash.com/photo-1542013936693-8848e5744a70?auto=format&fit=crop&w=600&q=80",
    description: "Limpa e higienizada. Raspagem e aplicação de enzimas biológicas para retardar novo acúmulo de crosta."
  },
  {
    id: "g3",
    title: "Limpeza de Pia e Desobstrução Sifão",
    category: "Pias",
    imageUrl: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80",
    description: "Desobstrução de escoamento interno de pia doméstica, removendo crostas gordurosas e regulando vazão."
  },
  {
    id: "g4",
    title: "Desentupimento de Vaso Corporativo",
    category: "Vasos",
    imageUrl: "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=600&q=80",
    description: "Remoção de bloqueios severos em vaso sanitário industrial sem necessidade de interdição prolongada do banheiro."
  },
  {
    id: "g5",
    title: "Limpeza de Redes Pluviais",
    category: "Esgoto",
    imageUrl: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80",
    description: "Preparação de bueiros e redes pluviais externas de condomínio para grandes tempestades, evitando inundações de garagens."
  }
];
