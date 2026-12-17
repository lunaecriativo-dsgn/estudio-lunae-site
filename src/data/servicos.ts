import { CalendarCheck, Paintbrush, Globe, type LucideIcon } from "lucide-react";

// Os 3 serviços da Lunae. Usado no menu, na home, na página de Serviços e no formulário.
// Os detalhes de cada página ficam em catalogo.ts. O site não mostra valores.

export interface Servico {
  id: string; // também é o endereço da página: /servicos/:id
  title: string;
  short: string; // frase do card
  url: string;
  icon: LucideIcon;
  faqKey: string; // aba das Dúvidas deste serviço
  principal?: boolean; // serviço principal: ganha destaque nos cards
}

const servico = (s: Omit<Servico, "url">): Servico => ({ ...s, url: `/servicos/${s.id}` });

export const gestaoRedes = servico({
  id: "gestao-de-redes",
  title: "Gestão de Redes Sociais",
  short: "Planejamos, criamos e publicamos seus conteúdos todo mês, com a cara da sua marca.",
  icon: CalendarCheck,
  faqKey: "gestao-de-redes",
  principal: true,
});

export const identidadeVisual = servico({
  id: "identidade-visual",
  title: "Identidade Visual",
  short: "Cores, logo, manual e templates para sua marca ser reconhecida em qualquer lugar.",
  icon: Paintbrush,
  faqKey: "identidade-visual",
});

export const sites = servico({
  id: "sites",
  title: "Criação de Sites",
  short: "Um site novo, do zero, ou melhorias no site que você já tem.",
  icon: Globe,
  faqKey: "sites",
});

// Ordem de exibição: a Gestão vem primeiro
export const todosServicos: Servico[] = [gestaoRedes, identidadeVisual, sites];

export const servicoPorId = (id: string): Servico | undefined => todosServicos.find((s) => s.id === id);

// Endereços dos serviços antigos → página nova. Mantido em sincronia com public/.htaccess (301).
export const redirecionamentos: Record<string, string> = {
  "instagram-estrategico": "gestao-de-redes",
  "gestao-de-leads": "gestao-de-redes",
  "gestao-de-redes-sociais": "gestao-de-redes",
  "complementos-ilustrados": "identidade-visual",
  "materiais-graficos": "identidade-visual",
  portfolio: "sites",
  "presenca-digital": "sites",
};
