"use client";

import Image from "next/image";

const pilares = [
  {
    title: "Diagnóstico antes da venda",
    desc: "Cada recomendação nasce de análise real — baseada em diagnóstico e no resultado do produtor.",
    icon: "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z",
  },
  {
    title: "Presença constante no campo",
    desc: "Visitas a cada 10 dias. Disponível em fins de semana, feriados e madrugadas. Porque a lavoura exige.",
    icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z",
  },
  {
    title: "Histórico que orienta cada decisão",
    desc: "Cada área tem seu registro. Cada safra alimenta a próxima decisão com segurança.",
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
            Mais que fornecedores.{" "}
            <span className="text-verde-medio">Parceiros de safra.</span>
          </h2>
          <div className="mt-3 h-1 w-16 rounded-full bg-verde-medio/40" />
        </div>

        {/* Bloco principal: imagem + texto lado a lado */}
        <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
          <div className="flex flex-col lg:flex-row">
            {/* Imagem */}
            <div className="relative h-72 w-full shrink-0 sm:h-96 lg:h-auto lg:w-[50%]">
              <Image
                src="/equipe.webp"
                alt="Equipe do Grupo Turim"
                fill
                className="object-cover"
              />
            </div>
            {/* Texto */}
            <div className="flex flex-col justify-center p-8 lg:p-12">
              <p className="font-body text-[0.9rem] leading-relaxed text-gray-600 sm:text-[0.95rem]">
                Desde 1994, o Grupo Turim atua no Sudoeste do Paraná e Oeste de Santa Catarina com um modelo diferente: primeiro o diagnóstico, depois a recomendação. Primeiro o resultado do produtor, depois qualquer interesse comercial.
              </p>
              <p className="mt-4 font-body text-[0.9rem] leading-relaxed text-gray-600 sm:text-[0.95rem]">
                São {new Date().getFullYear() - 1994} anos de visitas regulares, histórico acumulado de área por área, e uma equipe de agrônomos que conhece a terra dos nossos clientes tão bem quanto eles mesmos.
              </p>
              <p className="mt-4 font-body text-[0.9rem] font-semibold leading-relaxed text-verde-medio sm:text-[0.95rem]">
                Aqui, ninguém decide sozinho.
              </p>
            </div>
          </div>
        </div>

        {/* Pilares */}
        <div className="mt-6 grid gap-4 grid-cols-1 sm:grid-cols-3">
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
