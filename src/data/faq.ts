// Fonte única das Dúvidas: usada pela página /faq e pelas páginas de serviço.
// Respostas de até 3 frases, no tom Lunae. O site não mostra valores: eles vêm no orçamento.
// As condições gerais ficam em /servicos#como-trabalhamos.

export interface FaqAba {
  id: string;
  label: string;
}

export const faqAbas: FaqAba[] = [
  { id: "geral", label: "Geral" },
  { id: "pagamento", label: "Pagamento e contrato" },
  { id: "gestao-de-redes", label: "Gestão de Redes Sociais" },
  { id: "identidade-visual", label: "Identidade Visual" },
  { id: "sites", label: "Criação de Sites" },
];

export const ABA_PADRAO = "geral";

// Endereços antigos (/faq?servico=... ou /faq#...) continuam funcionando
export const abaAntiga: Record<string, string> = {
  gerais: "geral",
  contrato: "pagamento",
  site: "sites",
  "presenca-digital": "sites",
  portfolio: "sites",
  "gestao-de-redes-sociais": "gestao-de-redes",
  "instagram-estrategico": "gestao-de-redes",
  "gestao-de-leads": "gestao-de-redes",
  "complementos-ilustrados": "identidade-visual",
  "materiais-graficos": "identidade-visual",
};

export interface Faq {
  id: string;
  servico: string; // id da aba
  pergunta: string;
  resposta: string;
  link?: { to: string; rotulo: string };
}

export const faqs: Faq[] = [
  // ---------- Geral
  {
    id: "ajuda-desde-comeco",
    servico: "geral",
    pergunta: "Ainda não tenho marca, vocês ajudam desde o começo?",
    resposta:
      "Sim, esse é um dos nossos pontos de partida mais comuns. Você não precisa chegar com nada pronto: a gente entende a sua essência e constrói a identidade com você, passo a passo.",
    link: { to: "/servicos/identidade-visual", rotulo: "Ver Identidade Visual" },
  },
  {
    id: "contratar-tudo-de-uma-vez",
    servico: "geral",
    pergunta: "Preciso contratar tudo de uma vez?",
    resposta:
      "Não. Você leva só o que faz sentido para o seu momento: um, dois ou os três serviços. Cada proposta é montada sob medida, sem pacote fechado.",
    link: { to: "/servicos", rotulo: "Ver os serviços" },
  },
  {
    id: "qual-servico-ideal",
    servico: "geral",
    pergunta: "Como sei qual serviço é ideal para mim?",
    resposta:
      "No formulário, escolha “Ainda não sei qual serviço escolher” e conte um pouco sobre o seu negócio. A gente te ajuda a entender o melhor caminho.",
    link: { to: "/contato", rotulo: "Ir para o formulário" },
  },
  {
    id: "atende-apenas-mulheres",
    servico: "geral",
    pergunta: "A Lunae atende só mulheres?",
    resposta:
      "Nascemos pra apoiar o empreendedorismo feminino, mas atendemos qualquer profissional que valorize processo humano e resultado estratégico.",
  },
  {
    id: "nunca-trabalhei-com-designer",
    servico: "geral",
    pergunta: "Nunca trabalhei com designer, vou saber o que fazer?",
    resposta: "Sem problema! Explicamos tudo em linguagem simples, sem jargão, e te guiamos em cada etapa.",
  },

  // ---------- Pagamento e contrato
  {
    id: "como-funciona-orcamento",
    servico: "pagamento",
    pergunta: "Como funciona o orçamento?",
    resposta:
      "Depois do seu contato, a gente conversa e monta uma proposta só com o que você precisa. Os valores aparecem nessa proposta, que enviamos para você.",
    link: { to: "/servicos#como-trabalhamos", rotulo: "Veja como trabalhamos" },
  },
  {
    id: "formas-de-pagamento",
    servico: "pagamento",
    pergunta: "Quais são as formas de pagamento?",
    resposta:
      "Nos projetos, como identidade visual e site, você paga à vista, com desconto, ou parcelado. A gestão de redes sociais é mensal.",
  },
  {
    id: "servico-repetido",
    servico: "pagamento",
    pergunta: "Se um item já foi feito em outro serviço, pago de novo?",
    resposta:
      "Não. Se um item já foi feito em outro serviço, ele não é cobrado de novo. Cada proposta é montada só com o que você precisa.",
  },
  {
    id: "rodadas-de-ajuste",
    servico: "pagamento",
    pergunta: "Quantas rodadas de ajuste eu tenho?",
    resposta: "Até 2 rodadas de ajuste por peça ou etapa.",
  },
  {
    id: "custos-nao-inclusos",
    servico: "pagamento",
    pergunta: "O que não está incluso?",
    resposta:
      "Lojas virtuais e sistemas, tráfego pago e anúncios, captação presencial de foto e vídeo, impressão gráfica e custos de terceiros, como domínio, hospedagem e ferramentas pagas. Esses custos ficam com você, pagos direto a cada fornecedor.",
  },
  {
    // TODO: regra herdada do catálogo anterior (contrato mínimo de 3 meses). O texto de atualização
    // não a menciona. Confirmar com a Luiza se continua valendo.
    id: "gestao-quanto-tempo",
    servico: "pagamento",
    pergunta: "Por quanto tempo preciso ficar na gestão mensal?",
    resposta:
      "O contrato mínimo é de 3 meses, com renovação automática. Para encerrar, avise até 20 dias antes do fim do período.",
  },

  // ---------- Gestão de Redes Sociais
  {
    id: "gestao-voces-postam-por-mim",
    servico: "gestao-de-redes",
    pergunta: "Vocês postam por mim?",
    resposta:
      "Sim. Na gestão mensal, a gente planeja, cria e publica os seus conteúdos, com a identidade da sua marca. Você aprova o calendário do mês antes de começar.",
  },
  {
    id: "gestao-implantacao",
    servico: "gestao-de-redes",
    pergunta: "O que é a implantação e por que ela vem antes?",
    resposta:
      "É o que deixa o seu perfil pronto para a gestão: diagnóstico, bio, destaques organizados, visual do perfil e templates. Assim, os posts já nascem com direção. Tudo isso fica com você, mesmo sem a gestão.",
  },
  {
    id: "gestao-ja-tenho-identidade",
    servico: "gestao-de-redes",
    pergunta: "Já tenho identidade visual, o que muda?",
    resposta:
      "A gente aproveita o visual que você já tem e foca no perfil. Se você ainda não tem identidade visual, criamos a base visual do perfil na implantação.",
    link: { to: "/servicos/identidade-visual", rotulo: "Ver Identidade Visual" },
  },
  {
    id: "gestao-mes-de-teste",
    servico: "gestao-de-redes",
    pergunta: "Como funciona o mês de teste?",
    resposta:
      "É opcional: 30 dias para sentir a rotina antes de decidir, com uma reunião de resultados no fim.",
  },
  {
    id: "gestao-publicar-sozinha",
    servico: "gestao-de-redes",
    pergunta: "Posso só organizar o perfil e publicar sozinha?",
    resposta:
      "Pode. Na consultoria de perfil, você recebe diagnóstico, bio estratégica, destaques organizados e um calendário de conteúdo de 30 dias, para seguir com autonomia.",
  },
  {
    id: "gestao-videos",
    servico: "gestao-de-redes",
    pergunta: "Quem grava os vídeos?",
    resposta:
      "Você. Os Reels são feitos com vídeos que você grava, e a gente cuida da capa, da chamada e da legenda. A captação presencial de foto e vídeo não está inclusa.",
  },
  {
    id: "gestao-mensagens",
    servico: "gestao-de-redes",
    pergunta: "Vocês cuidam das mensagens e dos contatos?",
    resposta:
      "Se você quiser, sim: organizamos os contatos que chegam pelo Instagram ou fazemos o primeiro atendimento e encaminhamos para você. A negociação e o fechamento continuam com você.",
  },
  {
    id: "gestao-trafego-pago",
    servico: "gestao-de-redes",
    pergunta: "Vocês fazem tráfego pago?",
    resposta: "Não. Tráfego pago e anúncios ficam fora do nosso escopo.",
  },
  {
    id: "gestao-garantia-resultado",
    servico: "gestao-de-redes",
    pergunta: "Vocês garantem seguidores ou vendas?",
    resposta:
      "Não. Nosso compromisso é com constância e qualidade. Número de seguidores e vendas dependem de muitos fatores.",
  },

  // ---------- Identidade Visual
  {
    id: "identidade-so-logotipo",
    servico: "identidade-visual",
    pergunta: "Vocês criam só o logotipo?",
    resposta:
      "Você escolhe o que entra na proposta: só o logo ou a identidade completa, com estudo de cores e tipografia, elementos gráficos, manual da marca e templates.",
  },
  {
    id: "identidade-editar-materiais",
    servico: "identidade-visual",
    pergunta: "Vou conseguir editar os materiais?",
    resposta:
      "Sim. O manual da marca e os templates são editáveis no Canva, para você ter autonomia. Os arquivos finais do logo vêm prontos para digital e impressão.",
  },
  {
    id: "identidade-nao-gostei",
    servico: "identidade-visual",
    pergunta: "E se eu não gostar da primeira proposta?",
    resposta:
      "Você recebe propostas de logo e a gente refina a versão que você escolher. Você tem até 2 rodadas de ajuste.",
  },
  {
    id: "identidade-ja-tenho-marca",
    servico: "identidade-visual",
    pergunta: "Já tenho marca, vocês fazem só o que falta?",
    resposta:
      "Fazemos. Criamos templates novos, uma submarca ou peças para o dia a dia, sempre dentro da identidade que você já tem.",
  },
  {
    id: "identidade-materiais-ilustracoes",
    servico: "identidade-visual",
    pergunta: "Vocês fazem materiais gráficos e ilustrações?",
    resposta:
      "Fazemos. Criamos cartão de visita, flyer, folder, cardápio, papelaria, banner e rótulo, além de ilustrações como persona, infográfico, ícones e personagem da marca. A impressão não está inclusa: ela é paga direto à gráfica.",
  },

  // ---------- Criação de Sites
  {
    id: "sites-celular",
    servico: "sites",
    pergunta: "O site funciona no celular?",
    resposta:
      "Sim. Todo site é pensado para computador e celular, com leitura fácil e contato sempre à mão.",
  },
  {
    id: "sites-loja-virtual",
    servico: "sites",
    pergunta: "Vocês fazem loja virtual ou sistema?",
    resposta:
      "Não. Fazemos sites institucionais, landing pages e portfólios. Lojas virtuais e sistemas ficam fora do nosso escopo.",
  },
  {
    id: "sites-dominio-hospedagem",
    servico: "sites",
    pergunta: "Domínio e hospedagem estão inclusos?",
    resposta:
      "A gente orienta cada passo, e tudo fica no seu nome. Os custos de domínio, hospedagem e ferramentas pagas não estão inclusos e são pagos por você, direto ao fornecedor.",
  },
  {
    id: "sites-ja-tenho-site",
    servico: "sites",
    pergunta: "Já tenho site, vocês conseguem melhorar?",
    resposta:
      "Conseguimos. Começamos sempre pelo diagnóstico, com usabilidade, acessibilidade, velocidade e SEO. Se refazer valer mais a pena, a gente avisa.",
  },
  {
    id: "sites-suporte",
    servico: "sites",
    pergunta: "O site tem suporte depois de pronto?",
    resposta: "Sim. Um site novo inclui suporte inicial para pequenos ajustes. Para manter o site em dia, também fazemos manutenção mensal.",
  },
  {
    id: "sites-portfolio",
    servico: "sites",
    pergunta: "Vocês fazem portfólio?",
    resposta:
      "Fazemos, em site ou em documento. A gente seleciona os melhores projetos e organiza tudo para você mostrar o seu trabalho com clareza.",
  },
];
