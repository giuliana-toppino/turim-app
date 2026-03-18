"use client";

import { useEffect, useRef } from "react";

const milestones = [
  {
    year: "1994",
    text: "Inicialmente constituída com o nome de Turim Insumos Agrícolas Ltda, a empresa foi fundada em 18 de maio de 1994. Do sonho de um grupo de empreendedores, que visualizou o ramo agrícola para a região Sudoeste do Paraná como grande linha mestra de desenvolvimento regional.",
  },
  {
    year: "1998",
    text: "Houve uma divisão de atividades da empresa, a qual já estava em expansão. Os sócios da Turim permaneceram no ramo de Insumos Agrícolas, consolidando parcerias para alavancar negócios e expandir regiões de abrangência.",
  },
  {
    year: "2004",
    text: "Veio a parceria e a possibilidade de redistribuição exclusiva Bayer para todo o Sudoeste do Paraná e mais tarde o Oeste de Santa Catarina.",
  },
  {
    year: "2005",
    text: "Com organização e empenho, a empresa estruturou-se e iniciou sua expansão, gerando novas oportunidades de negócios e ampliação com abertura de empresas. Assim, teve início o Grupo Turim.",
  },
];

export default function SobreNos() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("anim-up");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    const elements = section.querySelectorAll("[data-reveal]");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="sobre"
      ref={sectionRef}
      className="relative overflow-hidden bg-cream"
      style={{ padding: "clamp(4rem, 8vw, 8rem) 0" }}
    >
      {/* Subtle pattern overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #1B5E3B 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Decorative accent line */}
      <div className="absolute left-0 top-0 h-[3px] w-full bg-gradient-to-r from-transparent via-verde-medio/40 to-transparent" />

      <div
        className="relative mx-auto w-full max-w-7xl"
        style={{
          paddingLeft: "clamp(1.5rem, 5vw, 6rem)",
          paddingRight: "clamp(1.5rem, 5vw, 6rem)",
        }}
      >
        {/* ── Section header ── */}
        <div className="mb-16 sm:mb-20 lg:mb-24">
          <div
            data-reveal
            style={{ animationDelay: "100ms" }}
            className="mb-4 flex items-center gap-3"
          >
            <div className="h-px w-8 bg-verde-medio" />
            <span className="font-body text-[0.7rem] font-medium uppercase tracking-[0.2em] text-verde-medio">
              Sobre Nós
            </span>
          </div>

          <h2
            data-reveal
            style={{
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              animationDelay: "200ms",
            }}
            className="max-w-2xl font-display font-bold leading-[1.1] tracking-tight text-green-deep"
          >
            Uma história de{" "}
            <span className="text-verde-medio">dedicação</span> ao
            agronegócio brasileiro
          </h2>
        </div>

        {/* ── Atividades ── */}
        <div className="mb-20 grid gap-10 sm:mb-24 lg:mb-28 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div data-reveal style={{ animationDelay: "250ms" }}>
            <h3
              className="mb-3 font-display text-xl font-semibold text-green-forest sm:text-2xl"
            >
              Atividades
            </h3>
            <div className="h-[2px] w-12 rounded-full bg-amarelo-claro" />
          </div>

          <p
            data-reveal
            style={{ animationDelay: "350ms", textAlign: "justify" }}
            className="font-body text-base leading-relaxed text-earth-brown/80 sm:text-lg"
          >
            Representação comercial de produtos agrícolas, prestação de
            serviços, atendimento a clientes, assessoria na atividade agrícola,
            comércio de cereais e transportes.
          </p>
        </div>

        {/* ── Contexto Histórico ── */}
        <div className="mb-16 sm:mb-20">
          <div
            data-reveal
            style={{ animationDelay: "200ms" }}
            className="mb-12 sm:mb-16"
          >
            <h3 className="mb-3 font-display text-xl font-semibold text-green-forest sm:text-2xl">
              Contexto Histórico
            </h3>
            <div className="h-[2px] w-12 rounded-full bg-amarelo-claro" />
          </div>

          {/* Origin story */}
          <div
            data-reveal
            style={{ animationDelay: "300ms" }}
            className="mb-14 max-w-3xl sm:mb-16"
          >
            <p
              className="mb-4 font-body leading-relaxed text-earth-brown/80"
              style={{ textAlign: "justify" }}
            >
              O nome foi uma homenagem aos antepassados dos sócios fundadores,
              vindo da Europa, especialmente Itália.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute bottom-0 left-[23px] top-0 hidden w-px bg-green-deep/10 sm:block" />

            <div className="flex flex-col gap-10 sm:gap-12">
              {milestones.map((m, i) => (
                <div
                  key={m.year}
                  data-reveal
                  style={{ animationDelay: `${350 + i * 120}ms` }}
                  className="group relative flex gap-5 sm:gap-8"
                >
                  {/* Year marker */}
                  <div className="relative z-10 flex shrink-0 flex-col items-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-verde-medio/30 bg-cream transition-colors duration-300 group-hover:border-verde-medio group-hover:bg-verde-medio/5">
                      <div className="h-2.5 w-2.5 rounded-full bg-verde-medio" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="pb-2 pt-1">
                    <span
                      className="mb-2 block font-display text-2xl font-bold text-amarelo-claro sm:text-3xl"
                      style={{ color: "#C8A415" }}
                    >
                      {m.year}
                    </span>
                    <p
                      className="max-w-2xl font-body text-[0.95rem] leading-relaxed text-earth-brown/75"
                      style={{ textAlign: "justify" }}
                    >
                      {m.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Closing statement ── */}
        <div
          data-reveal
          style={{ animationDelay: "200ms" }}
          className="relative"
        >
          <div className="mb-8 h-px w-full bg-gradient-to-r from-green-deep/10 via-green-deep/5 to-transparent" />

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div className="max-w-2xl">
              <p
                className="font-body text-base leading-relaxed text-earth-brown/75 sm:text-lg"
                style={{ textAlign: "justify" }}
              >
                Sua abrangência vai desde o Grande Oeste do estado de Santa
                Catarina à região Centro Oeste do Paraná.
              </p>
            </div>

            <div className="shrink-0 rounded-2xl border border-verde-medio/15 bg-green-deep/[0.03] px-8 py-6 lg:px-10">
              <p
                className="font-display text-lg font-semibold italic leading-snug text-green-deep sm:text-xl"
              >
                &ldquo;São 30 anos de história, de muito amor,
                <br className="hidden sm:block" />
                dedicação e trabalho.&rdquo;
              </p>
              <p className="mt-2 font-body text-xs font-light tracking-wide text-earth-brown/50">
                Fundamentada em uma relação sólida com clientes, fornecedores e
                colaboradores.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
