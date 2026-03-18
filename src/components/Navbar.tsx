"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Produtos", href: "#produtos" },
  { label: "Contato", href: "#contato" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 py-4 md:py-5">
        <div
          className="mx-auto flex max-w-7xl items-center justify-between"
          style={{ paddingLeft: "clamp(1.5rem, 5vw, 5rem)", paddingRight: "clamp(1.5rem, 5vw, 5rem)" }}
        >
          {/* Logo */}
          <a href="#inicio" className="relative z-[60] flex shrink-0 items-center gap-2">
            <Image
              src="/turim-icon.png"
              alt="Grupo Turim"
              width={36}
              height={36}
              className="h-8 w-8 brightness-0 invert md:h-9 md:w-9"
              priority
            />
            <span className="hidden font-display text-xl font-bold text-white md:block">
              Grupo Turim
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden items-center gap-1 lg:flex xl:gap-2">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-lg px-4 py-2 font-body text-sm font-medium tracking-wide transition-colors duration-300 xl:px-5 ${
                  i === 0
                    ? "text-[#F7D85A]"
                    : "text-white/85 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href="#contato"
            className="hidden items-center gap-2 rounded-full bg-[#3E9A7A] px-6 py-2.5 font-body text-sm font-semibold text-white transition-all duration-300 hover:bg-[#2d7a62] hover:shadow-lg lg:flex xl:px-7 xl:py-3"
          >
            Fale Conosco
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M2 5h6m0 0L5 2m3 3L5 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="relative z-[60] flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-label="Menu"
          >
            <span className={`block h-0.5 w-6 rounded-full bg-white transition-all duration-300 ${mobileOpen ? "translate-y-[5px] rotate-45" : ""}`} />
            <span className={`block h-0.5 w-6 rounded-full bg-white transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-6 rounded-full bg-white transition-all duration-300 ${mobileOpen ? "-translate-y-[5px] -rotate-45" : ""}`} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="mobile-menu-open fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#14432A]/[0.98] backdrop-blur-md">
          <div className="flex flex-col items-center gap-6 px-10">
            <Image src="/turim-icon.png" alt="" width={52} height={52} className="mb-4 h-12 w-12 opacity-20" aria-hidden="true" />
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`anim-up font-display text-2xl font-semibold transition-colors sm:text-3xl ${i === 0 ? "text-[#F7D85A]" : "text-white/90 hover:text-[#F7D85A]"}`}
                style={{ animationDelay: `${i * 80}ms` }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contato"
              onClick={() => setMobileOpen(false)}
              className="anim-up mt-4 rounded-full bg-[#3E9A7A] px-8 py-3.5 font-body text-sm font-semibold uppercase tracking-widest text-white"
              style={{ animationDelay: "420ms" }}
            >
              Fale Conosco
            </a>
          </div>
        </div>
      )}
    </>
  );
}
