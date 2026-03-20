"use client";

import Image from "next/image";

const servicos = [
  {
    title: "Fertilizantes",
    desc: "O Grupo Turim comercializa uma linha completa de fertilizantes Yara. Também temos opções de biofertilizantes e produtos especiais.",
    img: "/servico-fertilizantes.png",
  },
  {
    title: "Sementes",
    desc: "Comercializamos sementes de soja Agroeste\u00AE, Brasmax\u00AE, Dom Mario\u00AE, Nidera\u00AE, TMG\u00AE, Neogen\u00AE e demais marcas a escolha do cliente.",
    img: "/servico-sementes.png",
  },
  {
    title: "Defensivos Agr\u00EDcolas",
    desc: "Somos atacadista e distribuidores Bayer\u00AE e UPL\u00AE. Temos defensivos para as grandes culturas de ver\u00E3o e inverno.",
    img: "/servico-defensivos.png",
  },
  {
    title: "Assist\u00EAncia T\u00E9cnica",
    desc: "Assist\u00EAncia t\u00E9cnica especializada para a realidade da regi\u00E3o, com uma equipe experiente de t\u00E9cnicos e agr\u00F4nomos.",
    img: "/servico-assistencia.png",
  },
];

export default function Servicos() {
  return (
    <section id="servicos" className="relative bg-gray-50 py-24 sm:py-32">
      <div
        className="mx-auto max-w-7xl"
        style={{ paddingLeft: "clamp(1.5rem, 5vw, 5rem)", paddingRight: "clamp(1.5rem, 5vw, 5rem)" }}
      >
        {/* Header */}
        <div className="mb-16 max-w-2xl">
          <span className="font-body text-[0.7rem] font-medium uppercase tracking-[0.2em] text-verde-medio">
            Nossos Serviços
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold leading-[1.1] tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Soluções completas para o{" "}
            <span className="text-verde-medio">agronegócio</span>
          </h2>
          <div className="mt-3 h-1 w-16 rounded-full bg-verde-medio/40" />
        </div>

        {/* Grid de serviços */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {servicos.map(({ title, desc, img }) => (
            <div
              key={title}
              className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Imagem */}
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={img}
                  alt={title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>

              {/* Conteúdo */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold text-gray-900">
                  {title}
                </h3>
                <p className="mt-2 flex-1 font-body text-[0.82rem] leading-relaxed text-gray-500">
                  {desc}
                </p>
                <a
                  href="#contato"
                  className="mt-5 inline-flex items-center gap-1.5 font-body text-[0.8rem] font-semibold text-verde-medio transition-colors duration-200 hover:text-green-forest"
                >
                  Veja Mais
                  <svg className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
