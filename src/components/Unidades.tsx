"use client";

import Image from "next/image";

const unidades = [
  {
    name: "Turim Insumos e Cereais",
    local: "Pato Branco — PR",
    address: "Rua Caramuru, 1153 — Centro",
    phone: "(46) 3025-8950",
    email: "grupoturim@grupoturim.com.br",
    whatsapp: "(46) 9 9132-3716",
    img: "/unidade-matriz.webp",
    maps: "https://maps.app.goo.gl/jdTDXrFxLjuHshwW6",
    isMatriz: true,
  },
  {
    name: "Grupo Turim — Dep\u00F3sito",
    local: "Pato Branco — PR",
    address: "Rua Antoninho Catani, 3511 — Fraron",
    phone: "(46) 2604-0895",
    email: "deposito@grupoturim.com.br",
    img: "/unidade-deposito.webp",
    maps: "https://maps.app.goo.gl/ctbdTh8aE3xMhhAy7",
  },
  {
    name: "Turim Clevel\u00E2ndia",
    local: "Clevel\u00E2ndia — PR",
    address: "Av. N. Sra. da Luz, SN — Trevo de Acesso",
    phone: "(46) 3025-8950",
    email: "clevelandia@grupoturim.com.br",
    img: "/unidade-clevelandia.webp",
    maps: "https://maps.app.goo.gl/TSAd7Ck8Hy1tKFWGA",
  },
  {
    name: "Turim Fertilizantes",
    local: "Renasc\u00E7a — PR",
    address: "Av. Castelo Branco, 86 — Centro",
    phone: "(46) 3550-1580",
    email: "fertilizantes@grupoturim.com.br",
    img: "/unidade-renascenca.webp",
    maps: "https://maps.app.goo.gl/oioozpHFRKmith8G8",
  },
  {
    name: "Turim Fert. Beltr\u00E3o",
    local: "Francisco Beltr\u00E3o — PR",
    address: "Av. Natalino Faust, 580 — Luther King",
    phone: "(46) 3524-0672",
    email: "franciscobeltrao@grupoturim.com.br",
    img: "/unidade-beltrao.webp",
    maps: "https://maps.app.goo.gl/1bbHheiSxK57YFgcA",
  },
  {
    name: "Turim Fert. Planalto",
    local: "Planalto — PR",
    address: "Rua Rodolfo Ulrich, 2500 — Esperan\u00E7a",
    phone: "(46) 3555-2205",
    email: "planalto@grupoturim.com.br",
    img: "/unidade-planalto.webp",
    maps: "https://maps.app.goo.gl/9NeQ3KcYqwgLDUqx6",
  },
  {
    name: "Turim Galv\u00E3o",
    local: "Galv\u00E3o — SC",
    address: "Av. Sete de Setembro, 2020",
    phone: "(46) 3025-8950",
    email: "grupoturim@grupoturim.com.br",
    img: "/unidade-galvao.webp",
    maps: "https://maps.app.goo.gl/4F1XPbDBCjJ4j3g17",
  },
];

export default function Unidades() {
  const matriz = unidades[0];
  const filiais = unidades.slice(1);

  return (
    <section
      id="unidades"
      className="relative overflow-hidden"
      style={{ background: "#F2F7F0", padding: "clamp(4rem, 8vw, 7rem) 0" }}
    >
      <div
        className="relative mx-auto w-full max-w-7xl"
        style={{
          paddingLeft: "clamp(1.5rem, 5vw, 6rem)",
          paddingRight: "clamp(1.5rem, 5vw, 6rem)",
        }}
      >
        {/* Header */}
        <div className="mb-12">
          <div className="mb-4 flex items-center gap-3">
            <div className="h-px w-8 bg-verde-medio" />
            <span className="font-body text-[0.7rem] font-medium uppercase tracking-[0.2em] text-verde-medio">
              Onde Estamos
            </span>
          </div>
          <h2 className="max-w-2xl font-display text-3xl font-bold leading-[1.1] tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Perto de você.{" "}
            <span className="text-verde-medio">No campo.</span>
          </h2>
          <div className="mt-3 h-1 w-16 rounded-full bg-verde-medio/40" />
          <p className="mt-4 max-w-lg font-body text-[0.95rem] leading-relaxed text-gray-500">
            7 unidades em 2 estados, distribuídas no Sudoeste do Paraná e Oeste de Santa Catarina. Onde quer que você esteja, tem uma equipe Turim por perto.
          </p>
        </div>

        {/* Matriz — destaque */}
        <div className="mb-6 overflow-hidden rounded-2xl border border-white/80 bg-white shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-verde-medio/5">
          <div className="flex flex-col lg:flex-row">
            <div className="relative h-56 w-full overflow-hidden sm:h-64 lg:h-auto lg:w-[50%]">
              <Image src={matriz.img} alt={matriz.name} fill className="object-cover" />
              <div className="absolute top-4 left-4 rounded-full bg-amarelo-claro px-3 py-0.5 font-body text-[0.6rem] font-bold uppercase tracking-wider text-green-forest">
                Matriz
              </div>
            </div>
            <div className="flex flex-1 flex-col justify-center p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-gray-900 sm:text-2xl">{matriz.name}</h3>
              <p className="mt-1 font-body text-[0.8rem] text-gray-400">{matriz.local}</p>

              <div className="mt-5 flex flex-col gap-2.5">
                <div className="flex items-start gap-2.5">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-verde-medio" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="font-body text-[0.82rem] text-gray-600">{matriz.address}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <svg className="h-4 w-4 shrink-0 text-verde-medio" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="font-body text-[0.82rem] text-gray-600">{matriz.phone}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <svg className="h-4 w-4 shrink-0 text-verde-medio" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="font-body text-[0.82rem] text-gray-600">{matriz.email}</span>
                </div>
                {matriz.whatsapp && (
                  <div className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 shrink-0 text-verde-medio" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a8 8 0 01-4.243-1.214l-.252-.149-2.868.852.852-2.868-.168-.268A8 8 0 1112 20z" />
                    </svg>
                    <span className="font-body text-[0.82rem] text-gray-600">Conecta: {matriz.whatsapp}</span>
                  </div>
                )}
              </div>

              <a
                href={matriz.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-verde-medio px-5 py-2.5 font-body text-[0.78rem] font-semibold text-white transition-all duration-300 hover:bg-verde-medio/90 hover:shadow-md"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Ver no Google Maps
              </a>
            </div>
          </div>
        </div>

        {/* Filiais — grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filiais.map((u, i) => (
            <div
              key={u.name}
              className="group overflow-hidden rounded-2xl border border-white/80 bg-white shadow-sm transition-all duration-300 hover:border-verde-medio/20 hover:shadow-lg hover:shadow-verde-medio/5"
            >
              {/* Imagem */}
              <div className="relative h-36 sm:h-40 w-full overflow-hidden">
                <Image
                  src={u.img}
                  alt={u.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="font-display text-base font-bold text-gray-900">{u.name}</h3>
                <p className="mt-0.5 font-body text-[0.72rem] text-gray-400">{u.local}</p>

                <div className="mt-3 flex flex-col gap-1.5">
                  <div className="flex items-start gap-2">
                    <svg className="mt-0.5 h-3.5 w-3.5 shrink-0 text-verde-medio/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="font-body text-[0.75rem] leading-snug text-gray-500">{u.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="h-3.5 w-3.5 shrink-0 text-verde-medio/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span className="font-body text-[0.75rem] text-gray-500">{u.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="h-3.5 w-3.5 shrink-0 text-verde-medio/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span className="font-body text-[0.75rem] text-gray-500">{u.email}</span>
                  </div>
                </div>

                <a
                  href={u.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 font-body text-[0.72rem] font-semibold text-verde-medio transition-colors hover:text-verde-medio/70"
                >
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Ver no Google Maps
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
