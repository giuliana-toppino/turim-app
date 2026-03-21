"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";

const servicos = [
  {
    title: "Defensivos Agr\u00EDcolas",
    desc: "Distribuidores Bayer\u00AE e UPL\u00AE para culturas de ver\u00E3o e inverno. Fungicidas, inseticidas, herbicidas, biol\u00F3gicos, inoculantes e produtos especiais para tecnologia de aplica\u00E7\u00E3o.",
    img: "/servico-defensivos.webp",
    benefits: [
      "Produtos das melhores marcas",
      "Aumento de produ\u00E7\u00E3o",
      "Alimentos seguros",
    ],
    cta: "Use e comprove os benef\u00EDcios",
  },
  {
    title: "Fertilizantes",
    desc: "Linha completa de fertilizantes Yara, biofertilizantes e produtos especiais de libera\u00E7\u00E3o gradual. Micronutrientes, bioestimulantes, enraizadores e produtos para aumento de peso de gr\u00E3os. Aplica\u00E7\u00E3o via foliar, solo e/ou semente.",
    img: "/servico-fertilizantes.webp",
    benefits: [
      "Uniformidade acima da m\u00E9dia",
      "Qualidade para maior efic\u00E1cia",
      "Seguran\u00E7a no processo de aduba\u00E7\u00E3o",
      "Maior produtividade e rentabilidade",
    ],
    cta: "Use e comprove os benef\u00EDcios",
  },
  {
    title: "Sementes",
    desc: "Comercializamos sementes de soja Agroeste\u00AE, Brasmax\u00AE, Dom Mario\u00AE, Nidera\u00AE, TMG\u00AE, Neogen\u00AE e demais marcas a escolha do cliente. Temos semente de milho Bayer\u00AE Monsanto\u00AE. Cultivares de feij\u00E3o e trigo de alta qualidade, e mix de culturas para cobertura de solo ou pastagem.",
    img: "/servico-sementes.webp",
    benefits: [
      "Aumento de potencial produtivo",
      "Qualidade nas sementes",
      "Maior lucratividade",
    ],
    cta: "Use e comprove os benef\u00EDcios",
  },
  {
    title: "Assist\u00EAncia T\u00E9cnica",
    desc: "Assist\u00EAncia t\u00E9cnica especializada para a realidade da regi\u00E3o, com uma equipe experiente com mais de trinta t\u00E9cnicos e agr\u00F4nomos no Sudoeste do Paran\u00E1 e quatro agr\u00F4nomos no Oeste de Santa Catarina.",
    img: "/servico-assistencia.webp",
    benefits: [
      "Maior efici\u00EAncia e seguran\u00E7a",
      "Profissionais capacitados",
      "Planejamento",
    ],
    cta: "Entre em contato (46) 3025-8950",
  },
  {
    title: "Magnojet",
    desc: "Disponibilizamos a linha da Magnojet de pontas de pulverização e peças para seu implemento ou autopropelido. Tudo pensando em alta eficácia para seu investimento se transformar em mais produtividade.",
    img: "/servico-pecas.webp",
    benefits: [
      "Produtos de qualidade",
      "Garantia",
      "Procedência",
    ],
    cta: "Use e comprove os benefícios",
  },
];

const AUTOPLAY_INTERVAL = 5000;

export default function Servicos() {
  const [active, setActive] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const selected = servicos[active];

  const startAutoplay = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (progressRef.current) clearInterval(progressRef.current);
    setProgress(0);

    const step = 50;
    let elapsed = 0;
    progressRef.current = setInterval(() => {
      elapsed += step;
      setProgress(elapsed / AUTOPLAY_INTERVAL);
    }, step);

    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % servicos.length);
      elapsed = 0;
      setProgress(0);
    }, AUTOPLAY_INTERVAL);
  }, []);

  // Intersection Observer
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Start/stop autoplay
  useEffect(() => {
    if (isVisible && !paused) {
      startAutoplay();
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      if (progressRef.current) clearInterval(progressRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (progressRef.current) clearInterval(progressRef.current);
    };
  }, [isVisible, paused, startAutoplay]);

  // Reset progress on manual click
  const handleSelect = (i: number) => {
    setActive(i);
    setPaused(true);
    setTimeout(() => setPaused(false), AUTOPLAY_INTERVAL);
    setProgress(0);
  };

  return (
    <section ref={sectionRef} id="servicos" className="relative overflow-hidden bg-white py-24 sm:py-32">
      {/* Pontos decorativos */}
      <div
        className="pointer-events-none absolute -right-10 -top-4 h-[30%] w-[20%] opacity-[0.10]"
        style={{
          backgroundImage: "radial-gradient(circle, #14432A 1.5px, transparent 1.5px)",
          backgroundSize: "14px 14px",
        }}
      />

      <div
        className="relative mx-auto max-w-7xl"
        style={{ paddingLeft: "clamp(1.5rem, 5vw, 5rem)", paddingRight: "clamp(1.5rem, 5vw, 5rem)" }}
      >
        {/* Header */}
        <div className="mb-14 max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            <div className="h-px w-8 bg-verde-medio" />
            <span className="font-body text-[0.7rem] font-medium uppercase tracking-[0.2em] text-verde-medio">
              Nossos Servi&#231;os
            </span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold leading-[1.1] tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Solu&#231;&#245;es completas para o{" "}
            <span className="text-verde-medio">agroneg&#243;cio</span>
          </h2>
          <div className="mt-3 h-1 w-16 rounded-full bg-verde-medio/40" />
        </div>

        {/* Layout: tabs em cima + conteúdo embaixo */}
        <div>
          {/* Tabs horizontais */}
          <div className="mb-8 flex gap-3 overflow-x-auto pb-2">
            {servicos.map((s, i) => (
              <button
                key={s.title}
                onClick={() => handleSelect(i)}
                className={`relative flex shrink-0 items-center gap-2 sm:gap-3 overflow-hidden rounded-2xl px-3 py-2.5 sm:px-5 sm:py-3.5 text-left transition-all duration-300 ${
                  active === i
                    ? "bg-green-forest shadow-lg"
                    : "bg-gray-50 hover:bg-gray-100"
                }`}
              >
                {/* Barra de progresso */}
                {active === i && (
                  <div
                    className="absolute bottom-0 left-0 h-[3px] bg-amarelo-claro transition-none"
                    style={{ width: `${progress * 100}%` }}
                  />
                )}
                <div className={`relative h-9 w-9 sm:h-12 sm:w-12 shrink-0 overflow-hidden rounded-lg sm:rounded-xl ${
                  active === i ? "ring-2 ring-white/30" : "ring-1 ring-gray-200"
                }`}>
                  <Image src={s.img} alt={s.title} fill className="object-cover" />
                </div>
                <span className={`font-body text-[0.72rem] sm:text-[0.85rem] font-semibold transition-colors duration-300 ${
                  active === i ? "text-white" : "text-gray-600"
                }`}>
                  {s.title}
                </span>
              </button>
            ))}
          </div>

          {/* Painel de conteúdo */}
          <div
            className="overflow-hidden rounded-3xl"
            style={{ background: "linear-gradient(160deg, #14432A 0%, #1B5E3B 60%, #1a6b45 100%)" }}
          >
            <div className="flex flex-col lg:flex-row">
              {/* Imagem cheia */}
              <div className="relative h-72 w-full overflow-hidden lg:h-[480px] lg:w-[50%]">
                <Image
                  key={selected.img}
                  src={selected.img}
                  alt={selected.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Info */}
              <div className="flex flex-1 flex-col justify-center p-8 lg:p-12">
                <span className="font-body text-[0.65rem] font-medium uppercase tracking-[0.2em] text-verde-claro">
                  0{active + 1} / 0{servicos.length}
                </span>

                <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                  {selected.title}
                </h3>
                <div className="mt-3 h-0.5 w-10 bg-amarelo-claro" />

                <p className="mt-5 font-body text-[0.85rem] leading-[1.75] text-white/60">
                  {selected.desc}
                </p>

                {/* Benefícios */}
                {selected.benefits.length > 0 && (
                  <div className="mt-6">
                    <span className="font-body text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-amarelo-claro">
                      {selected.cta}
                    </span>
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {selected.benefits.map((b) => (
                        <div key={b} className="flex items-start gap-2">
                          <svg className="mt-0.5 h-4 w-4 shrink-0 text-verde-claro" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="font-body text-[0.78rem] leading-snug text-white/70">
                            {b}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}


                {/* CTA */}
                <a
                  href="#contato"
                  className="mt-8 inline-flex w-fit items-center gap-2.5 rounded-full bg-white px-7 py-3 font-body text-[0.8rem] font-semibold text-green-forest transition-all duration-300 hover:shadow-lg hover:shadow-black/20"
                >
                  Solicitar Or&#231;amento
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
