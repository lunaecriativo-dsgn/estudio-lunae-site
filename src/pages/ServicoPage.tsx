import React from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronRight, Home, ArrowRight, Check } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import Disclosure from "@/components/Disclosure";
import { servicoPorId, gestaoRedes } from "@/data/servicos";
import { catalogo } from "@/data/catalogo";
import NotFound from "@/pages/NotFound";

const H2 = ({ id, children }: { id: string; children: React.ReactNode }) => (
  <h2 id={id} className="text-3xl md:text-4xl font-display font-normal text-primary mb-6">
    {children}
  </h2>
);

// Modelo único das 3 páginas de serviço:
// título e frase, para quem é, o que pode incluir, bloco próprio, como entregamos, CTA e dúvidas.
const ServicoPage = () => {
  const { slug } = useParams();

  const servico = slug ? servicoPorId(slug) : undefined;
  const detalhe = slug ? catalogo[slug] : undefined;
  if (!servico || !detalhe) return <NotFound />;

  const eSites = servico.id === "sites";

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${servico.title} | Lunae`,
    description: detalhe.seoDescription,
    provider: { "@type": "Organization", name: "Lunae Estúdio Criativo" },
  };

  return (
    <>
      <SEO title={detalhe.seoTitle} description={detalhe.seoDescription} schema={schema} />

      <div className="min-h-screen relative paper-bg">
        <div className="absolute inset-0 bg-background/[0.64] pointer-events-none" />

        <div className="relative z-10">
          <Header />

          <main id="main-content" className="pt-28 md:pt-36 pb-20 text-left">
            <div className="max-w-6xl mx-auto px-6">
              {/* Breadcrumbs */}
              <nav aria-label="Breadcrumb" className="mb-10 flex items-center gap-2 text-xs md:text-sm font-body text-muted-foreground">
                <Link to="/" className="hover:text-primary flex items-center gap-1 transition-colors min-h-[44px] px-1">
                  <Home size={14} aria-hidden="true" />
                  Home
                </Link>
                <ChevronRight size={12} aria-hidden="true" className="text-muted-foreground/50" />
                <Link to="/servicos" className="hover:text-primary transition-colors px-1 min-h-[44px] inline-flex items-center">
                  Serviços
                </Link>
                <ChevronRight size={12} aria-hidden="true" className="text-muted-foreground/50" />
                <span className="text-primary font-medium" aria-current="page">{servico.title}</span>
              </nav>

              {/* 1. Título e frase */}
              <section className="mb-16 max-w-4xl">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-normal text-primary leading-tight mb-6">
                  {servico.title}
                </h1>
                <p className="text-lg md:text-xl font-body text-muted-foreground leading-relaxed font-light">
                  {detalhe.frase}
                </p>
              </section>

              {/* 2. Para quem é */}
              <section className="mb-16" aria-labelledby="para-quem">
                <H2 id="para-quem">Para quem é</H2>
                <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {detalhe.paraQuem.map((situacao) => (
                    <li
                      key={situacao}
                      className="p-6 bg-white rounded-2xl border border-[#443A94]/10 shadow-sm font-body text-sm md:text-base text-primary font-medium leading-relaxed"
                    >
                      {situacao}
                    </li>
                  ))}
                </ul>
              </section>

              {/* 3. O que pode incluir */}
              <section className="mb-16" aria-labelledby="incluso">
                <H2 id="incluso">O que pode incluir</H2>

                {eSites ? (
                  <>
                    <p className="font-body text-sm md:text-base text-muted-foreground font-light leading-relaxed max-w-3xl mb-8">
                      Dois caminhos, e você escolhe o que faz sentido agora. Cada proposta leva só o que você precisa.
                    </p>
                    <div className="grid md:grid-cols-2 gap-8">
                      {detalhe.caminhos?.map((c) => (
                        <article
                          key={c.id}
                          className={`flex flex-col p-8 rounded-3xl border shadow-sm ${
                            c.destaque
                              ? "bg-[#443A94] text-white border-[#443A94]"
                              : "bg-white text-primary border-[#443A94]/15"
                          }`}
                        >
                          <h3 className={`text-2xl md:text-3xl font-display font-normal mb-2 ${c.destaque ? "text-white" : "text-primary"}`}>
                            {c.titulo}
                          </h3>
                          <p className={`font-body text-sm mb-5 ${c.destaque ? "text-white/90" : "text-muted-foreground"}`}>{c.para}</p>
                          <p className={`font-body text-xs font-bold uppercase tracking-widest mb-3 ${c.destaque ? "text-white" : "text-[#443A94]"}`}>
                            Pode incluir
                          </p>
                          <ul className="space-y-2.5 mb-8">
                            {c.itens.map((item) => (
                              <li key={item} className={`flex items-start gap-2 font-body text-sm leading-relaxed ${c.destaque ? "text-white/90" : "text-muted-foreground"}`}>
                                <Check aria-hidden="true" className={`w-4 h-4 mt-0.5 flex-shrink-0 ${c.destaque ? "text-[#FBE929]" : "text-[#443A94]"}`} />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                          <Link
                            to={`/contato?servico=${servico.id}&caminho=${c.id}`}
                            className={`mt-auto inline-flex items-center justify-center text-center min-h-[48px] font-body font-bold text-sm py-3 px-8 rounded-full transition-colors duration-300 ${
                              c.destaque
                                ? "bg-white text-[#443A94] hover:bg-[#FA7C9C] hover:text-[#1B1B1B]"
                                : "bg-[#443A94] text-white hover:bg-[#2F2770]"
                            }`}
                          >
                            Quero um orçamento
                            <span className="sr-only">: {c.titulo}</span>
                          </Link>
                        </article>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="space-y-10">
                    {detalhe.incluso.map((grupo, gi) => (
                      <div key={grupo.titulo ?? gi}>
                        {grupo.titulo && (
                          <h3 className="text-2xl font-display font-normal text-primary mb-4">{grupo.titulo}</h3>
                        )}
                        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                          {grupo.itens.map((item) => (
                            <li key={item.nome} className="p-6 bg-white rounded-2xl border border-[#443A94]/10 shadow-sm">
                              <p className="font-display font-normal text-xl text-primary mb-2">{item.nome}</p>
                              <p className="font-body text-sm text-muted-foreground font-light leading-relaxed">{item.linha}</p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    {detalhe.acordeoes.length > 0 && (
                      <div className="space-y-4 max-w-4xl">
                        {detalhe.acordeoes.map((a) => (
                          <Disclosure key={a.titulo} titulo={a.titulo} rotulo="Ver tudo o que pode entrar">
                            {a.texto && (
                              <p className="font-body text-sm md:text-base text-muted-foreground font-light leading-relaxed">{a.texto}</p>
                            )}
                            {a.itens && (
                              <ul className="space-y-2 font-body text-sm md:text-base text-muted-foreground font-light leading-relaxed list-disc pl-5">
                                {a.itens.map((i) => (
                                  <li key={i}>{i}</li>
                                ))}
                              </ul>
                            )}
                          </Disclosure>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </section>

              {/* 4. Bloco próprio do serviço */}
              {detalhe.passos && (
                <section className="mb-16" aria-labelledby="como-comeca">
                  <H2 id="como-comeca">Como começa</H2>
                  <ol className="grid md:grid-cols-3 gap-6">
                    {detalhe.passos.map((p, i) => (
                      <li key={p.titulo} className="p-6 md:p-8 bg-white rounded-3xl border border-[#443A94]/15 shadow-sm">
                        <span aria-hidden="true" className="font-display text-5xl text-[#443A94] leading-none">{i + 1}</span>
                        <h3 className="text-2xl font-display font-normal text-primary mt-2 mb-2">{p.titulo}</h3>
                        <p className="font-body text-sm text-muted-foreground font-light leading-relaxed">{p.texto}</p>
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              {detalhe.momentos && (
                <section className="mb-16" aria-labelledby="momento">
                  <H2 id="momento">Em que momento você está?</H2>
                  <div className="grid md:grid-cols-2 gap-6">
                    {detalhe.momentos.map((m) => (
                      <article key={m.titulo} className="p-6 md:p-8 bg-white rounded-3xl border border-[#443A94]/15 shadow-sm">
                        <h3 className="text-2xl font-display font-normal text-primary mb-2">{m.titulo}</h3>
                        <p className="font-body text-sm md:text-base text-muted-foreground font-light leading-relaxed">{m.texto}</p>
                      </article>
                    ))}
                  </div>
                </section>
              )}

              {servico.id === "identidade-visual" && (
                <section className="mb-16 bg-[#443A94] text-white rounded-3xl p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-5" aria-labelledby="faixa-gestao">
                  <div>
                    <h2 id="faixa-gestao" className="text-2xl md:text-3xl font-display font-normal mb-2">
                      Quer seguir com as redes?
                    </h2>
                    <p className="font-body text-sm md:text-base text-white/90 font-light leading-relaxed max-w-2xl">
                      Sua nova identidade vira a base da Gestão de Redes Sociais, e o começo fica mais simples.
                    </p>
                  </div>
                  <Link
                    to={gestaoRedes.url}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] font-body font-bold text-sm bg-white text-[#443A94] hover:bg-[#FA7C9C] hover:text-[#1B1B1B] py-3 px-8 rounded-full transition-colors duration-300 whitespace-nowrap"
                  >
                    Ver Gestão de Redes Sociais <ArrowRight aria-hidden="true" size={16} />
                  </Link>
                </section>
              )}

              {/* 5. Como entregamos */}
              <section className="mb-16" aria-labelledby="como-entregamos">
                <H2 id="como-entregamos">Como entregamos</H2>
                <ul className="space-y-2 font-body text-sm md:text-base text-muted-foreground font-light leading-relaxed list-disc pl-5 max-w-3xl">
                  {detalhe.comoEntregamos.map((linha) => (
                    <li key={linha}>{linha}</li>
                  ))}
                </ul>
                <Link
                  to="/servicos#como-trabalhamos"
                  className="inline-flex items-center min-h-[44px] mt-3 font-body font-bold text-sm text-primary underline underline-offset-4"
                >
                  Veja como trabalhamos
                </Link>
              </section>

              {/* 6. CTA */}
              <section className="mb-16 bg-[#443A94] rounded-3xl p-8 md:p-14 text-white text-center shadow-lg" aria-labelledby="cta-orcamento">
                <h2 id="cta-orcamento" className="text-3xl md:text-5xl font-display font-normal mb-4">
                  Vamos conversar?
                </h2>
                <p className="font-body text-white/90 text-sm md:text-base max-w-2xl mx-auto mb-8 leading-relaxed font-light">
                  Conte o que você precisa agora e a gente monta uma proposta só com o que faz sentido para você.
                </p>
                <Link
                  to={`/contato?servico=${servico.id}`}
                  className="inline-flex items-center justify-center text-center min-h-[48px] font-body font-bold text-sm md:text-base bg-white text-[#443A94] hover:bg-[#FA7C9C] hover:text-[#1B1B1B] py-3 px-10 rounded-full transition-colors duration-300"
                >
                  Quero um orçamento
                </Link>
                <p className="block w-fit mx-auto font-display font-normal text-3xl md:text-5xl tracking-wide text-white/90 mt-10 origin-center cursor-default transition-transform duration-300 motion-safe:hover:scale-120 motion-reduce:transition-none">Conta com a gente!</p>
              </section>

              {/* 7. Dúvidas: as perguntas e respostas ficam só na página de Dúvidas */}
              <section
                aria-labelledby="duvidas-servico"
                className="p-8 md:p-10 rounded-3xl bg-white/80 border border-[#443A94]/15 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
              >
                <div className="max-w-2xl">
                  <h2 id="duvidas-servico" className="text-2xl md:text-3xl font-display font-normal text-primary mb-2">
                    Ficou com alguma dúvida?
                  </h2>
                  <p className="font-body text-sm md:text-base text-muted-foreground font-light leading-relaxed">
                    Reunimos as perguntas e respostas sobre {servico.title} na página de Dúvidas.
                  </p>
                </div>
                <Link
                  to={`/faq?servico=${servico.faqKey}`}
                  className="inline-flex items-center justify-center gap-2 text-center min-h-[48px] font-body font-bold text-sm bg-[#443A94] text-white hover:bg-[#2F2770] py-3 px-8 rounded-full transition-colors duration-300 whitespace-nowrap"
                >
                  Ver as dúvidas <ArrowRight aria-hidden="true" size={16} />
                  <span className="sr-only"> sobre {servico.title}</span>
                </Link>
              </section>
            </div>
          </main>

          <Footer />
        </div>
      </div>
    </>
  );
};

export default ServicoPage;
