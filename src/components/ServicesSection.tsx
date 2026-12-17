import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { todosServicos } from "@/data/servicos";

const ServicesSection = () => {
  return (
    <section id="servicos" className="py-24 md:py-40 scroll-mt-20 border-t border-[#443A94]/5" aria-labelledby="servicos-home-titulo">
      <div className="section-container max-w-6xl mx-auto px-6 md:px-12">

        {/* Section Header */}
        <div className="max-w-3xl mb-20 text-left md:text-center md:mx-auto">
          <span className="font-body font-bold text-[#443A94] tracking-widest uppercase text-xs md:text-sm block mb-4">
            ✦ NOSSOS SERVIÇOS
          </span>
          <h2 id="servicos-home-titulo" className="text-3xl sm:text-4xl md:text-5xl font-display font-normal text-primary leading-tight">
            Como ajudamos seu negócio a crescer
          </h2>
          <p className="font-body text-base md:text-lg text-muted-foreground mt-4 leading-relaxed font-light">
            Três serviços, e você leva só o que faz sentido para o seu momento.
          </p>
        </div>

        {/* Os 3 serviços */}
        <ul className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
          {todosServicos.map((sol) => {
            const Icon = sol.icon;
            const destaque = !!sol.principal;
            return (
              <li key={sol.id} className="flex">
                <article
                  className={`w-full p-8 rounded-2xl border shadow-sm hover:shadow-md transition-shadow duration-300 text-left flex flex-col gap-4 ${
                    destaque ? "bg-[#443A94] text-white border-[#443A94]" : "bg-white border-[#443A94]/10"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${destaque ? "bg-white/10" : "bg-secondary/10"}`}>
                      <Icon aria-hidden="true" className={`w-5 h-5 ${destaque ? "text-[#FBE929]" : "text-[#443A94]"}`} />
                    </div>
                    {destaque && (
                      <span className="font-body text-[11px] font-bold uppercase tracking-widest bg-[#FBE929] text-[#1B1B1B] px-3 py-1.5 rounded-full">
                        Serviço principal
                      </span>
                    )}
                  </div>

                  <h3 className={`text-xl font-display font-normal leading-tight ${destaque ? "text-white" : "text-primary"}`}>
                    {sol.title}
                  </h3>

                  <p className={`font-body text-sm leading-relaxed font-light ${destaque ? "text-white/90" : "text-muted-foreground"}`}>
                    {sol.short}
                  </p>

                  <Link
                    to={sol.url}
                    className={`mt-auto inline-flex items-center gap-2 min-h-[44px] font-body font-bold text-sm underline underline-offset-4 ${
                      destaque ? "text-white hover:text-[#FBE929]" : "text-primary hover:text-[#443A94]"
                    }`}
                    aria-label={`Ver detalhes de ${sol.title}`}
                  >
                    Ver detalhes <ArrowRight aria-hidden="true" size={16} />
                  </Link>
                </article>
              </li>
            );
          })}
        </ul>

        {/* CTA */}
        <div className="text-center">
          <Link
            to="/servicos"
            className="inline-flex items-center justify-center font-body font-bold text-sm bg-[#443A94] text-white hover:bg-[#2F2770] py-4 px-10 rounded-full transition-colors duration-300 shadow-md min-h-[48px]"
          >
            Conhecer os serviços ✦
          </Link>
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;
