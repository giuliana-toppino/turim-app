"use client";

import { useState } from "react";
import Image from "next/image";

const unidades = [
  { name: "Turim Insumos e Cereais", local: "Pato Branco — PR", address: "Rua Caramuru, 1153 — Centro", phone: "(46) 3025-8950", email: "grupoturim@grupoturim.com.br", isMatriz: true },
  { name: "Grupo Turim — Dep\u00F3sito", local: "Pato Branco — PR", address: "Rua Antoninho Catani, 3511 — Fraron", phone: "(46) 2604-0895", email: "deposito@grupoturim.com.br" },
  { name: "Turim Clevel\u00E2ndia", local: "Clevel\u00E2ndia — PR", address: "Av. N. Sra. da Luz, SN — Trevo de Acesso", phone: "(46) 3025-8950", email: "clevelandia@grupoturim.com.br" },
  { name: "Turim Fertilizantes", local: "Renasc\u00E7a — PR", address: "Av. Castelo Branco, 86 — Centro", phone: "(46) 3550-1580", email: "fertilizantes@grupoturim.com.br" },
  { name: "Turim Fert. Beltr\u00E3o", local: "Francisco Beltr\u00E3o — PR", address: "Av. Natalino Faust, 580 — Luther King", phone: "(46) 3524-0672", email: "franciscobeltrao@grupoturim.com.br" },
  { name: "Turim Fert. Planalto", local: "Planalto — PR", address: "Rua Rodolfo Ulrich, 2500 — Esperan\u00E7a", phone: "(46) 3555-2205", email: "planalto@grupoturim.com.br" },
  { name: "Turim Galv\u00E3o", local: "Galv\u00E3o — SC", address: "Av. Sete de Setembro, 2020", phone: "(46) 3025-8950", email: "grupoturim@grupoturim.com.br" },
];

export default function Unidades() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section
      id="unidades"
      className="relative overflow-hidden"
      style={{ background: "#14432A", padding: "clamp(4rem, 8vw, 7rem) 0" }}
    >
      <div
        className="relative mx-auto w-full max-w-7xl"
        style={{
          paddingLeft: "clamp(1.5rem, 5vw, 6rem)",
          paddingRight: "clamp(1.5rem, 5vw, 6rem)",
        }}
      >
        {/* Top: header + image side by side */}
        <div className="mb-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-8 bg-verde-claro" />
              <span className="font-body text-[0.7rem] font-medium uppercase tracking-[0.2em] text-verde-claro">
                Onde Estamos
              </span>
            </div>
            <h2 className="max-w-lg font-display text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
              Nossas <span className="text-amarelo-claro">Unidades</span>
            </h2>
            <p className="mt-4 max-w-md font-body text-[0.9rem] leading-relaxed text-white/50">
              7 unidades em 2 estados, atendendo o Sudoeste do Paran&aacute; e Oeste de Santa Catarina.
            </p>
            {/* Redes sociais */}
            <div className="mt-5 flex items-center gap-4">
              <span className="font-body text-[0.7rem] font-medium text-white/30">Siga-nos</span>
              <div className="flex gap-2">
                {[
                  { href: "https://www.facebook.com/grupoturim", icon: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" },
                  { href: "https://www.youtube.com/grupoturim", icon: "M23 9.71a8.5 8.5 0 00-.91-4.13 2.92 2.92 0 00-1.72-1A78.36 78.36 0 0012 4.27a78.45 78.45 0 00-8.34.3 2.87 2.87 0 00-1.72 1 8.5 8.5 0 00-.91 4.14v4.58a8.5 8.5 0 00.91 4.13 2.92 2.92 0 001.72 1 78.36 78.36 0 008.34.3 78.45 78.45 0 008.34-.3 2.87 2.87 0 001.72-1 8.5 8.5 0 00.91-4.14V9.71zM9.75 15.02V8.98l5.75 3.02-5.75 3.02z" },
                  { href: "https://www.instagram.com/grupoturim", icon: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" },
                ].map((s) => (
                  <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/50 transition-all hover:bg-amarelo-claro hover:text-green-forest">
                    <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d={s.icon} /></svg>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Imagem da matriz */}
          <div className="relative h-48 w-full overflow-hidden rounded-2xl sm:h-56 lg:h-52 lg:w-[45%]">
            <Image
              src="/unidade-matriz.png"
              alt="Unidade Matriz — Turim Insumos e Cereais, Pato Branco"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
            <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-black/50 px-3 py-1 backdrop-blur-sm">
              <div className="h-1.5 w-1.5 rounded-full bg-amarelo-claro" />
              <span className="font-body text-[0.65rem] font-medium text-white/80">Matriz — Pato Branco</span>
            </div>
          </div>
        </div>

        {/* Grid de unidades */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {unidades.map((u, i) => {
            const isOpen = active === i;
            return (
              <button
                key={u.name}
                onClick={() => setActive(isOpen ? null : i)}
                className={`group relative rounded-xl border text-left transition-all duration-300 ${
                  u.isMatriz
                    ? "border-amarelo-claro/30 bg-amarelo-claro/[0.06]"
                    : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/8"
                } ${isOpen ? "ring-1 ring-verde-claro/40" : ""}`}
              >
                {/* Header sempre visível */}
                <div className="flex items-center justify-between gap-2 px-4 py-3.5">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      {u.isMatriz && <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-amarelo-claro" />}
                      <h3 className="truncate font-body text-[0.82rem] font-semibold text-white">
                        {u.name}
                      </h3>
                    </div>
                    <p className="mt-0.5 font-body text-[0.7rem] text-white/35">{u.local}</p>
                  </div>
                  <svg
                    className={`h-3.5 w-3.5 shrink-0 text-white/30 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>

                {/* Detalhes expandíveis */}
                <div className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-48 pb-4" : "max-h-0"}`}>
                  <div className="mx-4 mb-3 h-px bg-white/10" />
                  <div className="flex flex-col gap-2 px-4">
                    <div className="flex items-start gap-2">
                      <svg className="mt-0.5 h-3.5 w-3.5 shrink-0 text-verde-claro" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="font-body text-[0.75rem] leading-snug text-white/55">{u.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="h-3.5 w-3.5 shrink-0 text-verde-claro" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <span className="font-body text-[0.75rem] text-white/55">{u.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="h-3.5 w-3.5 shrink-0 text-verde-claro" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <span className="font-body text-[0.75rem] text-white/55">{u.email}</span>
                    </div>
                    {u.isMatriz && (
                      <div className="flex items-center gap-2">
                        <svg className="h-3.5 w-3.5 shrink-0 text-verde-claro" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                          <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a8 8 0 01-4.243-1.214l-.252-.149-2.868.852.852-2.868-.168-.268A8 8 0 1112 20z" />
                        </svg>
                        <span className="font-body text-[0.75rem] text-white/55">Conecta: (46) 9 9132-3716</span>
                      </div>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
