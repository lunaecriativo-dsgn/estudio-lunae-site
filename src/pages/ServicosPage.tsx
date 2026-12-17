import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Home, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { todosServicos } from "@/data/servicos";

const passos = [
  { n: "1", titulo: "Conversa", texto: "Entendemos o seu negócio e o que você precisa agora." },
  { n: "2", titulo: "Proposta sob medida", texto: "Montamos o orçamento só com o que faz sentido para você." },
  { n: "3", titulo: "Construímos juntas", texto: "Você acompanha cada etapa e participa das decisões." },
];

const etapas = [
  { nome: "Descobrir", texto: "Conversa, briefing e diagnóstico do seu negócio." },
  { nome: "Estruturar", texto: "Estratégia, posicionamento e organização do que será criado." },
  { nome: "Criar", texto: "Desenvolvimento das peças, da identidade, do perfil ou do site." },
  { nome: "Refinar", texto: "Apresentação e rodadas de ajuste com você." },
  { nome: "Publicar", texto: "Arquivos finais, publicação e orientações de uso." },
];

const foraDoEscopo = [
  "Lojas virtuais e sistemas",
  "Tráfego pago e anúncios",
  "Captação presencial de foto e vídeo",
  "Impressão gráfica",
  "Custos de terceiros: domínio, hospedagem e ferramentas pagas",
];

const Cartao = ({ titulo, children }: { titulo: string; children: React.ReactNode }) => (
  <div className="p-6 md:p-8 bg-white rounded-2xl border border-[#443A94]/15 shadow-sm text-left">
    <h3 className="text-2xl font-display font-normal text-primary mb-2">{titulo}</h3>
    <div className="font-body text-sm md:text-base text-muted-foreground font-light leading-relaxed">{children}</div>
  </div>
);

const ServicosPage = () => {
  const servicosSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Nossos Serviços | Lunae",
    "description": "Gestão de Redes Sociais, Identidade Visual e Criação de Sites, com proposta sob medida.",
    "publisher": {
      "@type": "Organization",
      "name": "Lunae Estúdio Criativo",
      "logo": "https://lunaecriativo.com.br/logo-lunae.png"
    }
  };

  return (
    <>
      <SEO
        title="Nossos Serviços | Lunae Estúdio Criativo"
        description="Cuidamos das suas redes sociais todo mês e, quando você precisar, criamos a identidade visual e o site da sua marca. Você leva só o que faz sentido para o seu momento."
        schema={servicosSchema}
      />

      <div className="min-h-screen relative paper-bg">
        <div className="absolute inset-0 bg-background/[0.64] pointer-events-none" />

        <div className="relative z-10">
          <Header />

          <main id="main-content" className="pt-28 md:pt-36 pb-20">
            <div className="max-w-6xl mx-auto px-6">
              {/* Breadcrumbs */}
              <nav aria-label="Breadcrumb" className="mb-10 flex items-center gap-2 text-xs md:text-sm font-body text-muted-foreground">
                <Link to="/" className="hover:text-primary flex items-center gap-1 transition-colors min-h-[44px] px-1">
                  <Home size={14} aria-hidden="true" />
                  Home
                </Link>
                <ChevronRight size={12} aria-hidden="true" className="text-muted-foreground/50" />
                <span className="text-primary font-medium" aria-current="page">Serviços</span>
              </nav>

              {/* 1. Abertura */}
              <div className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-normal text-primary leading-tight mb-6">
                  Arrumamos a vitrine do seu negócio.
                </h1>
                <p className="text-lg md:text-xl font-body text-muted-foreground leading-relaxed">
                  Cuidamos das suas redes sociais todo mês e, quando você precisar, criamos a identidade visual e o site
                  da sua marca. Você leva só o que faz sentido para o seu momento.
                </p>
              </div>

              {/* 2. Os 3 serviços */}
              <section aria-label="Nossos serviços" className="mb-24">
                <ul className="grid lg:grid-cols-3 gap-8">
                  {todosServicos.map((sol) => {
                    const Icon = sol.icon;
                    const destaque = !!sol.principal;
                    return (
                      <li key={sol.id} className="flex">
                        <article
                          className={`flex flex-col justify-between w-full p-8 rounded-3xl border shadow-sm hover:shadow-md transition-shadow duration-300 text-left ${
                            destaque
                              ? "bg-[#443A94] text-white border-[#443A94]"
                              : "bg-white text-primary border-[#443A94]/15"
                          }`}
                        >
                          <div className="space-y-5">
                            <div className="flex items-start justify-between gap-3">
                              <div
                                className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                                  destaque ? "bg-white/10" : "bg-secondary/10"
                                }`}
                              >
                                <Icon aria-hidden="true" className={`w-6 h-6 ${destaque ? "text-[#FBE929]" : "text-[#443A94]"}`} />
                              </div>
                              {destaque && (
                                <span className="font-body text-xs font-bold uppercase tracking-widest bg-[#FBE929] text-[#1B1B1B] px-3 py-1.5 rounded-full">
                                  Serviço principal
                                </span>
                              )}
                            </div>
                            <h2 className={`text-2xl md:text-3xl font-display font-normal leading-tight ${destaque ? "text-white" : "text-primary"}`}>
                              {sol.title}
                            </h2>
                            <p className={`font-body text-sm md:text-base leading-relaxed font-light ${destaque ? "text-white/90" : "text-muted-foreground"}`}>
                              {sol.short}
                            </p>
                          </div>

                          <div className="pt-8">
                            <Link
                              to={sol.url}
                              className={`inline-flex items-center gap-2 font-body font-bold text-sm underline underline-offset-4 min-h-[44px] ${
                                destaque ? "text-white hover:text-[#FBE929]" : "text-primary hover:text-[#443A94]"
                              }`}
                              aria-label={`Ver detalhes de ${sol.title}`}
                            >
                              Ver detalhes <ArrowRight size={16} aria-hidden="true" />
                            </Link>
                          </div>
                        </article>
                      </li>
                    );
                  })}
                </ul>
              </section>

              {/* 3. Como funciona */}
              <section className="max-w-5xl mx-auto mb-24" aria-labelledby="como-funciona">
                <div className="text-center mb-10">
                  <h2 id="como-funciona" className="text-3xl md:text-4xl font-display font-normal text-primary">
                    Como funciona
                  </h2>
                </div>
                <ol className="grid md:grid-cols-3 gap-6">
                  {passos.map((p) => (
                    <li key={p.n} className="p-6 rounded-2xl bg-white/80 border border-[#443A94]/15 text-left">
                      <span aria-hidden="true" className="font-display text-4xl text-[#443A94] leading-none">{p.n}</span>
                      <h3 className="text-xl font-display font-normal text-primary mt-2 mb-1">{p.titulo}</h3>
                      <p className="font-body text-sm text-muted-foreground font-light leading-relaxed">{p.texto}</p>
                    </li>
                  ))}
                </ol>
              </section>

              {/* 4. Como trabalhamos: único lugar do site com processo e condições gerais */}
              <section id="como-trabalhamos" className="scroll-mt-28 mb-24 max-w-5xl mx-auto" aria-labelledby="como-trabalhamos-titulo">
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <h2 id="como-trabalhamos-titulo" className="text-3xl md:text-4xl font-display font-normal text-primary mb-3">
                    Como trabalhamos
                  </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 md:p-8 bg-white rounded-2xl border border-[#443A94]/15 shadow-sm text-left md:row-span-2">
                    <h3 className="text-2xl font-display font-normal text-primary mb-4">Processo em 5 etapas</h3>
                    <ol className="space-y-3">
                      {etapas.map((e, i) => (
                        <li key={e.nome} className="flex gap-3 font-body text-sm md:text-base text-muted-foreground font-light leading-relaxed">
                          <span aria-hidden="true" className="font-display text-xl text-[#443A94] leading-none w-5 flex-shrink-0">
                            {i + 1}
                          </span>
                          <span>
                            <strong className="font-semibold text-primary">{e.nome}.</strong> {e.texto}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <Cartao titulo="Só o que você precisa">
                    Cada proposta é montada sob medida, sem pacote fechado. Se um item já foi feito em outro serviço,
                    ele não é cobrado de novo.
                  </Cartao>
                  <Cartao titulo="Pagamento flexível">
                    Nos projetos (identidade e site), você paga à vista, com desconto, ou parcelado. A gestão de redes
                    é mensal.
                  </Cartao>
                  <Cartao titulo="Ajustes">Até 2 rodadas de ajuste por peça ou etapa.</Cartao>
                  <Cartao titulo="Fora do escopo">
                    <ul className="list-disc pl-5 space-y-1">
                      {foraDoEscopo.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </Cartao>
                </div>
              </section>

              {/* 5. CTA final */}
              <section className="bg-[#443A94] rounded-3xl p-8 md:p-16 text-white text-center shadow-lg max-w-4xl mx-auto" aria-labelledby="servicos-cta">
                <h2 id="servicos-cta" className="text-3xl md:text-4xl font-display font-normal mb-4">
                  Vamos conversar?
                </h2>
                <p className="font-body text-white/90 text-sm md:text-base max-w-2xl mx-auto mb-8 leading-relaxed font-light">
                  Conte o que você precisa agora e a gente monta uma proposta só com o que faz sentido para você.
                </p>
                <Link
                  to="/contato"
                  className="inline-flex items-center justify-center text-center min-h-[48px] font-body font-bold text-sm md:text-base bg-white text-[#443A94] hover:bg-[#FA7C9C] hover:text-[#1B1B1B] py-3 px-10 rounded-full transition-colors duration-300"
                >
                  Quero um orçamento
                </Link>
                <p className="block w-fit mx-auto font-display font-normal text-3xl md:text-5xl tracking-wide text-white/90 mt-10 origin-center cursor-default transition-transform duration-300 motion-safe:hover:scale-120 motion-reduce:transition-none">Conta com a gente!</p>
              </section>
            </div>
          </main>

          <Footer />
        </div>
      </div>
    </>
  );
};

export default ServicosPage;
