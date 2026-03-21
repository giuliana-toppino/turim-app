"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";

const navLinks = [
  { label: "Início", href: "/#inicio" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Serviços", href: "/#servicos" },
  { label: "Unidades", href: "/#unidades" },
  { label: "30 Anos", href: "/30-anos" },
  { label: "Contato", href: "/#contato" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 py-4 transition-all duration-300 md:py-5 ${scrolled ? "navbar-glass !py-3 md:!py-4" : ""}`}>
        <div
          className="mx-auto flex max-w-7xl items-center justify-between"
          style={{ paddingLeft: "clamp(1.5rem, 5vw, 5rem)", paddingRight: "clamp(1.5rem, 5vw, 5rem)" }}
        >
          {/* Logo */}
          <a href="/" className="relative z-[60] flex shrink-0 items-center">
            <div className={`relative transition-all duration-300 ${scrolled ? "h-8 md:h-9" : "h-10 md:h-12"}`}>
              {/* Logo colorida (base) — escudo sempre visível */}
              <Image
                src="/logo-turim.webp"
                alt="Grupo Turim"
                width={180}
                height={50}
                className={`w-auto transition-all duration-300 ${scrolled ? "h-8 md:h-9" : "h-10 md:h-12"}`}
                priority
              />
              {/* Logo branca por cima, recortada só no texto (esconde o escudo branco) */}
              <Image
                src="/logo-turim.webp"
                alt=""
                width={180}
                height={50}
                className={`absolute inset-0 w-auto brightness-0 invert transition-all duration-300 ${scrolled ? "h-8 md:h-9 opacity-0" : "h-10 md:h-12 opacity-100"}`}
                style={{ clipPath: "inset(0 0 0 20%)" }}
                aria-hidden="true"
              />
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden items-center gap-1 lg:flex xl:gap-2">
            {navLinks.map((link) => {
              const isActive = link.href.startsWith("/") && !link.href.startsWith("/#")
                ? pathname === link.href
                : pathname === "/" && link.href === "/#inicio";
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`rounded-lg px-4 py-2 font-body text-sm font-medium tracking-wide transition-colors duration-300 xl:px-5 ${
                    scrolled
                      ? isActive
                        ? "text-verde-medio"
                        : "text-gray-600 hover:text-gray-900"
                      : isActive
                        ? "text-amarelo-claro"
                        : "text-white/85 hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <a
            href="/#contato"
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
            <span className={`block h-0.5 w-6 rounded-full transition-all duration-300 ${mobileOpen ? "translate-y-[5px] rotate-45 bg-white" : scrolled ? "bg-gray-800" : "bg-white"}`} />
            <span className={`block h-0.5 w-6 rounded-full transition-all duration-300 ${mobileOpen ? "opacity-0 bg-white" : scrolled ? "bg-gray-800" : "bg-white"}`} />
            <span className={`block h-0.5 w-6 rounded-full transition-all duration-300 ${mobileOpen ? "-translate-y-[5px] -rotate-45 bg-white" : scrolled ? "bg-gray-800" : "bg-white"}`} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (<>
        <div className="fixed inset-0 z-40 bg-black/40" onClick={() => setMobileOpen(false)} />
        <div className="mobile-menu-open fixed inset-x-0 top-0 z-50 mx-4 mt-20 overflow-hidden rounded-2xl border border-white/10 bg-[#14432A]/[0.98] shadow-2xl backdrop-blur-md">
          <div className="flex flex-col gap-1 px-5 py-5">
            {navLinks.map((link) => {
              const isActive = link.href.startsWith("/") && !link.href.startsWith("/#")
                ? pathname === link.href
                : pathname === "/" && link.href === "/#inicio";
              return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/5"
              >
                <div className={`h-1.5 w-1.5 rounded-full ${isActive ? "bg-amarelo-claro" : "bg-white/20 group-hover:bg-verde-claro"}`} />
                <span className={`font-body text-[0.9rem] font-medium ${isActive ? "text-amarelo-claro" : "text-white/80 group-hover:text-white"}`}>
                  {link.label}
                </span>
              </a>
              );
            })}
            <div className="mx-3 my-2 h-px bg-white/10" />
            <a
              href="/#contato"
              onClick={() => setMobileOpen(false)}
              className="mx-3 flex items-center justify-center rounded-full bg-verde-medio py-2.5 font-body text-[0.82rem] font-semibold text-white"
            >
              Fale Conosco
            </a>
          </div>
        </div>
      </>)}
    </>
  );
}
