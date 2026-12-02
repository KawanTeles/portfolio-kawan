/**
 * Todo o conteúdo editável do site vive aqui.
 * Troque nome, textos, links e listas abaixo — nenhum componente precisa ser tocado.
 */

export const site = {
  name: "Kawan Silva",
  initials: "KS",
  role: "Desenvolvedor Full Stack & Automações com IA",
  roleWords: ["AUTOMAÇÕES", "SISTEMAS", "INTEGRAÇÕES"],
  location: "Brasil · Remoto",
  /** Usada só no relógio ao vivo do rodapé. Troque se eu morar em outro lugar. */
  city: "São Paulo",
  timezone: "America/Sao_Paulo",
  email: "kawanvictortelesdasilvasilva@gmail.com",
  whatsapp: {
    number: "5500000000000",
    display: "+55 (00) 00000-0000",
    message: "Olá! Vi seu portfólio e quero conversar sobre um projeto.",
  },
  socials: [
    { label: "GitHub", href: "https://github.com/" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
    { label: "Instagram", href: "https://instagram.com/" },
  ],
};

export const nav = [
  { id: "hero", label: "Início" },
  { id: "quem-sou-eu", label: "Sobre" },
  { id: "como-funciona", label: "Como funciona" },
  { id: "projetos", label: "Projetos" },
  { id: "atendimento", label: "Automação" },
  { id: "servicos", label: "Serviços" },
  { id: "faq", label: "FAQ" },
  { id: "contato", label: "Contato" },
];

/** Seção "Quem sou eu": card de apresentação com foto. */
export const aboutIntro = {
  paragraph:
    "Sou desenvolvedor full stack e toco cada projeto sozinho, do primeiro print ao último ajuste. Gosto de decisão rápida e de ver o sistema rodando cedo, não só lá no final.",
  tags: ["Next.js", "Automação com IA", "Produtos sob medida"],
  status: "Disponível para novos projetos",
};

/** Seção "Sobre mim": título de uma linha (com uma palavra em destaque) + o antigo parágrafo-manifesto. */
export const aboutManifesto = {
  titleBefore: "Desenvolvimento orientado a ",
  titleHighlight: "resultado",
  titleAfter: ", não a tecnologia pela tecnologia",
  text: "Eu construo sistemas que trabalham enquanto você dorme. Cada automação é uma linha de produção silenciosa: recebe o pedido, processa, decide, entrega. Nada de retrabalho manual, nada de planilha perdida. Código robusto, testado e pensado para durar — a diferença entre um site bonito e uma operação que realmente funciona está nos detalhes que ninguém vê.",
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  challenge: string;
  delivery: string;
  tags: string[];
  gradient: string;
};

export const projects: Project[] = [
  {
    slug: "atendimento-ia",
    title: "Atendimento Automático com IA",
    category: "Automação",
    description: "Bot de WhatsApp com IA para qualificação de leads e agendamento automático.",
    challenge: "Equipe perdia horas respondendo as mesmas perguntas e esquecia de dar retorno a leads frios.",
    delivery: "Fluxo de atendimento 24/7 com IA, integração de agenda e CRM, reduzindo tempo de resposta de horas para segundos.",
    tags: ["Next.js", "OpenAI API", "WhatsApp API", "n8n"],
    gradient: "from-[#2a1608] via-[#1a2028] to-[#0b0e11]",
  },
  {
    slug: "painel-operacional",
    title: "Painel Operacional em Tempo Real",
    category: "Dashboard",
    description: "Dashboard de métricas operacionais com atualização em tempo real para equipe de logística.",
    challenge: "Dados espalhados em planilhas diferentes, decisões tomadas com informação defasada em até 1 dia.",
    delivery: "Painel único com dados em tempo real, alertas automáticos e exportação de relatórios.",
    tags: ["React", "Node.js", "PostgreSQL", "WebSockets"],
    gradient: "from-[#0d1f2e] via-[#1a2028] to-[#0b0e11]",
  },
  {
    slug: "e-commerce-headless",
    title: "E-commerce Headless de Alta Performance",
    category: "E-commerce",
    description: "Loja virtual headless com carregamento abaixo de 1s e integração de pagamentos.",
    challenge: "Plataforma antiga lenta, carrinho abandonado alto e checkout confuso.",
    delivery: "Nova loja Next.js com SSR, checkout simplificado e +32% de conversão no primeiro mês.",
    tags: ["Next.js", "Stripe", "Tailwind CSS", "Vercel"],
    gradient: "from-[#261409] via-[#1a2028] to-[#0b0e11]",
  },
  {
    slug: "integracao-erp",
    title: "Integração de ERP com Automação de Estoque",
    category: "Integração",
    description: "Pipeline de sincronização automática entre ERP, e-commerce e marketplace.",
    challenge: "Estoque divergente entre canais causava vendas de produtos sem disponibilidade.",
    delivery: "Sincronização automática a cada 5 minutos entre todos os canais, zero divergência de estoque.",
    tags: ["Python", "APIs REST", "Docker", "AWS"],
    gradient: "from-[#0f1a2e] via-[#1a2028] to-[#0b0e11]",
  },
];

export const beforeAfter = {
  before: [
    "Respostas manuais e demoradas no WhatsApp",
    "Planilhas desatualizadas e retrabalho",
    "Processos repetitivos consumindo horas do time",
    "Decisões tomadas sem dados confiáveis",
    "Site lento e pouco confiável",
  ],
  after: [
    "Atendimento automático 24/7 com IA",
    "Dados centralizados e sempre atualizados",
    "Tarefas repetitivas 100% automatizadas",
    "Painéis com métricas em tempo real",
    "Aplicações rápidas, estáveis e escaláveis",
  ],
};

export type ServiceIcon = "presenca" | "automacao" | "sistemas";

export type Service = {
  n: string;
  icon: ServiceIcon;
  title: string;
  /** A dor do cliente, em 1 frase concreta. */
  pain: string;
  /** O que eu faço, em primeira pessoa. */
  solution: string;
  /** Exatamente 3 itens do que a pessoa recebe. */
  deliverables: [string, string, string];
  idealFor: string;
  cta: string;
  waText: string;
};

export const services: Service[] = [
  {
    n: "01",
    icon: "presenca",
    title: "Presença digital e conversão",
    pain: "Cliente que não te acha no Google, ou acha e desconfia porque o site parece abandonado, fecha com o concorrente que apareceu primeiro.",
    solution: "Monto um site rápido, com a cara do seu negócio, pensado para a pessoa entender em poucos segundos o que você faz e já saber como te chamar.",
    deliverables: [
      "Site no ar com domínio próprio",
      "Botão de WhatsApp com mensagem pronta",
      "Página preparada para aparecer no Google",
    ],
    idealFor: "Ideal para quem vive de indicação e Instagram e ainda não tem uma casa própria na internet.",
    cta: "Solicitar orçamento →",
    waText: "Oi! Vi o serviço de Presença digital no seu site e quero um orçamento.",
  },
  {
    n: "02",
    icon: "automacao",
    title: "Automação, chatbots e CRM",
    pain: "Cliente que manda mensagem de noite e só recebe resposta no dia seguinte já comprou do concorrente que respondeu na hora.",
    solution: "Monto um atendimento automático que qualifica quem chama, responde o básico sozinho e só te aciona quando realmente precisa de você.",
    deliverables: [
      "Atendimento automático no WhatsApp",
      "Conversas organizadas num painel só seu",
      "Aviso automático quando um lead esfria",
    ],
    idealFor: "Ideal para quem perde venda porque não dá conta de responder todo mundo na hora.",
    cta: "Solicitar orçamento →",
    waText: "Oi! Vi o serviço de Automação no seu site e quero um orçamento.",
  },
  {
    n: "03",
    icon: "sistemas",
    title: "Sistemas sob medida",
    pain: "Negócio que fecha o caixa numa planilha e só descobre o erro no fim do mês não consegue crescer com segurança.",
    solution: "Construo o painel, a agenda ou o financeiro do seu jeito, sem te obrigar a encaixar o seu processo num sistema pronto que não combina com ele.",
    deliverables: [
      "Painel com os números que importam pra você",
      "Agenda ou financeiro sob medida",
      "Treinamento rápido para usar sozinho",
    ],
    idealFor: "Ideal para quem já tentou sistema pronto e não encaixou no jeito que o negócio funciona.",
    cta: "Solicitar orçamento →",
    waText: "Oi! Vi o serviço de Sistemas sob medida no seu site e quero um orçamento.",
  },
];

export type HowItWorksStep = { n: string; title: string; text: string };

export const howItWorks = {
  steps: [
    { n: "01", title: "Conversa inicial", text: "Você me conta o problema, eu devolvo um plano claro e um prazo realista." },
    { n: "02", title: "Construção em ciclos", text: "Entrego partes funcionando toda semana, não só uma entrega lá no final." },
    { n: "03", title: "Lançamento e ajuste", text: "Coloco no ar, acompanho os primeiros dias e ajusto o que for preciso." },
  ] as HowItWorksStep[],
  cta: "Iniciar conversa agora",
  waText: "Oi! Vi o \"Como funciona\" no seu site e quero começar uma conversa.",
};

export type FaqItem = { question: string; answer: string };

export const faq: FaqItem[] = [
  {
    question: "Quanto tempo leva para desenvolver um projeto?",
    answer: "Depende do escopo. Uma automação simples pode ficar pronta em 1-2 semanas; um sistema completo leva de 4 a 10 semanas. No diagnóstico inicial eu te passo um prazo realista.",
  },
  {
    question: "Você atende empresas de qualquer tamanho?",
    answer: "Sim. Trabalho desde autônomos e pequenos negócios até empresas com operações mais complexas, adaptando a solução ao orçamento e à necessidade real.",
  },
  {
    question: "Como funciona o suporte depois da entrega?",
    answer: "Todo projeto sai com um período de garantia para ajustes. Depois disso, ofereço planos de manutenção e evolução contínua, sob demanda ou mensais.",
  },
  {
    question: "Preciso entender de tecnologia para conversar com você?",
    answer: "Não. Traduzo tudo para linguagem de negócio: o que o sistema resolve, o que ele custa e o que ele entrega — sem jargão técnico desnecessário.",
  },
  {
    question: "Você assina contrato e NDA?",
    answer: "Sim, trabalho com contrato formal e assino acordos de confidencialidade (NDA) sempre que o projeto exigir.",
  },
];

export type ChatMessage = {
  from: "client" | "bot";
  text: string;
  time: string;
};

export const chatConversation: ChatMessage[] = [
  { from: "client", text: "Oi! Qual o valor do plano completo?", time: "09:14" },
  { from: "bot", text: "Olá! 👋 O plano completo sai por R$ 297/mês e inclui todas as funções premium.", time: "09:14" },
  { from: "client", text: "Perfeito, consigo agendar uma demonstração?", time: "09:15" },
  { from: "bot", text: "Consigo sim! Tenho horário livre quinta às 15h ou sexta às 10h. Qual prefere?", time: "09:15" },
  { from: "client", text: "Quinta às 15h está ótimo.", time: "09:16" },
  { from: "bot", text: "Agendado! ✅ Você vai receber a confirmação por aqui 10 minutos antes.", time: "09:16" },
];

export const toastEvents = [
  { title: "Novo lead recebido", detail: "via formulário do site" },
  { title: "Agendamento confirmado", detail: "quinta-feira às 15h" },
];

export const seo = {
  title: `${site.name} — Desenvolvedor Full Stack & Automações com IA`,
  description: "Desenvolvimento full stack, automações de atendimento e soluções com IA para negócios que precisam escalar sem aumentar o time.",
};
