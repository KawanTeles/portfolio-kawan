/**
 * Todo o conteúdo editável do site vive aqui.
 * Troque nome, textos, links e listas abaixo — nenhum componente precisa ser tocado.
 */

export const site = {
  name: "Kawan Teles",
  initials: "KT",
  role: "Desenvolvedor Full Stack & Automações com IA",
  roleWords: ["AUTOMAÇÕES", "SISTEMAS", "INTEGRAÇÕES"],
  location: "Arapiraca, AL · Remoto",
  /** Usada só no relógio ao vivo do rodapé. */
  city: "Arapiraca",
  timezone: "America/Maceio",
  email: "kawanvictortelesdasilvasilva@gmail.com",
  whatsapp: {
    number: "5582998343617",
    display: "+55 (82) 99834-3617",
    message: "Olá! Vi seu portfólio e quero conversar sobre um projeto.",
  },
  socials: [
    // TODO: troque pelos seus links reais de GitHub e LinkedIn quando tiver.
    { label: "GitHub", href: "https://github.com/" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
    { label: "Instagram", href: "https://www.instagram.com/kawan_167m/" },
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

/**
 * Seções que existem na página mas não têm link próprio no menu (ex.: AboutManifesto,
 * BeforeAfter). Mapeiam para o link mais próximo, assim o indicador de seção ativa
 * não fica "preso" no link anterior enquanto o usuário rola por elas.
 */
export const sectionAliases: Record<string, string> = {
  "sobre-mim": "quem-sou-eu",
  transformacao: "servicos",
};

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
  /** Print real do site, em public/images/projects. Se vazio, usa o gradiente como placeholder. */
  image?: string;
  url?: string;
};

/** Projetos reais. */
export const projects: Project[] = [
  {
    slug: "espaco-zoe",
    title: "Espaço Zoe",
    category: "Clínica",
    description: "Site institucional para clínica de atendimento terapêutico multidisciplinar.",
    challenge: "A clínica atende várias especialidades, mas as famílias não tinham onde conhecer os profissionais e os atendimentos antes de marcar consulta. O agendamento dependia só de contato direto, sem um canal organizado.",
    delivery: "Entreguei o site da clínica com especialidades, profissionais e agendamento online integrado ao WhatsApp. A equipe também ganhou um painel interno para organizar agenda, pacientes e financeiro.",
    tags: ["React", "TypeScript", "TanStack Start", "Tailwind CSS", "Supabase"],
    gradient: "from-[#1a2a24] via-[#1a2028] to-[#0b0e11]",
    image: "/images/projects/espacozoe.png",
    url: "https://espacozoeoficial.com.br/",
  },
  {
    slug: "loja-kvt",
    title: "Loja KVT",
    category: "E-commerce",
    description: "Loja virtual de produtos personalizados em impressão 3D: chaveiros, miniaturas e brindes.",
    challenge: "Eu queria vender meus produtos de impressão 3D sem depender só de rede social. Faltava um lugar com catálogo organizado por categoria para o cliente montar o pedido sozinho.",
    delivery: "Criei uma loja com catálogo por categoria e carrinho de compras. O cliente monta o pedido no carrinho e finaliza direto comigo pelo WhatsApp.",
    tags: ["HTML", "CSS", "JavaScript"],
    gradient: "from-[#1c1030] via-[#1a2028] to-[#0b0e11]",
    image: "/images/projects/lojakvt.png",
    url: "https://lojaoficialkvt.netlify.app/",
  },
  {
    slug: "focus",
    title: "Focus",
    category: "Aplicativo",
    description: "Aplicativo web para organizar rotina, hábitos e acompanhar evolução pessoal.",
    challenge: "Eu vivia perdendo o fio da minha rotina entre estudo, trabalho e saúde, sem saber o que realmente estava cumprindo. Anotar tudo em agenda ou papel não dava uma visão real da semana.",
    delivery: "Construí um aplicativo onde organizo minhas tarefas fixas por categoria, dia da semana e horário. Ele registra o que eu cumpro e gera relatórios da minha evolução.",
    tags: ["React", "TypeScript", "TanStack Start", "Tailwind CSS", "PWA"],
    gradient: "from-[#201a30] via-[#1a2028] to-[#0b0e11]",
    image: "/images/projects/cronograma.png",
    url: "https://meu-cronograma-five.vercel.app/login",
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

export type HowItWorksStep = { n: string; title: string; text: string; timeframe: string };

export const howItWorks = {
  steps: [
    { n: "01", title: "Conversa inicial", text: "Você me conta o problema, eu devolvo um plano claro e um prazo realista.", timeframe: "Dia 1" },
    { n: "02", title: "Construção em ciclos", text: "Entrego partes funcionando toda semana, não só uma entrega lá no final.", timeframe: "Toda semana" },
    { n: "03", title: "Lançamento e ajuste", text: "Coloco no ar, acompanho os primeiros dias e ajusto o que for preciso.", timeframe: "Dias seguintes" },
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
  /** Passo do funil que essa mensagem representa: 1 pergunta, 2 resposta, 3 agendamento, 4 confirmação. */
  step: 1 | 2 | 3 | 4;
};

export const chatConversation: ChatMessage[] = [
  { from: "client", text: "Oi! Qual o valor do plano completo?", time: "09:14", step: 1 },
  { from: "bot", text: "Olá! 👋 O plano completo sai por R$ 297/mês e inclui todas as funções premium.", time: "09:14", step: 2 },
  { from: "client", text: "Perfeito, consigo agendar uma demonstração?", time: "09:15", step: 2 },
  { from: "bot", text: "Consigo sim! Tenho horário livre quinta às 15h ou sexta às 10h. Qual prefere?", time: "09:15", step: 3 },
  { from: "client", text: "Quinta às 15h está ótimo.", time: "09:16", step: 3 },
  { from: "bot", text: "Agendado! Demonstração confirmada para quinta-feira às 15h.", time: "09:16", step: 4 },
];

export const toastEvents = [
  { title: "Novo lead recebido", detail: "via formulário do site" },
  { title: "Agendamento confirmado", detail: "quinta-feira às 15h" },
];

export const seo = {
  title: `${site.name} — Desenvolvedor Full Stack & Automações com IA`,
  description: "Desenvolvimento full stack, automações de atendimento e soluções com IA para negócios que precisam escalar sem aumentar o time.",
};
