"use client";

import Image from "next/image";

export default function QuemSomos() {
  return (
    <section id="sobre" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div
        className="mx-auto max-w-7xl"
        style={{ paddingLeft: "clamp(1.5rem, 5vw, 5rem)", paddingRight: "clamp(1.5rem, 5vw, 5rem)" }}
      >
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-20">
          {/* Imagem do produtor */}
          <div className="relative flex shrink-0 justify-center lg:w-[42%]">
            <div className="relative">
              {/* Bloco verde sólido atrás */}
              <div
                className="absolute -bottom-6 -left-6 h-full w-full rounded-3xl shadow-lg"
                style={{ background: "linear-gradient(160deg, #14432A 0%, #1B5E3B 100%)" }}
              >
                {/* Detalhe dourado no canto inferior esquerdo */}
                <div className="absolute bottom-4 left-4 h-12 w-12 rounded-full border-2 border-amarelo-claro/50" />
                <div className="absolute bottom-7 left-7 h-5 w-5 rounded-full bg-amarelo-claro/30" />
              </div>
              {/* Pontos decorativos (superior direito) */}
              <div
                className="absolute -top-8 -right-8 h-[40%] w-[40%] opacity-15"
                style={{
                  backgroundImage: "radial-gradient(circle, #14432A 1.5px, transparent 1.5px)",
                  backgroundSize: "14px 14px",
                }}
              />
              <Image
                src="/farmer-turim.jpg"
                alt="Produtora rural parceira do Grupo Turim"
                width={500}
                height={620}
                className="relative z-10 h-auto w-full max-w-[420px] rounded-2xl object-cover shadow-xl"
              />
            </div>
          </div>

          {/* Texto */}
          <div className="lg:w-[58%]">
            <span className="font-body text-[0.7rem] font-medium uppercase tracking-[0.2em] text-verde-medio">
              Quem Somos
            </span>

            <h2
              className="mt-3 font-display text-3xl font-bold leading-[1.1] tracking-tight text-gray-900 sm:text-4xl lg:text-5xl"
            >
              Qualidade para você{" "}
              <span className="text-verde-medio">produzir acima da média</span>
            </h2>

            <div className="mt-2 h-1 w-16 rounded-full bg-verde-medio/40" />

            <p className="mt-6 font-body text-[0.95rem] leading-relaxed text-gray-600">
              O Grupo Turim tem como objetivo impulsionar o desenvolvimento do agronegócio, oferecendo
              soluções que contribuam para o aumento da produtividade e a geração de resultados
              consistentes no campo.
            </p>

            <p className="mt-4 font-body text-[0.95rem] leading-relaxed text-gray-600">
              Com atuação pautada na qualidade, confiança e proximidade com o produtor, buscamos
              entender as necessidades de cada cliente para entregar valor de forma estratégica e
              eficiente.
            </p>

            <p className="mt-4 font-body text-[0.95rem] leading-relaxed text-gray-600">
              Nosso compromisso é ser um parceiro sólido, acompanhando a evolução do setor e
              contribuindo para uma agricultura cada vez mais moderna, sustentável e de alta
              performance.
            </p>

            {/* Pilares */}
            <div className="mt-10 grid grid-cols-3 gap-5">
              {[
                { icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z", label: "Qualidade", desc: "Excelência em cada entrega" },
                { icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z", label: "Confiança", desc: "Parceria com o produtor" },
                { icon: "M13 10V3L4 14h7v7l9-11h-7z", label: "Resultado", desc: "Performance no campo" },
              ].map(({ icon, label, desc }) => (
                <div
                  key={label}
                  className="group relative rounded-xl bg-white px-5 py-5 transition-all duration-300 hover:-translate-y-1"
                  style={{
                    boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 6px 16px rgba(20,67,42,0.06)",
                    borderLeft: "3px solid #3E9A7A",
                  }}
                >
                  {/* Fundo gradiente sutil no hover */}
                  <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-br from-verde-medio/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="relative flex flex-col items-start gap-3">
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-xl transition-shadow duration-300 group-hover:shadow-md"
                      style={{
                        background: "linear-gradient(135deg, #3E9A7A 0%, #1B5E3B 100%)",
                        boxShadow: "0 2px 8px rgba(62,154,122,0.25)",
                      }}
                    >
                      <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                      </svg>
                    </div>
                    <div>
                      <span className="block font-body text-[0.85rem] font-bold text-gray-900">
                        {label}
                      </span>
                      <span className="mt-0.5 block font-body text-[0.75rem] leading-snug text-gray-400">
                        {desc}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
