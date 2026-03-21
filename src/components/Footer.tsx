"use client";

import Image from "next/image";

const links = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Contato", href: "#contato" },
];

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: "linear-gradient(170deg, #0c2e1a 0%, #14432A 50%, #1B5E3B 100%)" }}
    >
      {/* Linha dourada no topo */}
      <div className="h-1 w-full bg-gradient-to-r from-amarelo-claro/0 via-amarelo-claro to-amarelo-claro/0" />

      <div
        className="mx-auto max-w-7xl py-16"
        style={{ paddingLeft: "clamp(1.5rem, 5vw, 5rem)", paddingRight: "clamp(1.5rem, 5vw, 5rem)" }}
      >
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-20">
          {/* Logo + descrição */}
          <div className="max-w-xs lg:max-w-sm">
            <div className="relative h-12">
              <Image
                src="/logo-turim.webp"
                alt="Grupo Turim"
                width={180}
                height={50}
                className="h-12 w-auto brightness-0 invert"
              />
              <Image
                src="/logo-turim.webp"
                alt=""
                width={180}
                height={50}
                className="absolute inset-0 h-12 w-auto"
                style={{ clipPath: "inset(0 80% 0 0)" }}
                aria-hidden="true"
              />
            </div>
            <p className="mt-5 font-body text-[0.82rem] leading-relaxed text-white/40">
              Qualidade para você produzir acima da média. Desde 1994 impulsionando o agronegócio no Sudoeste do Paraná.
            </p>
            <div className="mt-5 h-px w-full bg-white/10" />
          </div>

          {/* Links */}
          <div>
            <span className="font-body text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-amarelo-claro">
              Navegação
            </span>
            <ul className="mt-4 space-y-3">
              {links.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="font-body text-[0.85rem] text-white/50 transition-colors duration-200 hover:text-white"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <span className="font-body text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-amarelo-claro">
              Contato
            </span>
            <ul className="mt-4 space-y-4">
              <li className="flex items-start gap-3">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-amarelo-claro" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <span className="block font-body text-[0.82rem] text-white/60">Rua Caramuru, 1153</span>
                  <span className="block font-body text-[0.75rem] text-white/35">Pato Branco — PR, 85.501-034</span>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <svg className="h-4 w-4 shrink-0 text-amarelo-claro" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:4630258950" className="font-body text-[0.82rem] text-white/60 transition-colors hover:text-amarelo-claro">
                  (46) 3025-8950
                </a>
              </li>
              <li className="flex items-center gap-3">
                <svg className="h-4 w-4 shrink-0 text-amarelo-claro" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:grupoturim@grupoturim.com.br" className="font-body text-[0.82rem] text-white/60 transition-colors hover:text-amarelo-claro">
                  grupoturim@grupoturim.com.br
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Barra inferior */}
      <div className="border-t border-white/8">
        <div
          className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 py-5 sm:flex-row"
          style={{ paddingLeft: "clamp(1.5rem, 5vw, 5rem)", paddingRight: "clamp(1.5rem, 5vw, 5rem)" }}
        >
          <span className="font-body text-[0.7rem] text-white/25">
            &copy; {new Date().getFullYear()} Grupo Turim — Insumos e Cereais. Todos os direitos reservados.
          </span>
          <div className="flex items-center gap-1.5">
            <div className="h-1.5 w-1.5 rounded-full bg-amarelo-claro/40" />
            <span className="font-body text-[0.7rem] text-white/25">
              Pato Branco — PR
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
