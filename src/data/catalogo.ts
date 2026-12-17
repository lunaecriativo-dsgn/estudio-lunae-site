// Conteúdo das 3 páginas de serviço. O site não mostra valores: eles aparecem só no orçamento.
// Fonte: texto de atualização do site (nov/dez 2026).

export interface ItemIncluso {
  nome: string;
  linha: string;
}

export interface GrupoIncluso {
  titulo?: string;
  itens: ItemIncluso[];
}

export interface Acordeao {
  titulo: string;
  texto?: string;
  itens?: string[];
}

export interface Caminho {
  id: string; // vai na URL do formulário: &caminho=
  titulo: string;
  para: string;
  itens: string[];
  destaque?: boolean;
}

export interface Passo {
  titulo: string;
  texto: string;
}

export interface Momento {
  titulo: string;
  texto: string;
}

export interface DetalheServico {
  seoTitle: string;
  seoDescription: string;
  frase: string;
  paraQuem: string[];
  incluso: GrupoIncluso[]; // vazio em Criação de Sites: lá os subserviços ficam nos dois caminhos
  acordeoes: Acordeao[];
  comoEntregamos: string[];
  // Bloco próprio de cada serviço
  passos?: Passo[]; // Gestão: como começa
  momentos?: Momento[]; // Identidade Visual: está começando / já tem marca
  caminhos?: Caminho[]; // Sites: do zero / melhoria
}

export const catalogo: Record<string, DetalheServico> = {
  "gestao-de-redes": {
    seoTitle: "Gestão de Redes Sociais | Lunae Estúdio Criativo",
    seoDescription:
      "Você cuida do seu negócio. A gente mantém sua vitrine organizada, bonita e ativa todo mês, com conteúdo que mostra o valor do seu trabalho.",
    frase:
      "Você cuida do seu negócio. A gente mantém sua vitrine organizada, bonita e ativa todo mês, com conteúdo que mostra o valor do seu trabalho.",
    paraQuem: [
      "Você já vende e quer que mais pessoas vejam o seu trabalho.",
      "Falta tempo para planejar, criar e postar com constância.",
      "O perfil não reflete a qualidade do que você entrega.",
      "Sua equipe precisa de contatos organizados e respondidos rápido.",
    ],
    incluso: [
      {
        itens: [
          { nome: "Planejamento", linha: "Calendário do mês com temas e objetivos, aprovado por você antes de começar." },
          { nome: "Posts e carrosséis", linha: "Criados com a identidade da sua marca." },
          { nome: "Reels", linha: "A partir dos seus vídeos, com capa, chamada e legenda." },
          { nome: "Stories", linha: "Para manter presença no dia a dia, com repostagens." },
          { nome: "Legendas e agendamento", linha: "Tudo publicado no horário certo." },
          { nome: "Relatório mensal", linha: "O que funcionou e os próximos passos." },
          {
            nome: "Mensagens e contatos (opcional)",
            linha: "Organizamos os contatos que chegam pelo Instagram ou fazemos o primeiro atendimento e encaminhamos para você.",
          },
        ],
      },
    ],
    acordeoes: [
      {
        titulo: "Prefere publicar sozinha?",
        texto:
          "Consultoria de perfil, com diagnóstico, bio estratégica, organização dos destaques e calendário de conteúdo de 30 dias, para você seguir com autonomia.",
      },
      {
        titulo: "Precisa de algo a mais no mês?",
        texto: "Posts e carrosséis extras, edição completa de vídeos e carrossel ilustrado.",
      },
    ],
    passos: [
      {
        titulo: "Implantação",
        texto:
          "Deixamos o perfil pronto para a gestão: diagnóstico, bio, destaques organizados, visual do perfil e templates. Tudo isso fica com você. Se você ainda não tem identidade visual, criamos a base visual do perfil nessa etapa.",
      },
      {
        titulo: "Mês de teste (opcional)",
        texto: "30 dias para sentir a rotina antes de decidir, com uma reunião de resultados no fim.",
      },
      {
        titulo: "Gestão mensal",
        texto: "Conteúdo planejado, criado e publicado todo mês.",
      },
    ],
    comoEntregamos: [
      "O volume de conteúdo é definido com você e revisto depois do primeiro mês.",
      "Os Reels são feitos com vídeos que você grava.",
      "Anúncios pagos não estão incluídos.",
    ],
  },

  "identidade-visual": {
    seoTitle: "Identidade Visual | Lunae Estúdio Criativo",
    seoDescription:
      "Uma marca com a sua cara, pronta para usar no Instagram, no site e no papel. Criamos juntas o visual que mostra quem você é.",
    frase:
      "Uma marca com a sua cara, pronta para usar no Instagram, no site e no papel. Criamos juntas o visual que mostra quem você é.",
    // TODO: o texto de atualização não trouxe as situações de "Para quem é" da Identidade Visual.
    // As quatro abaixo foram escritas a partir do serviço. Validar com a Luiza e a Nayla.
    paraQuem: [
      "Você está começando e ainda não tem uma marca.",
      "Sua marca existe, mas cada peça parece de um lugar diferente.",
      "Você quer se apresentar com mais segurança e consistência.",
      "Sua marca precisa de templates e peças novas para o dia a dia.",
    ],
    incluso: [
      {
        titulo: "Base da marca",
        itens: [
          { nome: "Estudo de cores e tipografia", linha: "Pesquisa visual para definir a paleta e as fontes da marca." },
          { nome: "Logotipo", linha: "Propostas e refinamento da versão que você escolher." },
          { nome: "Elementos gráficos", linha: "Ícones, padrões e formas que completam a identidade." },
          { nome: "Manual da marca", linha: "Guia editável no Canva, com cores, fontes e exemplos de uso." },
        ],
      },
      {
        titulo: "Marca nas redes",
        itens: [
          { nome: "Templates", linha: "Modelos editáveis no Canva para feed e stories." },
          { nome: "Capas de destaques", linha: "Capas alinhadas à identidade da sua marca." },
          { nome: "Templates novos e artes prontas", linha: "Para quando você precisar de peças novas dentro da identidade." },
        ],
      },
    ],
    acordeoes: [
      {
        titulo: "Também fazemos",
        itens: [
          "Submarcas",
          "Materiais gráficos: cartão de visita, flyer, folder, cardápio, papelaria, banner e rótulo (sem impressão)",
          "Ilustrações: persona, infográfico, ícones, ilustrações para site e personagem da marca",
          "Portfólio em documento",
        ],
      },
    ],
    momentos: [
      {
        titulo: "Está começando?",
        texto: "Criamos a marca do zero, a partir da sua história, do seu público e das suas referências.",
      },
      {
        titulo: "Já tem marca?",
        texto: "Criamos só o que falta: templates novos, uma submarca ou peças para o dia a dia.",
      },
    ],
    comoEntregamos: [
      "Arquivos finais para digital e impressão.",
      "Manual e templates editáveis no Canva, para você ter autonomia.",
      "Até 2 rodadas de ajuste.",
      "Prazo combinado na proposta.",
    ],
  },

  sites: {
    seoTitle: "Criação de Sites | Lunae Estúdio Criativo",
    seoDescription:
      "Um site que mostra rápido quem você é, o que oferece e como falar com você, no computador e no celular. Site novo, do zero, ou melhorias no que você já tem.",
    frase:
      "Um site que mostra rápido quem você é, o que oferece e como falar com você, no computador e no celular.",
    paraQuem: [
      "Você depende só do Instagram e quer um endereço próprio.",
      "Quer passar mais confiança com um site da sua marca.",
      "Precisa de um portfólio para mostrar seus trabalhos.",
      "Tem um site lento ou confuso, que não gera contatos.",
    ],
    incluso: [],
    acordeoes: [],
    caminhos: [
      {
        id: "do-zero",
        titulo: "Site do zero",
        para: "Para quem ainda não tem site ou quer começar de novo.",
        itens: [
          "Estudo e estrutura das páginas, pensadas para o seu público",
          "Layout para computador e celular",
          "Desenvolvimento e publicação",
          "SEO básico, para ser encontrada no Google",
          "Orientação de domínio e hospedagem",
          "Suporte inicial para pequenos ajustes",
        ],
      },
      {
        id: "melhoria",
        titulo: "Melhoria do seu site",
        para: "Para quem já tem site e quer que ele funcione melhor.",
        destaque: true,
        itens: [
          "Diagnóstico de usabilidade, acessibilidade, velocidade e SEO",
          "Plano de melhorias, por ordem de impacto",
          "Páginas e textos reorganizados para facilitar o contato",
          "Páginas novas ou landing pages para campanhas",
          "Manutenção mensal",
        ],
      },
    ],
    comoEntregamos: [
      "Fazemos sites institucionais, landing pages e portfólios (em site ou em documento), sem loja virtual nem sistemas.",
      "Domínio e hospedagem ficam no seu nome, e orientamos cada passo.",
      "Na melhoria, começamos sempre pelo diagnóstico. Se refazer valer mais a pena, a gente avisa.",
    ],
  },
};
