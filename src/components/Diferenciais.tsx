"use client";

const diferenciais = [
  {
    title: "A recomendação sempre vem antes da venda",
    desc: "Cada lavoura exige recomendações específicas, baseadas em diagnóstico e no resultado do produtor. Sempre.",
    icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
  },
  {
    title: "Presença que continua depois da venda",
    desc: "Visita regular a cada 10 dias. Suporte em fins de semana, feriados e madrugadas. A lavoura manda, a equipe atende.",
    icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
  },
  {
    title: "Um agrônomo que conhece a sua história",
    desc: "Cada produtor tem ao lado um profissional com o histórico completo da sua área — resultados, correções, erros e acertos de cada safra.",
    icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
  },
  {
    title: "A prova antes da decisão",
    desc: "Para quem precisa ver para acreditar: testes comparativos na própria lavoura. O resultado fala por si mesmo — sem argumento de venda.",
    icon: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z",
  },
  {
    title: `${new Date().getFullYear() - 1994} anos na mesma região`,
    desc: "Empresas comprometidas com o produtor duram décadas. A longevidade é a prova mais concreta de que o modelo funciona.",
    icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    title: "7 unidades no Sudoeste do PR e Oeste de SC",
    desc: "Estrutura logística e equipe técnica distribuída pela região — para que o atendimento chegue antes do problema.",
    icon: "M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7",
  },
];

export default function Diferenciais() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24" style={{ background: "#F2F7F0" }}>
      <div
        className="relative mx-auto max-w-7xl"
        style={{ paddingLeft: "clamp(1.5rem, 5vw, 5rem)", paddingRight: "clamp(1.5rem, 5vw, 5rem)" }}
      >
        {/* Header */}
        <div className="mb-12">
          <div className="mb-4 flex items-center gap-3">
            <div className="h-px w-8 bg-verde-medio" />
            <span className="font-body text-[0.7rem] font-medium uppercase tracking-[0.2em] text-verde-medio">
              Por que escolher a Turim
            </span>
          </div>
          <h2 className="max-w-2xl font-display text-3xl font-bold leading-[1.1] tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            O que muda quando você tem um{" "}
            <span className="text-verde-medio">parceiro técnico de verdade</span>
          </h2>
          <div className="mt-3 h-1 w-16 rounded-full bg-verde-medio/40" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6 lg:gap-5">
          {diferenciais.map(({ title, desc, icon }) => (
            <div
              key={title}
              className="group rounded-2xl border border-white/80 bg-white p-4 sm:p-5 shadow-sm transition-all duration-300 hover:border-verde-medio/20 hover:shadow-lg hover:shadow-verde-medio/5"
            >
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-verde-medio/10 transition-colors duration-300 group-hover:bg-verde-medio/15">
                <svg className="h-5 w-5 text-verde-medio" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                </svg>
              </div>
              <h3 className="font-body text-[0.82rem] font-semibold leading-tight text-gray-900">
                {title}
              </h3>
              <p className="mt-1 font-body text-[0.72rem] leading-snug text-gray-400">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
