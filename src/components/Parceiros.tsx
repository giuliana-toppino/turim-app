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
  const logos = [...parceiros, ...parceiros];

  return (
    <section className="relative overflow-hidden border-y border-gray-100 bg-gray-50/50 py-12 sm:py-14">
      <div
        className="mx-auto mb-8 max-w-7xl"
        style={{ paddingLeft: "clamp(1.5rem, 5vw, 5rem)", paddingRight: "clamp(1.5rem, 5vw, 5rem)" }}
      >
        <div className="flex items-center gap-3">
          <div className="h-px w-8 bg-verde-medio" />
          <span className="font-body text-[0.7rem] font-medium uppercase tracking-[0.2em] text-verde-medio">
            Nossos Parceiros
          </span>
          <div className="h-px flex-1 bg-gray-200" />
        </div>
      </div>

      {/* Marquee */}
      <div className="group relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-gray-50 to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-gray-50 to-transparent sm:w-32" />

        <div className="marquee-track flex w-max gap-8 group-hover:[animation-play-state:paused] sm:gap-10">
          {logos.map((p, i) => (
            <div
              key={`${p.name}-${i}`}
              className="flex h-20 w-40 shrink-0 items-center justify-center rounded-xl border border-gray-100 bg-white px-5 transition-all duration-300 hover:border-verde-medio/20 hover:shadow-md hover:shadow-verde-medio/5 sm:h-24 sm:w-48"
            >
              <Image
                src={p.logo}
                alt={p.name}
                width={140}
                height={70}
                className="h-auto max-h-12 w-auto max-w-[110px] object-contain opacity-40 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0 sm:max-h-16 sm:max-w-[130px]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
