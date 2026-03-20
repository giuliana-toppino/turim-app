"use client";

import Image from "next/image";

export default function QuemSomos() {
  return (
    <section id="sobre" className="relative overflow-hidden py-24 sm:py-32" style={{ background: "#F2F7F0" }}>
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
            <div className="mt-10 flex items-center gap-10">
              {[
                { label: "Qualidade" },
                { label: "Confiança" },
                { label: "Resultado" },
              ].map(({ label }, i) => (
                <div key={label} className="flex items-center gap-10">
                  <div className="flex items-center gap-2.5">
                    <div className="h-2 w-2 rounded-full bg-verde-medio" />
                    <span className="font-body text-sm font-semibold tracking-wide text-gray-800">
                      {label}
                    </span>
                  </div>
                  {i < 2 && <div className="h-4 w-px bg-gray-200" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
