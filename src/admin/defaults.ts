import type { SiteContent } from "./types";

const img = (id: number, w: number, h: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

export const DEFAULT_CONTENT: SiteContent = {
  updatedAt: new Date().toISOString(),
  brand: {
    name: "Cel",
    accent: "Fix",
    tagline: "Assistência técnica especializada em smartphones",
    logo: "",
  },
  colors: [
    { key: "ink-950", label: "Fundo profundo", value: "#071110" },
    { key: "ink-900", label: "Preto principal", value: "#0c1917" },
    { key: "ink-850", label: "Hero", value: "#10201e" },
    { key: "ink-800", label: "Painel escuro", value: "#142825" },
    { key: "lime-400", label: "Destaque", value: "#c8f169" },
    { key: "lime-500", label: "Destaque forte", value: "#b6e64f" },
    { key: "cream", label: "Seção clara", value: "#f1f1ea" },
    { key: "paper", label: "Fundo do site", value: "#fbfbf8" },
  ],
  hero: {
    badge: "Bem-vindo à CelFix",
    title: "Onde A\nExpertise Cria\nExcelência",
    subtitle:
      "Assistência técnica especializada em smartphones. Troca de tela, bateria, conector de carga e reparo de placa com peças de alta qualidade e garantia real de 12 meses.",
    cta: "Fazer Orçamento",
    rating: 4.9,
    ratingCaption: "Avaliações positivas\ndos nossos clientes",
    note: "Diagnóstico gratuito, reparo no mesmo dia e acompanhamento em tempo real pelo app.",
    experience: 12,
    experienceLabel: "Anos de experiência",
    avgTime: "40 minutos",
  },
  about: {
    badge: "Sobre Nós",
    title: "A Melhor Assistência\nTécnica Da Cidade",
    missionTitle: "Nossa Missão",
    mission:
      "Devolver seu aparelho funcionando como novo no menor tempo possível, com peças testadas, laudo técnico honesto e garantia de 12 meses em todos os serviços realizados.",
    visionTitle: "Nossa Visão",
    vision:
      "Ser a assistência técnica mais confiável do Brasil, unindo tecnologia de bancada, transparência total no orçamento e um atendimento que trata cada aparelho como se fosse o nosso.",
    cta: "Conte com a gente para manter seu aparelho rodando como no primeiro dia.",
    image: img(6754846, 900, 640),
  },
  highlights: {
    howTitle: "Como Funciona?",
    howCta: "Saiba Mais",
    howImage: img(6754839, 780, 620),
    items: [
      {
        icon: "screen",
        title: "Troca de\nTela",
        text: "Displays originais e premium instalados em até 40 minutos, com teste completo de toque.",
      },
      {
        icon: "battery",
        title: "Bateria &\nCarregamento",
        text: "Baterias com ciclo zero e reparo do conector de carga concluídos no mesmo dia.",
      },
      {
        icon: "chip",
        title: "Placa &\nSoftware",
        text: "Microssoldagem, recuperação de dados e desbloqueio com técnicos certificados.",
      },
    ],
  },
  services: {
    badge: "Nossos Serviços",
    title: "Serviços Para Deixar Seu\nCelular Como Novo",
    intro:
      "Diagnóstico gratuito em até 20 minutos, orçamento aprovado por você antes de qualquer serviço e garantia de 12 meses em peças e mão de obra.",
    cta: "Ver Todos",
    items: [
      {
        icon: "screen",
        title: "Troca de Tela",
        price: "a partir de R$ 149",
        text: "Displays OLED e Incell testados individualmente, com selagem original e calibração de toque.",
        img: img(10963256, 760, 620),
        tags: ["iPhone", "Samsung", "Xiaomi"],
      },
      {
        icon: "battery",
        title: "Troca de Bateria",
        price: "a partir de R$ 119",
        text: "Baterias novas com ciclo zero, instaladas em 30 minutos e com relatório de saúde do aparelho.",
        img: img(31862950, 760, 620),
        tags: ["Ciclo zero", "30 min"],
      },
      {
        icon: "chip",
        title: "Reparo de Placa",
        price: "sob diagnóstico",
        text: "Microssoldagem BGA, troca de CI de carga e recuperação de aparelhos que simplesmente não ligam.",
        img: img(38145576, 760, 620),
        tags: ["Microssolda", "BGA"],
      },
      {
        icon: "water",
        title: "Dano por Líquido",
        price: "a partir de R$ 189",
        text: "Limpeza ultrassônica, remoção de oxidação e recuperação de dados sempre que possível.",
        img: img(37498139, 760, 620),
        tags: ["Ultrassom", "Urgente"],
      },
      {
        icon: "unlock",
        title: "Software & Desbloqueio",
        price: "a partir de R$ 99",
        text: "Remoção de travas, atualização de firmware e recuperação do sistema preservando seus arquivos.",
        img: img(31862953, 760, 620),
        tags: ["Firmware", "Backup"],
      },
      {
        icon: "camera",
        title: "Câmera & Áudio",
        price: "a partir de R$ 129",
        text: "Substituição de módulos de câmera, alto-falante e microfone com peças testadas em bancada.",
        img: img(6754839, 760, 620),
        tags: ["Módulos", "Testado"],
      },
    ],
  },
  brands: ["Apple", "Samsung", "Xiaomi", "Motorola", "Google Pixel", "Asus", "OnePlus", "Realme"],
  process: {
    badge: "Como Funciona",
    title: "Quatro Passos Simples\nAté Seu Celular Novo",
    intro:
      "Um fluxo de atendimento pensado para você não ficar sem informação em nenhum momento — do primeiro contato até a retirada do aparelho.",
    steps: [
      {
        n: "01",
        icon: "phone",
        title: "Diagnóstico Grátis",
        text: "Você traz o aparelho ou solicita a coleta. Em até 20 minutos identificamos o defeito real.",
      },
      {
        n: "02",
        icon: "wrench",
        title: "Orçamento Transparente",
        text: "Enviamos o valor fechado pelo WhatsApp. Nada é executado sem a sua aprovação.",
      },
      {
        n: "03",
        icon: "chip",
        title: "Reparo Certificado",
        text: "Bancada com microscópio e estação de solda. Acompanhe cada etapa em tempo real.",
      },
      {
        n: "04",
        icon: "shield",
        title: "Entrega Com Garantia",
        text: "Teste final na sua frente, laudo digital e 12 meses de garantia em peça e mão de obra.",
      },
    ],
  },
  pricing: {
    badge: "Planos de Reparo",
    title: "Preço Fechado, Sem\nSurpresa No Balcão",
    intro:
      "Valores de referência para os aparelhos mais comuns. O orçamento final é confirmado após o diagnóstico gratuito — e só avança com a sua aprovação.",
    plans: [
      {
        name: "Express",
        price: "149",
        tagline: "Reparos rápidos de rotina",
        features: [
          "Diagnóstico completo grátis",
          "Troca de tela ou bateria",
          "Pronto em até 60 minutos",
          "Garantia de 6 meses",
        ],
        featured: false,
      },
      {
        name: "Completo",
        price: "289",
        tagline: "O mais escolhido pelos clientes",
        features: [
          "Tudo do plano Express",
          "Limpeza interna e vedação",
          "Reparo de conector de carga",
          "Garantia de 12 meses",
          "Coleta e entrega gratuitas",
        ],
        featured: true,
      },
      {
        name: "Avançado",
        price: "459",
        tagline: "Placa, oxidação e dados",
        features: [
          "Microssoldagem em placa",
          "Recuperação de dados",
          "Tratamento de oxidação",
          "Garantia de 12 meses",
          "Prioridade na bancada",
        ],
        featured: false,
      },
    ],
  },
  testimonials: {
    badge: "Depoimentos",
    title: "Histórias De Quem Confiou\nNo Nosso Trabalho",
    items: [
      {
        name: "Mariana Alves",
        role: "Designer · São Paulo",
        text: "Quebrei a tela do meu iPhone numa sexta e retirei no mesmo dia. Ficou impecável, cor idêntica à original, e ainda recebi o laudo digital pelo WhatsApp.",
        avatar: img(14950779, 160, 160),
      },
      {
        name: "Rafael Nogueira",
        role: "Motorista de app",
        text: "Meu celular vivia desligando sozinho. Fizeram microssoldagem no CI de carga e já são oito meses sem nenhum problema. Preço justo e diagnóstico honesto.",
        avatar: img(9271168, 160, 160),
      },
      {
        name: "Camila Ferreira",
        role: "Estudante · Campinas",
        text: "Derrubei o aparelho na piscina e achei que tinha perdido tudo. A CelFix recuperou minhas fotos e o celular voltou a funcionar perfeitamente.",
        avatar: img(35490803, 160, 160),
      },
      {
        name: "Diego Martins",
        role: "Empreendedor",
        text: "Atendo clientes o dia inteiro pelo celular. Trocaram a bateria em 30 minutos enquanto eu esperava, com garantia de um ano. Virei cliente fiel.",
        avatar: img(30269649, 160, 160),
      },
      {
        name: "Patrícia Lima",
        role: "Enfermeira · Santo André",
        text: "O que mais me impressionou foi a transparência: mandaram foto da placa, explicaram o defeito e só executaram depois da minha aprovação.",
        avatar: img(38695529, 160, 160),
      },
    ],
  },
  faq: {
    badge: "Dúvidas Frequentes",
    title: "Tudo O Que Você\nPrecisa Saber",
    intro:
      "Não encontrou sua resposta? Fale com um técnico agora mesmo — respondemos em poucos minutos, de segunda a sábado.",
    items: [
      {
        q: "Quanto tempo demora o reparo?",
        a: "A maioria dos serviços — tela, bateria e conector de carga — fica pronta em até 60 minutos. Reparos de placa e danos por líquido levam de 24 a 72 horas, dependendo da disponibilidade dos componentes.",
      },
      {
        q: "As peças utilizadas são originais?",
        a: "Trabalhamos com peças originais e com linha premium homologada. Antes de aprovar, você recebe as opções disponíveis com preço, procedência e prazo de garantia de cada uma delas.",
      },
      {
        q: "O diagnóstico é realmente gratuito?",
        a: "Sim. Analisamos o aparelho, identificamos o defeito e enviamos o orçamento sem nenhum custo. Se optar por não realizar o reparo, devolvemos o celular exatamente como chegou.",
      },
      {
        q: "Meus dados ficam seguros durante o reparo?",
        a: "Seguimos um protocolo rígido de privacidade: o aparelho é lacrado, todo acesso é registrado e nenhum arquivo é copiado. Ainda assim, recomendamos fazer backup antes de deixar o dispositivo.",
      },
      {
        q: "Vocês atendem clientes de outras cidades?",
        a: "Sim. Oferecemos coleta e entrega em toda a região metropolitana e envio assegurado por transportadora para todo o Brasil, com rastreamento em tempo real do seu reparo.",
      },
    ],
  },
  contact: {
    badge: "Fale Conosco",
    title: "Peça Seu Orçamento\nEm Menos De 1 Minuto",
    intro:
      "Conte o que aconteceu com o seu aparelho. Um técnico responde com prazo, valor e opções de peça — sem compromisso.",
    items: [
      { icon: "pin", label: "Nossa loja", value: "Av. Paulista, 1842 — Bela Vista\nSão Paulo · SP" },
      { icon: "phone", label: "WhatsApp", value: "(11) 98123-4567\nSeg a Sáb · 9h às 19h" },
      { icon: "mail", label: "E-mail", value: "contato@celfix.com.br\nRetorno em até 2h úteis" },
    ],
  },
  footer: {
    blurb:
      "Assistência técnica especializada em smartphones desde 2013. Peças testadas, técnicos certificados e garantia de 12 meses em todos os serviços.",
    columns: [
      {
        title: "Serviços",
        links: ["Troca de tela", "Bateria", "Reparo de placa", "Dano por líquido", "Software"],
      },
      {
        title: "Empresa",
        links: ["Sobre nós", "Nossa bancada", "Trabalhe conosco", "Blog técnico", "Contato"],
      },
      {
        title: "Suporte",
        links: ["Rastrear reparo", "Garantia", "Privacidade", "Termos de uso"],
      },
    ],
  },
  nav: [
    { label: "Início", href: "#inicio" },
    { label: "Sobre Nós", href: "#sobre" },
    { label: "Serviços", href: "#servicos" },
    { label: "Processo", href: "#processo" },
    { label: "Contato", href: "#contato" },
  ],
};
