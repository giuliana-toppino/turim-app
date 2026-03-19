"use client";

import Image from "next/image";

export default function QuemSomos() {
  return (
    <section id="sobre" className="relative overflow-hidden bg-white py-24 sm:py-32">
      {/* Marca d'água de planta - SVG decorativo */}
      <svg
        className="pointer-events-none absolute -right-32 top-0 h-[800px] w-[800px] opacity-[0.04]"
        viewBox="0 0 800 800"
        fill="none"
        aria-hidden="true"
      >
        {/* Caule principal */}
        <path
          d="M400 750 C400 600, 390 500, 400 350 C410 200, 400 100, 400 50"
          stroke="#1B5E3B"
          strokeWidth="4"
          fill="none"
        />
        {/* Folha direita grande */}
        <path
          d="M400 350 C450 320, 550 280, 600 200 C550 260, 460 300, 400 350Z"
          fill="#1B5E3B"
        />
        <path
          d="M400 350 C440 330, 530 290, 580 220"
          stroke="#1B5E3B"
          strokeWidth="1.5"
          fill="none"
        />
        {/* Folha esquerda grande */}
        <path
          d="M400 450 C350 420, 250 380, 200 300 C250 360, 340 400, 400 450Z"
          fill="#1B5E3B"
        />
        <path
          d="M400 450 C360 430, 270 390, 220 320"
          stroke="#1B5E3B"
          strokeWidth="1.5"
          fill="none"
        />
        {/* Folha direita menor */}
        <path
          d="M400 550 C430 530, 500 500, 540 440 C500 480, 440 510, 400 550Z"
          fill="#1B5E3B"
        />
        {/* Folha esquerda menor */}
        <path
          d="M400 250 C370 230, 300 200, 260 140 C300 180, 360 210, 400 250Z"
          fill="#1B5E3B"
        />
        {/* Folha direita alta */}
        <path
          d="M400 200 C440 170, 520 120, 560 60 C510 110, 440 160, 400 200Z"
          fill="#1B5E3B"
        />
        {/* Folha esquerda baixa */}
        <path
          d="M400 620 C360 600, 280 560, 240 500 C280 540, 350 580, 400 620Z"
          fill="#1B5E3B"
        />
      </svg>

      {/* Segunda planta no canto esquerdo inferior */}
      <svg
        className="pointer-events-none absolute -left-20 bottom-0 h-[600px] w-[600px] opacity-[0.03] rotate-12"
        viewBox="0 0 800 800"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M400 750 C400 600, 410 500, 400 300"
          stroke="#1B5E3B"
          strokeWidth="4"
          fill="none"
        />
        <path
          d="M400 400 C450 370, 540 330, 580 260 C530 310, 450 360, 400 400Z"
          fill="#1B5E3B"
        />
        <path
          d="M400 500 C350 470, 260 430, 220 360 C260 410, 340 460, 400 500Z"
          fill="#1B5E3B"
        />
        <path
          d="M400 320 C360 290, 290 250, 250 180 C290 230, 350 270, 400 320Z"
          fill="#1B5E3B"
        />
      </svg>

      <div
        className="mx-auto max-w-7xl"
        style={{ paddingLeft: "clamp(1.5rem, 5vw, 5rem)", paddingRight: "clamp(1.5rem, 5vw, 5rem)" }}
      >
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-20">
          {/* Imagem do produtor */}
          <div className="relative flex shrink-0 justify-center lg:w-[42%]">
            <div className="relative">
              {/* Moldura decorativa atrás */}
              <div className="absolute -bottom-4 -right-4 h-full w-full rounded-2xl border-2 border-verde-medio/20" />
              <Image
                src="/farmer-turim.png"
                alt="Produtor rural parceiro do Grupo Turim"
                width={500}
                height={620}
                className="relative z-10 h-auto w-full max-w-[420px] rounded-2xl object-cover"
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
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z", label: "Qualidade" },
                { icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z", label: "Confiança" },
                { icon: "M13 10V3L4 14h7v7l9-11h-7z", label: "Resultado" },
              ].map(({ icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-2 rounded-xl border border-gray-100 bg-gray-50/60 px-3 py-4 text-center"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-verde-medio/10">
                    <svg className="h-5 w-5 text-verde-medio" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                    </svg>
                  </div>
                  <span className="font-body text-xs font-semibold tracking-wide text-gray-700">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
