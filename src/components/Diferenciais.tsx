"use client";

const diferenciais = [
  {
    title: "Atendimento Personalizado",
    icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
  },
  {
    title: "+30 Anos no Agro",
    icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    title: "Marcas L\u00EDderes",
    icon: "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z",
  },
  {
    title: "Equipe T\u00E9cnica",
    icon: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z",
  },
  {
    title: "Log\u00EDstica Integrada",
    icon: "M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0",
  },
  {
    title: "Foco em Resultados",
    icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
  },
];

export default function Diferenciais() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24" style={{ background: "#F2F7F0" }}>
      <div
        className="relative mx-auto max-w-7xl"
        style={{ paddingLeft: "clamp(1.5rem, 5vw, 5rem)", paddingRight: "clamp(1.5rem, 5vw, 5rem)" }}
      >
        {/* Header centralizado */}
        <div className="mb-14 text-center">
          <span className="font-body text-[0.7rem] font-medium uppercase tracking-[0.2em] text-verde-medio">
            Por que escolher a Turim
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold leading-[1.1] tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Nossos{" "}
            <span className="text-verde-medio">Diferenciais</span>
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-amarelo-claro" />
        </div>

        {/* Grid 6 colunas */}
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {diferenciais.map(({ title, icon }) => (
            <div
              key={title}
              className="group flex flex-col items-center text-center"
            >
              {/* Círculo com ícone */}
              <div className="relative mb-4">
                {/* Anel dourado */}
                <div className="absolute -inset-1.5 rounded-full border-2 border-dashed border-amarelo-claro/40 transition-all duration-500 group-hover:rotate-45 group-hover:border-amarelo-claro/70" />
                <div
                  className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg"
                  style={{ boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}
                >
                  <svg className="h-7 w-7 text-green-forest transition-colors duration-300 group-hover:text-verde-medio" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                  </svg>
                </div>
              </div>

              <h3 className="font-body text-[0.82rem] font-semibold leading-tight text-gray-800">
                {title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
