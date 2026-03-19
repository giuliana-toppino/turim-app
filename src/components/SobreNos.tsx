"use client";

import { useEffect, useRef } from "react";

const atividades = [
  {
    title: "Representação Comercial",
    desc: "Produtos agrícolas com atuação estratégica no mercado regional.",
  },
  {
    title: "Assessoria Agrícola",
    desc: "Orientação especializada para a atividade agrícola.",
  },
  {
    title: "Comércio de Cereais",
    desc: "Compra e venda de cereais com logística integrada.",
  },
  {
    title: "Transportes",
    desc: "Soluções em transporte para o agronegócio.",
  },
];

const milestones = [
  {
    year: "1994",
    text: "Fundação da Turim Insumos Agrícolas Ltda, em 18 de maio. Do sonho de um grupo de empreendedores que visualizou o ramo agrícola para a região Sudoeste do Paraná como grande linha mestra de desenvolvimento regional.",
  },
  {
    year: "1998",
    text: "Divisão de atividades e expansão da empresa. Os sócios permaneceram no ramo de Insumos Agrícolas, consolidando parcerias para alavancar negócios e expandir regiões de abrangência.",
  },
  {
    year: "2004",
    text: "Parceria e redistribuição exclusiva Bayer para todo o Sudoeste do Paraná e mais tarde o Oeste de Santa Catarina.",
  },
  {
    year: "2005",
    text: "Expansão estruturada com abertura de novas empresas e oportunidades de negócios. Assim, teve início o Grupo Turim.",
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
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    const elements = section.querySelectorAll("[data-reveal]");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="historia"
      ref={sectionRef}
      className="relative overflow-hidden bg-white"
      style={{ padding: "clamp(4rem, 8vw, 8rem) 0" }}
    >
      <div
        className="relative mx-auto w-full max-w-7xl"
        style={{
          paddingLeft: "clamp(1.5rem, 5vw, 6rem)",
          paddingRight: "clamp(1.5rem, 5vw, 6rem)",
        }}
      >
        {/* ── Section header ── */}
        <div className="mb-14 sm:mb-18 lg:mb-20">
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
            className="max-w-2xl font-display font-bold leading-[1.1] tracking-tight text-gray-900"
          >
            Uma história de{" "}
            <span className="text-verde-medio">dedicação</span> ao
            agronegócio brasileiro
          </h2>
        </div>

        {/* ── Atividades ── */}
        <div className="mb-20 sm:mb-24 lg:mb-28">
          <div
            data-reveal
            style={{ animationDelay: "200ms" }}
            className="mb-10"
          >
            <h3 className="mb-2 font-display text-xl font-semibold text-gray-900 sm:text-2xl">
              Atividades
            </h3>
            <div className="h-[2px] w-10 rounded-full bg-verde-claro" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {atividades.map((a, i) => (
              <div
                key={a.title}
                data-reveal
                style={{ animationDelay: `${280 + i * 100}ms` }}
                className="group rounded-2xl border border-gray-100 bg-gray-50/50 p-6 transition-all duration-300 hover:border-verde-medio/20 hover:bg-verde-medio/[0.03] hover:shadow-lg hover:shadow-verde-medio/5"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-verde-medio/10 text-verde-medio transition-colors duration-300 group-hover:bg-verde-medio/15">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {i === 0 && (
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                    )}
                    {i === 1 && (
                      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                    )}
                    {i === 2 && (
                      <path d="M12 2L2 7l10 5 10-5-10-5ZM2 17l10 5 10-5M2 12l10 5 10-5" />
                    )}
                    {i === 3 && (
                      <>
                        <rect x="1" y="3" width="15" height="13" rx="2" />
                        <path d="M16 8h4a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H8M2 18h18M6 18v2M14 18v2" />
                      </>
                    )}
                  </svg>
                </div>
                <h4 className="mb-1.5 font-body text-sm font-semibold text-gray-900">
                  {a.title}
                </h4>
                <p className="font-body text-[0.82rem] leading-relaxed text-gray-500">
                  {a.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Contexto Histórico ── */}
        <div className="mb-16 sm:mb-20">
          <div
            data-reveal
            style={{ animationDelay: "200ms" }}
            className="mb-6"
          >
            <h3 className="mb-2 font-display text-xl font-semibold text-gray-900 sm:text-2xl">
              Contexto Histórico
            </h3>
            <div className="h-[2px] w-10 rounded-full bg-verde-claro" />
          </div>

          {/* Origin note */}
          <p
            data-reveal
            style={{ animationDelay: "280ms", textAlign: "justify" }}
            className="mb-12 max-w-3xl font-body text-[0.95rem] leading-relaxed text-gray-500 sm:mb-14"
          >
            O nome foi uma homenagem aos antepassados dos sócios fundadores,
            vindo da Europa, especialmente Itália.
          </p>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical dotted line */}
            <div
              className="absolute bottom-0 left-[23px] top-0 hidden sm:block"
              style={{
                width: "1px",
                backgroundImage:
                  "repeating-linear-gradient(to bottom, #3E9A7A33 0px, #3E9A7A33 4px, transparent 4px, transparent 12px)",
              }}
            />

            <div className="flex flex-col gap-10 sm:gap-12">
              {milestones.map((m, i) => (
                <div
                  key={m.year}
                  data-reveal
                  style={{ animationDelay: `${320 + i * 120}ms` }}
                  className="group relative flex gap-5 sm:gap-8"
                >
                  {/* Dot marker */}
                  <div className="relative z-10 flex shrink-0 flex-col items-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-verde-medio/25 bg-white transition-colors duration-300 group-hover:border-verde-medio group-hover:bg-verde-medio/5">
                      <div className="h-2.5 w-2.5 rounded-full bg-verde-medio" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="pb-2 pt-1">
                    <span className="mb-2 block font-display text-2xl font-bold text-amarelo-claro sm:text-3xl">
                      {m.year}
                    </span>
                    <p
                      className="max-w-2xl font-body text-[0.95rem] leading-relaxed text-gray-500"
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

        {/* ── Closing ── */}
        <div data-reveal style={{ animationDelay: "200ms" }}>
          <div className="mb-8 h-px w-full bg-gradient-to-r from-gray-200 via-gray-100 to-transparent" />

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <p
              className="max-w-2xl font-body text-[0.95rem] leading-relaxed text-gray-500"
              style={{ textAlign: "justify" }}
            >
              Sua abrangência vai desde o Grande Oeste do estado de Santa
              Catarina à região Centro Oeste do Paraná.
            </p>

            <div className="shrink-0 rounded-2xl border border-verde-medio/15 bg-verde-medio/[0.03] px-8 py-6 lg:px-10">
              <p className="font-display text-lg font-semibold italic leading-snug text-gray-800 sm:text-xl">
                &ldquo;São 30 anos de história, de muito amor,
                <br className="hidden sm:block" />
                dedicação e trabalho.&rdquo;
              </p>
              <p className="mt-2 font-body text-xs font-light tracking-wide text-gray-400">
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
