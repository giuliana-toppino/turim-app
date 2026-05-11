"use client";

import { useState } from "react";
import Image from "next/image";

const timeline = [
  { year: "1994", text: "Funda\u00E7\u00E3o da Turim Insumos Agr\u00EDcolas Ltda., em 18 de maio. Do sonho de um grupo de empreendedores que visualizou o ramo agr\u00EDcola para a regi\u00E3o Sudoeste do Paran\u00E1 como grande linha mestra de desenvolvimento regional." },
  { year: "1998", text: "Divis\u00E3o de atividades e os s\u00F3cios permaneceram no ramo de Insumos Agr\u00EDcolas. Parcerias foram necess\u00E1rias para alavancar neg\u00F3cios e expandir regi\u00F5es de abrang\u00EAncia." },
  { year: "2004", text: "Parceria e redistribui\u00E7\u00E3o exclusiva Bayer para todo o Sudoeste do Paran\u00E1 e mais tarde o Oeste de Santa Catarina." },
  { year: "2005", text: "Expans\u00E3o estruturada com abertura de novas empresas e oportunidades de neg\u00F3cios. Assim, teve in\u00EDcio o Grupo Turim." },
  { year: "Hoje", text: "7 unidades em 2 estados, atendendo o Sudoeste do Paran\u00E1 e o Oeste de Santa Catarina. S\u00E3o 30 anos de hist\u00F3ria, de muito amor, dedica\u00E7\u00E3o e trabalho." },
];

const galeria = [
  { src: "/evento-equipe2.jpeg", span: true },
  { src: "/evento-premiacao.jpeg" },
  { src: "/evento-equipe3.jpeg" },
  { src: "/evento-brinde.webp", span: true },
  { src: "/evento-socios2.webp" },
  { src: "/evento-aplausos.webp" },
  { src: "/evento-show.webp", span: true },
  { src: "/evento-buffet.webp" },
  { src: "/evento-cumprimento.webp" },
  { src: "/evento-salao.webp", span: true },
  { src: "/evento-palco.webp" },
  { src: "/evento-bolo.webp" },
];


export default function TrintaAnos() {
  return (
    <main className="bg-white">
      {/* ══════ HERO ══════ */}
      <section
        className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20"
        style={{ background: "linear-gradient(160deg, #0c2e1a 0%, #14432A 40%, #1B5E3B 100%)" }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "20px 20px" }}
        />

        <div
          className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center text-center"
          style={{ paddingLeft: "clamp(1.5rem, 5vw, 5rem)", paddingRight: "clamp(1.5rem, 5vw, 5rem)" }}
        >
          <div className="flex flex-col items-center">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-amarelo-claro/30 px-4 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-amarelo-claro" />
              <span className="font-body text-[0.65rem] font-medium uppercase tracking-widest text-amarelo-claro">
                1994 &mdash; 2026
              </span>
            </span>

            <h1
              className="max-w-2xl font-display font-bold leading-[1.08] tracking-tight text-white"
              style={{ fontSize: "clamp(1.8rem, 4vw, 3.2rem)" }}
            >
              {new Date().getFullYear() - 1994} anos cultivando{" "}
              <span className="text-amarelo-claro">excel&ecirc;ncia</span> no agroneg&oacute;cio
            </h1>

            <p className="mt-4 max-w-md font-body text-[0.95rem] leading-relaxed text-white/50">
              Do sonho de empreendedores no Sudoeste do Paran&aacute; a um grupo s&oacute;lido presente em 2 estados. Evoluindo e realizando sonhos.
            </p>
          </div>

        </div>
      </section>

      {/* ══════ HISTÓRIA + SELO ══════ */}
      <section className="bg-white py-20 sm:py-28">
        <div
          className="mx-auto max-w-5xl"
          style={{ paddingLeft: "clamp(1.5rem, 5vw, 5rem)", paddingRight: "clamp(1.5rem, 5vw, 5rem)" }}
        >
          <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
            {/* Selo + Texto */}
            <div className="flex flex-col items-center text-center lg:w-[35%]">
              <Image
                src="/selo-30-anos.webp"
                alt="Selo 30 anos"
                width={200}
                height={200}
                className="mb-6 h-auto w-40 sm:w-48"
              />
              <p className="font-display text-lg font-semibold italic leading-snug text-gray-800 sm:text-xl">
                &ldquo;S&atilde;o 30 anos de hist&oacute;ria, de muito amor, dedica&ccedil;&atilde;o e trabalho.&rdquo;
              </p>
              <p className="mt-2 font-body text-[0.75rem] text-gray-400">
                Fundamentada em uma rela&ccedil;&atilde;o s&oacute;lida com clientes, fornecedores e colaboradores.
              </p>
            </div>

            {/* Texto história */}
            <div className="flex-1">
              <div className="mb-6 flex items-center gap-3">
                <div className="h-px w-8 bg-verde-medio" />
                <span className="font-body text-[0.7rem] font-medium uppercase tracking-[0.2em] text-verde-medio">
                  Nossa Trajet&oacute;ria
                </span>
              </div>
              <div className="space-y-4">
                <p className="font-body text-[0.95rem] leading-[1.8] text-gray-600" style={{ textAlign: "justify" }}>
                  Inicialmente constitu&iacute;da com o nome de Turim Insumos Agr&iacute;colas Ltda., a empresa foi fundada em 18 de maio de 1994. Do sonho de um grupo de empreendedores, que visualizou o ramo agr&iacute;cola para a regi&atilde;o Sudoeste do Paran&aacute; como grande linha mestra de desenvolvimento regional.
                </p>
                <p className="font-body text-[0.95rem] leading-[1.8] text-gray-600" style={{ textAlign: "justify" }}>
                  O nome foi uma homenagem aos antepassados dos s&oacute;cios fundadores, vindos da Europa, especialmente, da It&aacute;lia. Em 1998 houve uma divis&atilde;o de atividades, e os s&oacute;cios permaneceram no ramo de Insumos Agr&iacute;colas, consolidando parcerias para expandir.
                </p>
                <p className="font-body text-[0.95rem] leading-[1.8] text-gray-600" style={{ textAlign: "justify" }}>
                  Com organiza&ccedil;&atilde;o e empenho, a empresa estruturou-se e iniciou sua expans&atilde;o em 2005, gerando novas oportunidades de neg&oacute;cios. Assim, teve in&iacute;cio o Grupo Turim.
                </p>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="mt-20">
            <div className="mb-10 flex items-center gap-3">
              <div className="h-px w-8 bg-verde-medio" />
              <span className="font-body text-[0.7rem] font-medium uppercase tracking-[0.2em] text-verde-medio">
                Marcos Importantes
              </span>
            </div>
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
              {timeline.map((m) => (
                <div
                  key={m.year}
                  className="group rounded-2xl border border-gray-100 bg-gray-50/50 p-4 sm:p-5 transition-all duration-300 hover:border-verde-medio/20 hover:bg-verde-medio/[0.03] hover:shadow-lg hover:shadow-verde-medio/5"
                >
                  <span className="block font-display text-2xl font-bold text-verde-medio">{m.year}</span>
                  <div className="my-3 h-px w-8 bg-amarelo-claro/60" />
                  <p className="font-body text-[0.78rem] leading-relaxed text-gray-500">{m.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════ DIRETORES ══════ */}
      <section className="py-20 sm:py-24" style={{ background: "#F2F7F0" }}>
        <div
          className="mx-auto max-w-5xl"
          style={{ paddingLeft: "clamp(1.5rem, 5vw, 5rem)", paddingRight: "clamp(1.5rem, 5vw, 5rem)" }}
        >
          <div className="mb-12">
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-8 bg-verde-medio" />
              <span className="font-body text-[0.7rem] font-medium uppercase tracking-[0.2em] text-verde-medio">
                Lideran&ccedil;a
              </span>
            </div>
            <h2 className="max-w-xl font-display text-2xl font-bold leading-[1.1] tracking-tight text-gray-900 sm:text-3xl lg:text-4xl">
              S&oacute;cio-Diretores do <span className="text-verde-medio">Grupo Turim</span>
            </h2>
            <div className="mt-3 h-1 w-16 rounded-full bg-verde-medio/40" />
            <p className="mt-4 max-w-lg font-body text-[0.95rem] leading-relaxed text-gray-500">
              As lideran&ccedil;as por tr&aacute;s do nosso sucesso.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            <div className="overflow-hidden rounded-2xl border border-white/80 bg-white shadow-sm">
              <div className="relative h-52 w-full sm:h-72 lg:h-80">
                <Image src="/evento-diretores.webp" alt="Diretores e fam&iacute;lias" fill className="object-cover object-top" />
              </div>
              <div className="p-4 sm:p-5">
                <p className="font-body text-[0.85rem] font-semibold text-gray-800">Diretores e fam&iacute;lias</p>
                <p className="mt-0.5 font-body text-[0.72rem] text-gray-400">Celebra&ccedil;&atilde;o 30 anos</p>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/80 bg-white shadow-sm">
              <div className="relative h-52 w-full sm:h-72 lg:h-80">
                <Image src="/evento-socios2.webp" alt="S&oacute;cio-Diretores do Grupo Turim" fill className="object-cover object-top" />
              </div>
              <div className="p-5">
                <p className="font-body text-[0.85rem] font-semibold text-gray-800">S&oacute;cio-Diretores</p>
                <p className="mt-0.5 font-body text-[0.72rem] text-gray-400">Os 4 fundadores do Grupo Turim</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════ MISSÃO ══════ */}
      <section className="relative overflow-hidden" style={{ background: "linear-gradient(160deg, #14432A 0%, #1B5E3B 60%, #1a6b45 100%)" }}>
        <div
          className="mx-auto flex max-w-7xl flex-col lg:flex-row lg:items-stretch"
          style={{ paddingLeft: "clamp(1.5rem, 5vw, 5rem)", paddingRight: "clamp(1.5rem, 5vw, 0px)" }}
        >
          {/* Texto */}
          <div className="flex flex-1 flex-col justify-center py-16 sm:py-20 lg:py-24" style={{ paddingRight: "clamp(1.5rem, 3vw, 3rem)" }}>
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-8 bg-verde-claro" />
              <span className="font-body text-[0.7rem] font-medium uppercase tracking-[0.2em] text-verde-claro">
                Nossa Miss&atilde;o
              </span>
            </div>
            <h2 className="max-w-lg font-display text-xl font-bold italic leading-[1.3] text-white sm:text-2xl lg:text-3xl">
              &ldquo;Nosso compromisso com o agroneg&oacute;cio nos impulsiona a um futuro promissor, fornecendo produtos e servi&ccedil;os com excel&ecirc;ncia e tecnologia de inova&ccedil;&atilde;o.&rdquo;
            </h2>
            <div className="mt-5 h-0.5 w-12 bg-amarelo-claro" />
            <p className="mt-5 max-w-md font-body text-[0.9rem] leading-relaxed text-white/50">
              S&atilde;o 30 anos dedicados ao setor, sempre evoluindo e realizando sonhos!
            </p>
          </div>

          {/* Imagem */}
          <div className="relative h-64 w-full sm:h-80 lg:h-auto lg:w-[45%]">
            <Image
              src="/missao-trator.webp"
              alt="Trator no campo"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/30" />
          </div>
        </div>
      </section>

      {/* ══════ VÍDEOS ══════ */}
      <VideoSection />

      {/* ══════ GALERIA ══════ */}
      <section className="py-20 sm:py-24" style={{ background: "#F2F7F0" }}>
        <div
          className="mx-auto max-w-6xl"
          style={{ paddingLeft: "clamp(1.5rem, 5vw, 5rem)", paddingRight: "clamp(1.5rem, 5vw, 5rem)" }}
        >
          <div className="mb-12">
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-8 bg-verde-medio" />
              <span className="font-body text-[0.7rem] font-medium uppercase tracking-[0.2em] text-verde-medio">
                Galeria
              </span>
            </div>
            <h2 className="max-w-xl font-display text-2xl font-bold leading-[1.1] tracking-tight text-gray-900 sm:text-3xl lg:text-4xl">
              Registros do <span className="text-verde-medio">evento</span>
            </h2>
            <div className="mt-3 h-1 w-16 rounded-full bg-verde-medio/40" />
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {galeria.map((foto, i) => (
              <div
                key={i}
                className={`group relative overflow-hidden rounded-xl sm:rounded-2xl border border-white/80 bg-white shadow-sm ${
                  foto.span ? "col-span-2 sm:row-span-2" : ""
                }`}
              >
                <div className={`relative w-full overflow-hidden ${foto.span ? "h-48 sm:h-full sm:min-h-[360px]" : "h-36 sm:h-52"}`}>
                  <Image
                    src={foto.src}
                    alt={`Evento 30 anos - ${i + 1}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
                  <div className="absolute bottom-0 left-0 right-0 translate-y-full p-3 transition-transform duration-300 group-hover:translate-y-0">
                    <span className="rounded-full bg-black/50 px-3 py-1 font-body text-[0.65rem] text-white/80 backdrop-blur-sm">
                      30 Anos Grupo Turim
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ CTA FINAL ══════ */}
      <section className="bg-white py-16">
        <div className="text-center">
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-verde-medio px-8 py-3.5 font-body text-sm font-semibold text-white transition-all duration-300 hover:bg-verde-medio/80 hover:shadow-lg"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Voltar ao In&iacute;cio
          </a>
        </div>
      </section>
    </main>
  );
}

/* ── Video Section ── */

const videos = [
  { id: "U2RVYBqZWsI", title: "Festa 30 Anos", desc: "Comemora\u00E7\u00E3o dos 30 anos do Grupo Turim" },
  { id: "1JkIuEWNUak", title: "Elias Benato", desc: "S\u00F3cio-propriet\u00E1rio do Grupo Turim" },
  { id: "o87-5smQR-E", title: "Sinauri Bedin", desc: "Diretor e s\u00F3cio-propriet\u00E1rio" },
  { id: "AX984yGRY3w", title: "Giovani Piovezana", desc: "Diretor e s\u00F3cio-propriet\u00E1rio" },
  { id: "F8ReCEQNTrY", title: "Festa 30 Anos - TV Sudoeste", desc: "Produ\u00E7\u00E3o: TV Sudoeste" },
  { id: "o4qFTqYVsDs", title: "Grandes Marcas", desc: "Sucesso se constr\u00F3i em parceria" },
  { id: "tEsSAlzmRiY", title: "Grupo Turim", desc: "30 anos atendendo o agroneg\u00F3cio" },
];

function VideoSection() {
  const [activeVideo, setActiveVideo] = useState(0);

  return (
    <section className="bg-white py-20 sm:py-24">
      <div
        className="mx-auto max-w-6xl"
        style={{ paddingLeft: "clamp(1.5rem, 5vw, 5rem)", paddingRight: "clamp(1.5rem, 5vw, 5rem)" }}
      >
        <div className="mb-10">
          <div className="mb-4 flex items-center gap-3">
            <div className="h-px w-8 bg-verde-medio" />
            <span className="font-body text-[0.7rem] font-medium uppercase tracking-[0.2em] text-verde-medio">
              V&iacute;deos
            </span>
          </div>
          <h2 className="max-w-xl font-display text-2xl font-bold leading-[1.1] tracking-tight text-gray-900 sm:text-3xl lg:text-4xl">
            Assista aos nossos <span className="text-verde-medio">momentos</span>
          </h2>
          <div className="mt-3 h-1 w-16 rounded-full bg-verde-medio/40" />
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:gap-5">
          {/* Player */}
          <div className="flex-1 overflow-hidden rounded-2xl border border-gray-100 shadow-sm">
            <div className="relative aspect-video w-full">
              <iframe
                key={videos[activeVideo].id}
                src={`https://www.youtube.com/embed/${videos[activeVideo].id}?autoplay=0`}
                title={videos[activeVideo].title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
                loading="lazy"
              />
            </div>
          </div>

          {/* Lista */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:flex lg:w-[280px] lg:flex-col lg:gap-0 lg:overflow-y-auto lg:rounded-2xl lg:border lg:border-gray-100 lg:bg-gray-50/30">
            <div className="hidden px-4 py-3 lg:block">
              <span className="font-body text-[0.65rem] font-semibold uppercase tracking-wider text-gray-400">Playlist</span>
            </div>
            {videos.map((v, i) => (
              <button
                key={v.id}
                onClick={() => setActiveVideo(i)}
                className={`flex items-center gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 text-left transition-all duration-200 lg:w-full lg:border-l-2 ${
                  activeVideo === i
                    ? "rounded-xl bg-verde-medio/[0.06] lg:rounded-none lg:border-l-verde-medio lg:bg-verde-medio/[0.06]"
                    : "rounded-xl border border-gray-100 lg:rounded-none lg:border-transparent lg:border-y-0 lg:border-r-0 hover:bg-gray-50"
                }`}
              >
                <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[0.7rem] font-bold transition-colors ${
                  activeVideo === i ? "bg-verde-medio text-white" : "bg-gray-200/60 text-gray-400"
                }`}>
                  {activeVideo === i ? (
                    <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  ) : (
                    <span>{i + 1}</span>
                  )}
                </div>
                <div className="min-w-0">
                  <p className={`truncate font-body text-[0.78rem] font-semibold ${
                    activeVideo === i ? "text-verde-medio" : "text-gray-700"
                  }`}>
                    {v.title}
                  </p>
                  <p className="truncate font-body text-[0.65rem] text-gray-400">{v.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
