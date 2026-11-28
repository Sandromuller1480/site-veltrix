"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useCallback } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.8 22v-8.1h2.8l.4-3.2h-3.2v-2c0-.9.3-1.6 1.7-1.6h1.7V4.2c-.3 0-1.3-.2-2.6-.2-2.6 0-4.4 1.6-4.4 4.5v2.2H7.3v3.2h2.9V22h3.6Z" />
    </svg>
  );
}

const SLIDES = [
  {
    id: "sites",
    label: "Desenvolvimento\nde Sites",
    sublabel:
      "Criamos sites modernos, rápidos e com identidade visual alinhada ao seu negócio.",
    image: "/imagens/hero/desenvolvimento-de-sites.png",
    mobileImage: "/imagens/hero/mobile/desenvolvimento-de-sites.webp",
    accent: "#00C8FF",
  },
  {
    id: "sistemas",
    label: "Desenvolvimento\nde Sistemas",
    sublabel:
      "Sistemas sob medida para automatizar processos e impulsionar sua operação.",
    image: "/imagens/hero/desenvolvimento-de-sistemas.png",
    mobileImage: "/imagens/hero/mobile/desenvolvimento-de-sistemas.webp",
    accent: "#0066FF",
  },
  {
    id: "aplicativos",
    label: "Desenvolvimento\nde Aplicativos",
    sublabel:
      "Aplicativos iOS e Android com experiência fluida e design que converte.",
    image: "/imagens/hero/desenvolvimento-de-aplicativos.png",
    mobileImage: "/imagens/hero/mobile/desenvolvimento-de-aplicativos.webp",
    accent: "#FF8500",
  },
  {
    id: "prototipo",
    label: "Protótipo\nGratuíto",
    sublabel:
      "Receba uma demonstração interativa do seu produto antes de qualquer investimento.",
    image: "/imagens/hero/prototipo-gratuito.png",
    mobileImage: "/imagens/hero/mobile/prototipo-gratuito.webp",
    accent: "#00C8FF",
  },
];

const INTERVAL_MS = 5000;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((next: number) => {
    // reset & restart interval on manual nav
    if (intervalRef.current) clearInterval(intervalRef.current);
    setVisible(false);
    timeoutRef.current = setTimeout(() => {
      setCurrent(next);
      setVisible(true);
    }, 550);
  }, []);

  // Auto-play loop
  useEffect(() => {
    const tick = () => {
      setCurrent((prev) => {
        const next = (prev + 1) % SLIDES.length;
        setVisible(false);
        timeoutRef.current = setTimeout(() => {
          setCurrent(next);
          setVisible(true);
        }, 550);
        return prev;
      });
    };

    intervalRef.current = setInterval(tick, INTERVAL_MS);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const slide = SLIDES[current];

  return (
    <section
      id="inicio"
      className="relative overflow-hidden"
      aria-label="Apresentação inicial da VELTRIX"
    >
      {/* ══════════════════════════════════════════════
          DESKTOP: imagem full-bleed + texto sobreposto
          ══════════════════════════════════════════════ */}
      <div className="hidden lg:block relative w-full" style={{ minHeight: "92vh" }}>

        {/* Imagem de fundo – cobre 100% da section */}
        <Image
          key={slide.id}
          src={slide.image}
          alt={slide.label.replace("\n", " ")}
          fill
          sizes="100vw"
          className="object-cover object-center hero-slide-img"
          priority={current === 0}
          quality={90}
        />

        {/* Gradiente escuro sobre a esquerda para legibilidade do texto */}
        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(to right, rgba(3,8,23,0.92) 0%, rgba(3,8,23,0.80) 40%, rgba(3,8,23,0.35) 65%, transparent 100%)",
          }}
        />

        {/* Gradiente sutil no rodapé para integrar com a próxima seção */}
        <div
          className="absolute bottom-0 inset-x-0 h-28 z-10"
          style={{ background: "linear-gradient(to top, #030817, transparent)" }}
        />

        {/* Conteúdo sobreposto (esquerda) */}
        <div className="absolute inset-0 z-20 flex items-center">
          <div className="max-w-7xl mx-auto px-8 lg:px-12 w-full pt-28">
            <div className="max-w-xl">

              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#07142B]/80 border border-[#00C8FF]/30 backdrop-blur-md mb-7 shadow-[0_0_20px_rgba(0,200,255,0.15)]">
                <span className="w-2 h-2 rounded-full bg-[#00C8FF] animate-pulse" />
                <span className="text-xs font-semibold tracking-wide text-[#00C8FF]">
                  SOLUÇÕES DIGITAIS
                </span>
              </div>

              {/* Título dinâmico */}
              <h1
                className="font-heading text-5xl xl:text-6xl font-extrabold text-white tracking-tight leading-[1.12] mb-5"
                style={{
                  opacity: visible ? 1 : 0,
                  filter: visible ? "blur(0px)" : "blur(10px)",
                  transform: visible ? "translateY(0)" : "translateY(14px)",
                  transition:
                    "opacity 0.55s ease, filter 0.55s ease, transform 0.55s ease",
                }}
              >
                {slide.label.split("\n").map((line, i) =>
                  i === 1 ? (
                    <span
                      key={i}
                      className="bg-gradient-to-r from-[#00C8FF] via-[#0066FF] to-[#FF8500] bg-clip-text text-transparent block"
                    >
                      {line}
                    </span>
                  ) : (
                    <span key={i} className="block">
                      {line}
                    </span>
                  )
                )}
              </h1>

              {/* Subtexto */}
              <p
                className="text-lg text-[#C8D8EC] leading-relaxed mb-9"
                style={{
                  opacity: visible ? 1 : 0,
                  filter: visible ? "blur(0px)" : "blur(6px)",
                  transform: visible ? "translateY(0)" : "translateY(8px)",
                  transition:
                    "opacity 0.55s ease 0.07s, filter 0.55s ease 0.07s, transform 0.55s ease 0.07s",
                }}
              >
                {slide.sublabel}
              </p>

              {/* Botões */}
              <div className="flex flex-row items-center gap-4 mb-10">
                <Link
                  href="#projetos"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-white bg-[#07142B]/80 border border-[#00C8FF]/40 hover:border-[#00C8FF] hover:bg-[#0066FF]/20 transition-all duration-300 backdrop-blur-md shadow-[0_4px_20px_rgba(0,102,255,0.2)] hover:shadow-[0_4px_25px_rgba(0,200,255,0.35)] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00C8FF]"
                >
                  <span>Conhecer projetos</span>
                  <ArrowRight className="w-4 h-4 text-[#00C8FF]" />
                </Link>

              </div>

              {/* Dots de navegação */}
              <div className="flex items-center gap-2" role="tablist" aria-label="Navegação dos slides">
                {SLIDES.map((s, i) => (
                  <button
                    key={s.id}
                    role="tab"
                    aria-selected={i === current}
                    aria-label={`Slide ${s.label.replace("\n", " ")}`}
                    onClick={() => goTo(i)}
                    className="relative h-1 rounded-full overflow-hidden transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00C8FF]"
                    style={{
                      width: i === current ? 36 : 12,
                      background: "rgba(255,255,255,0.20)",
                    }}
                  >
                    {i === current && (
                      <span
                        className="absolute inset-y-0 left-0 rounded-full"
                        style={{
                          background: slide.accent,
                          animation: `slideProgress ${INTERVAL_MS}ms linear`,
                        }}
                      />
                    )}
                  </button>
                ))}
              </div>

            </div>
          </div>
        </div>

        <aside
          className="absolute bottom-8 right-24 xl:right-28 z-30 flex items-center gap-3 rounded-full border border-white/10 bg-[#07142B]/80 px-4 py-2.5 shadow-[0_8px_30px_rgba(0,0,0,0.35)] backdrop-blur-md"
          aria-label="Redes sociais da VELTRIX"
        >
          <span className="text-xs font-medium text-[#C8D8EC]">
            Siga a VELTRIX nas redes sociais
          </span>
          <div className="flex items-center gap-2">
            <a
              href="https://www.instagram.com/veltrix.dev.web/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Seguir a VELTRIX no Instagram"
              title="Instagram da VELTRIX"
              className="inline-flex size-9 items-center justify-center rounded-full border border-[#00C8FF]/30 bg-[#030817]/80 text-[#00C8FF] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00C8FF] hover:bg-[#00C8FF]/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00C8FF]"
            >
              <InstagramIcon className="size-4" />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61590491814910"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Seguir a VELTRIX no Facebook"
              title="Facebook da VELTRIX"
              className="inline-flex size-9 items-center justify-center rounded-full border border-[#0066FF]/40 bg-[#030817]/80 text-[#4D8DFF] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#4D8DFF] hover:bg-[#0066FF]/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8DFF]"
            >
              <FacebookIcon className="size-4" />
            </a>
          </div>
        </aside>
      </div>

      {/* ══════════════════════════════════════════════
          MOBILE / TABLET: layout empilhado
          ══════════════════════════════════════════════ */}
      <div className="lg:hidden flex flex-col pb-16">
        <div className="relative w-full overflow-hidden">
          <Image
            key={`mob-${slide.id}`}
            src={slide.mobileImage}
            alt={`Imagem ilustrativa para ${slide.label.replace("\n", " ")}`}
            width={941}
            height={1672}
            sizes="100vw"
            className="w-full h-auto block"
            priority={current === 0}
          />
          <div className="absolute inset-x-0 top-[14%] z-10 flex justify-center px-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#07142B]/90 px-4 py-1.5 shadow-[0_0_20px_rgba(0,200,255,0.15)] backdrop-blur-md border border-[#00C8FF]/25">
              <span className="w-2 h-2 rounded-full bg-[#00C8FF] animate-pulse" />
              <span className="text-xs font-semibold tracking-wide text-[#00C8FF]">
                SOLUÇÕES DIGITAIS
              </span>
            </div>
          </div>
          <h1
            className="absolute inset-x-4 top-[23%] z-10 text-center font-heading text-[clamp(1.65rem,7vw,2.5rem)] font-extrabold leading-[1.12] tracking-tight"
            style={{
              opacity: visible ? 1 : 0,
              filter: visible ? "blur(0px)" : "blur(8px)",
              transform: visible ? "translateY(0)" : "translateY(12px)",
              transition: "opacity 0.55s ease, filter 0.55s ease, transform 0.55s ease",
            }}
          >
            {slide.label.split("\n").map((line, i) =>
              i === 1 ? (
                <span
                  key={i}
                  className="bg-gradient-to-r from-[#00C8FF] via-[#0066FF] to-[#FF8500] bg-clip-text text-transparent block"
                >
                  {line}
                </span>
              ) : (
                <span key={i} className="block">{line}</span>
              )
            )}
          </h1>
        </div>

        <div className="px-4 pt-6 sm:px-6">
          <p
            className="text-base text-[#AAB8CD] leading-relaxed mb-8 text-center"
            style={{
              opacity: visible ? 1 : 0,
              filter: visible ? "blur(0px)" : "blur(6px)",
              transform: visible ? "translateY(0)" : "translateY(8px)",
              transition: "opacity 0.55s ease 0.07s, filter 0.55s ease 0.07s, transform 0.55s ease 0.07s",
            }}
          >
            {slide.sublabel}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-8">
            <Link
              href="#projetos"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-white bg-[#07142B] border border-[#00C8FF]/40 hover:border-[#00C8FF] hover:bg-[#0066FF]/15 transition-all duration-300 shadow-[0_4px_20px_rgba(0,102,255,0.2)] hover:-translate-y-0.5 focus:outline-none"
            >
              <span>Conhecer projetos</span>
              <ArrowRight className="w-4 h-4 text-[#00C8FF]" />
            </Link>

          </div>

          <div className="flex items-center justify-center gap-2" role="tablist">
            {SLIDES.map((s, i) => (
              <button
                key={s.id}
                role="tab"
                aria-selected={i === current}
                aria-label={`Slide ${s.label.replace("\n", " ")}`}
                onClick={() => goTo(i)}
                className="relative h-1 rounded-full overflow-hidden transition-all duration-300 focus:outline-none"
                style={{
                  width: i === current ? 36 : 12,
                  background: "rgba(255,255,255,0.18)",
                }}
              >
                {i === current && (
                  <span
                    className="absolute inset-y-0 left-0 rounded-full"
                    style={{
                      background: slide.accent,
                      animation: `slideProgress ${INTERVAL_MS}ms linear`,
                    }}
                  />
                )}
              </button>
            ))}
          </div>

          <aside
            className="mt-8 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#07142B]/80 px-4 py-3 shadow-[0_8px_30px_rgba(0,0,0,0.3)] backdrop-blur-md"
            aria-label="Redes sociais da VELTRIX"
          >
            <span className="text-xs font-medium leading-snug text-[#C8D8EC]">
              Siga a VELTRIX nas redes sociais
            </span>
            <div className="flex shrink-0 items-center gap-2">
              <a
                href="https://www.instagram.com/veltrix.dev.web/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Seguir a VELTRIX no Instagram"
                className="inline-flex size-10 items-center justify-center rounded-full border border-[#00C8FF]/30 bg-[#030817]/80 text-[#00C8FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00C8FF]"
              >
                <InstagramIcon className="size-5" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61590491814910"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Seguir a VELTRIX no Facebook"
                className="inline-flex size-10 items-center justify-center rounded-full border border-[#0066FF]/40 bg-[#030817]/80 text-[#4D8DFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8DFF]"
              >
                <FacebookIcon className="size-5" />
              </a>
            </div>
          </aside>
        </div>
      </div>

      {/* Keyframes */}
      <style>{`
        @keyframes slideProgress {
          from { width: 0% }
          to   { width: 100% }
        }
        .hero-slide-img {
          animation: heroFadeIn 0.7s cubic-bezier(0.22,1,0.36,1) both;
        }
        @keyframes heroFadeIn {
          from {
            opacity: 0;
            filter: blur(16px);
            transform: scale(1.04);
          }
          to {
            opacity: 1;
            filter: blur(0px);
            transform: scale(1);
          }
        }
      `}</style>
    </section>
  );
}
