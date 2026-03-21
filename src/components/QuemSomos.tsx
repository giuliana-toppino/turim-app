"use client";

import Image from "next/image";

const pilares = [
  {
    title: "Qualidade",
    desc: "Produtos e servi\u00E7os das melhores marcas do mercado",
    icon: "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z",
  },
  {
    title: "Confian\u00E7a",
    desc: "Rela\u00E7\u00E3o s\u00F3lida com clientes e fornecedores",
    icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z",
  },
  {
    title: "Resultado",
    desc: "Foco em produtividade e rentabilidade no campo",
    icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
  },
];

export default function QuemSomos() {
  return (
    <section id="sobre" className="relative overflow-hidden py-24 sm:py-32" style={{ background: "#F2F7F0" }}>
      <div
        className="mx-auto max-w-7xl"
        style={{ paddingLeft: "clamp(1.5rem, 5vw, 5rem)", paddingRight: "clamp(1.5rem, 5vw, 5rem)" }}
      >
        {/* Header */}
        <div className="mb-12">
          <div className="mb-4 flex items-center gap-3">
            <div className="h-px w-8 bg-verde-medio" />
            <span className="font-body text-[0.7rem] font-medium uppercase tracking-[0.2em] text-verde-medio">
              Quem Somos
            </span>
          </div>
          <h2 className="max-w-2xl font-display text-3xl font-bold leading-[1.1] tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Qualidade para voc&ecirc;{" "}
            <span className="text-verde-medio">produzir acima da m&eacute;dia</span>
          </h2>
          <div className="mt-3 h-1 w-16 rounded-full bg-verde-medio/40" />
        </div>

        {/* Bloco principal: imagem com texto sobreposto */}
        <div className="relative overflow-hidden rounded-3xl">
          {/* Imagem */}
          <div className="relative h-72 w-full sm:h-96 lg:h-[420px]">
            <Image
              src="/equipe-turim.webp"
              alt="Equipe do Grupo Turim"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          </div>

          {/* Texto sobre a imagem */}
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 lg:p-10">
            <div className="max-w-3xl">
              <p className="font-body text-[0.9rem] leading-relaxed text-white/80 sm:text-[0.95rem]">
                O Grupo Turim tem como objetivo impulsionar o desenvolvimento do agroneg&oacute;cio,
                oferecendo solu&ccedil;&otilde;es que contribuam para o aumento da produtividade e a
                gera&ccedil;&atilde;o de resultados consistentes no campo. Com atua&ccedil;&atilde;o pautada
                na proximidade com o produtor, buscamos entender as necessidades de cada cliente para
                entregar valor de forma estrat&eacute;gica e eficiente.
              </p>
            </div>
          </div>
        </div>

        {/* Pilares */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {pilares.map(({ title, desc, icon }) => (
            <div
              key={title}
              className="group flex items-start gap-4 rounded-2xl border border-white/80 bg-white p-5 shadow-sm transition-all duration-300 hover:border-verde-medio/20 hover:shadow-lg hover:shadow-verde-medio/5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-verde-medio/10 transition-colors duration-300 group-hover:bg-verde-medio/15">
                <svg className="h-5 w-5 text-verde-medio" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                </svg>
              </div>
              <div>
                <h3 className="font-body text-[0.88rem] font-semibold text-gray-900">{title}</h3>
                <p className="mt-1 font-body text-[0.78rem] leading-snug text-gray-400">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
