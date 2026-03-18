"use client";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-svh flex-col overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/hero-lp-turim.webp')" }}
      />

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/15" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/50 to-transparent" />

      {/* ── Column layout: badge top · content center · stats bottom ── */}
      <div
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col"
        style={{ paddingLeft: "clamp(1.5rem, 5vw, 6rem)", paddingRight: "clamp(1.5rem, 5vw, 6rem)" }}
      >

        {/* Badge — after navbar clearance */}
        <div className="pt-48 sm:pt-52 md:pt-56">
          <div
            className="anim-up inline-flex items-center gap-2 rounded-full border border-[#F7D85A]/55 px-4 py-1.5"
            style={{ animationDelay: "150ms" }}
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F7D85A]" />
            <span className="font-body text-[0.68rem] font-medium tracking-widest text-[#F7D85A] sm:text-[0.72rem]">
              Cultivando com excelência desde 2010
            </span>
          </div>
        </div>

        {/* Main content — vertically centered in remaining space */}
        <div className="flex flex-1 flex-col justify-center gap-4 py-6 sm:gap-5 lg:max-w-[55%] xl:max-w-[50%]">

          {/* Headline + Description — paragraph constrained to title width */}
          <div className="flex w-fit flex-col gap-4 sm:gap-5">
            <h1
              className="anim-up font-display font-bold leading-[1.06] tracking-tight text-white"
              style={{
                fontSize: "clamp(1.8rem, 4.5vw, 3.6rem)",
                animationDelay: "260ms",
              }}
            >
              <span className="whitespace-nowrap">Representação Comercial</span>
              <br />
              e <span className="text-[#6BC2A0]">Agronegócio</span>
            </h1>

            <p
              className="anim-up font-body font-light leading-relaxed text-white/70"
              style={{
                fontSize: "clamp(0.85rem, 1.4vw, 1.05rem)",
                textAlign: "justify",
                animationDelay: "380ms",
              }}
            >
              Representação comercial de produtos agrícolas, assessoria
              especializada, comércio de cereais e insumos. Atendemos produtores
              rurais com excelência e compromisso há mais de uma década.
            </p>
          </div>

          {/* Buttons */}
          <div
            className="anim-up flex flex-wrap gap-3 pt-1 sm:gap-4"
            style={{ animationDelay: "500ms" }}
          >
            <a
              href="#contato"
              className="inline-flex items-center gap-3 rounded-full bg-[#3E9A7A] px-6 py-3 font-body text-sm font-semibold text-white transition-all duration-300 hover:bg-[#2d7a62] hover:-translate-y-0.5 hover:shadow-xl sm:px-8 sm:py-3.5"
            >
              Solicitar Orçamento
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/25">
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                  <path d="M1.5 5.5h8m0 0L6 2m3.5 3.5L6 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>

            <a
              href="#servicos"
              className="inline-flex items-center gap-3 rounded-full border border-white/30 bg-white/10 px-6 py-3 font-body text-sm font-medium text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20 hover:border-white/50 hover:-translate-y-0.5 sm:px-8 sm:py-3.5"
            >
              Ver Serviços
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                  <path d="M1.5 5.5h8m0 0L6 2m3.5 3.5L6 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
          </div>
        </div>

        {/* Stats — pinned to bottom */}
        <div
          className="anim-up border-t border-white/15 pb-10 pt-5 sm:pb-12 sm:pt-6"
          style={{ animationDelay: "650ms" }}
        >
          <div className="flex items-start gap-8 sm:gap-14 lg:gap-20">
            {[
              { value: "10+", label: "Anos de Experiência" },
              { value: "500+", label: "Clientes Atendidos" },
              { value: "100%", label: "Compromisso" },
            ].map((stat) => (
              <div key={stat.value} className="flex flex-col">
                <span
                  className="font-display font-bold text-[#F7D85A]"
                  style={{ fontSize: "clamp(1.8rem, 3.5vw, 3rem)" }}
                >
                  {stat.value}
                </span>
                <span className="mt-0.5 font-body text-[0.58rem] font-light uppercase tracking-[0.15em] text-white/45 sm:text-[0.65rem]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Scroll indicator */}
      <div
        className="anim-fade absolute bottom-6 right-10 hidden flex-col items-center gap-2 sm:flex"
        style={{ animationDelay: "1100ms" }}
      >
        <span className="font-body text-[0.58rem] uppercase tracking-[0.25em] text-white/30">
          Scroll
        </span>
        <div className="flex h-7 w-px items-start overflow-hidden bg-white/15">
          <div
            className="w-full bg-[#6BC2A0]/70"
            style={{ height: "40%", animation: "scrollPulse 2s ease-in-out infinite" }}
          />
        </div>
      </div>
    </section>
  );
}
