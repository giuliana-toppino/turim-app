"use client";

import Image from "next/image";

const parceiros = [
  { name: "Bayer", logo: "/logo-bayer.png" },
  { name: "UPL OpenAg", logo: "/logo-upl.png" },
  { name: "Yara", logo: "/logo-yara.png" },
  { name: "Agroeste", logo: "/logo-agroeste.png" },
  { name: "Bionat", logo: "/logo-bionat.png" },
  { name: "Zarcos Fertilizantes", logo: "/logo-zarcos.png" },
];

export default function Parceiros() {
  // Duplicate for seamless loop
  const logos = [...parceiros, ...parceiros];

  return (
    <section
      className="relative overflow-hidden py-20 sm:py-24"
      style={{ background: "#14432A" }}
    >
      <div
        className="mx-auto mb-14 max-w-7xl text-center"
        style={{
          paddingLeft: "clamp(1.5rem, 5vw, 5rem)",
          paddingRight: "clamp(1.5rem, 5vw, 5rem)",
        }}
      >
        <span className="font-body text-[0.7rem] font-medium uppercase tracking-[0.2em] text-verde-claro">
          Quem caminha com a gente
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
          Nossos <span className="text-amarelo-claro">Parceiros</span>
        </h2>
        <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-amarelo-claro/40" />
      </div>

      {/* Marquee */}
      <div className="group relative">
        {/* Fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#14432A] to-transparent sm:w-40" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#14432A] to-transparent sm:w-40" />

        <div className="marquee-track flex w-max gap-6 group-hover:[animation-play-state:paused] sm:gap-8">
          {logos.map((p, i) => (
            <div
              key={`${p.name}-${i}`}
              className="flex h-24 w-44 shrink-0 items-center justify-center rounded-2xl bg-white px-6 transition-all duration-300 hover:shadow-lg hover:shadow-black/20 sm:h-28 sm:w-52"
            >
              <Image
                src={p.logo}
                alt={p.name}
                width={160}
                height={80}
                className="h-auto max-h-16 w-auto max-w-[130px] object-contain opacity-50 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0 sm:max-h-20 sm:max-w-[150px]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
