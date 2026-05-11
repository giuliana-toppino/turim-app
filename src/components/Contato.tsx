"use client";

import { useState } from "react";

const setores = [
  "Recursos Humanos",
  "Lei Geral de Prote\u00E7\u00E3o de Dados",
  "Administrativo",
];

export default function Contato() {
  const [setor, setSetor] = useState("");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");

  return (
    <section id="contato" className="relative overflow-hidden bg-white py-24 sm:py-32">
      {/* Pontos decorativos */}
      <div
        className="pointer-events-none absolute -left-10 -top-4 h-[30%] w-[20%] opacity-[0.10]"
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
              Fale Conosco
            </span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold leading-[1.1] tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Fale com um{" "}
            <span className="text-verde-medio">técnico</span>
          </h2>
          <div className="mt-3 h-1 w-16 rounded-full bg-verde-medio/40" />
          <p className="mt-4 font-body text-[0.9rem] leading-relaxed text-gray-500">
            Quer planejar a próxima safra? Tem alguma dúvida sobre a lavoura? Nossa equipe atende você — com diagnóstico de verdade.
          </p>
        </div>

        <div className="flex flex-col gap-12 lg:flex-row lg:gap-16">
          {/* Formul\u00E1rio */}
          <div className="flex-1">
            <form
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                const body = `Setor: ${setor}%0ANome: ${nome}%0AEmail: ${email}%0AMensagem: ${mensagem}`;
                window.open(`mailto:grupoturim@grupoturim.com.br?subject=Contato pelo site - ${setor}&body=${body}`);
              }}
            >
              {/* Setor */}
              <div>
                <label className="mb-1.5 block font-body text-[0.78rem] font-medium text-gray-700">
                  Qual setor deseja contatar?
                </label>
                <div className="flex flex-wrap gap-2.5">
                  {setores.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSetor(s)}
                      className={`rounded-full px-5 py-2 font-body text-[0.78rem] font-medium transition-all duration-200 ${
                        setor === s
                          ? "bg-green-forest text-white shadow-md"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Nome e Email */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-body text-[0.78rem] font-medium text-gray-700">
                    Nome
                  </label>
                  <input
                    type="text"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 font-body text-[0.85rem] text-gray-800 outline-none transition-all duration-200 focus:border-verde-medio focus:ring-2 focus:ring-verde-medio/20"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-body text-[0.78rem] font-medium text-gray-700">
                    E-mail
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 font-body text-[0.85rem] text-gray-800 outline-none transition-all duration-200 focus:border-verde-medio focus:ring-2 focus:ring-verde-medio/20"
                    placeholder="seu@email.com"
                  />
                </div>
              </div>

              {/* Mensagem */}
              <div>
                <label className="mb-1.5 block font-body text-[0.78rem] font-medium text-gray-700">
                  Mensagem
                </label>
                <textarea
                  value={mensagem}
                  onChange={(e) => setMensagem(e.target.value)}
                  rows={4}
                  className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 font-body text-[0.85rem] text-gray-800 outline-none transition-all duration-200 focus:border-verde-medio focus:ring-2 focus:ring-verde-medio/20"
                  placeholder="Como podemos ajudar?"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2.5 rounded-full bg-green-forest px-8 py-3 font-body text-[0.85rem] font-semibold text-white transition-all duration-300 hover:bg-verde-medio hover:shadow-lg"
              >
                Enviar Mensagem
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </form>
          </div>

          {/* Info da Matriz */}
          <div className="w-full lg:w-[380px] lg:shrink-0">
            <div
              className="overflow-hidden rounded-2xl"
              style={{ background: "linear-gradient(160deg, #14432A 0%, #1B5E3B 100%)" }}
            >
              <div className="p-8">
                <span className="font-body text-[0.65rem] font-medium uppercase tracking-[0.2em] text-verde-claro">
                  Matriz
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-white">
                  Turim Insumos e Cereais
                </h3>
                <div className="mt-3 h-0.5 w-8 bg-amarelo-claro" />

                <div className="mt-6 space-y-5">
                  {/* Endere\u00E7o */}
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10">
                      <svg className="h-4.5 w-4.5 text-amarelo-claro" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <span className="block font-body text-[0.82rem] leading-relaxed text-white/80">
                        Rua Caramuru, 1153
                      </span>
                      <span className="block font-body text-[0.78rem] text-white/50">
                        CEP 85.501-034 — Centro
                      </span>
                      <span className="block font-body text-[0.78rem] text-white/50">
                        Pato Branco — PR
                      </span>
                    </div>
                  </div>

                  {/* Telefone */}
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10">
                      <svg className="h-4.5 w-4.5 text-amarelo-claro" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <a href="tel:4630258950" className="font-body text-[0.85rem] font-medium text-white/80 transition-colors hover:text-amarelo-claro">
                      (46) 3025-8950
                    </a>
                  </div>

                  {/* Email */}
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10">
                      <svg className="h-4.5 w-4.5 text-amarelo-claro" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <a href="mailto:grupoturim@grupoturim.com.br" className="font-body text-[0.82rem] font-medium text-white/80 transition-colors hover:text-amarelo-claro">
                      grupoturim@grupoturim.com.br
                    </a>
                  </div>
                </div>

                {/* Cidade */}
                <div className="mt-8 flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-amarelo-claro" />
                  <span className="font-body text-[0.72rem] font-medium uppercase tracking-[0.15em] text-white/40">
                    Pato Branco — PR
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
