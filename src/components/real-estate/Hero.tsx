"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowDown, MessageCircle } from "lucide-react";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".hero-eyebrow",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.2 }
      )
        .fromTo(
          ".hero-line",
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 1, stagger: 0.12 },
          "-=0.4"
        )
        .fromTo(
          ".hero-sub",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.9 },
          "-=0.5"
        )
        .fromTo(
          ".hero-cta",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 },
          "-=0.6"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-background"
    >
      <Image
        src="/images/projects/hero/lote-real.png"
        alt="Foto real de lote urbano Valentim Inmobiliaria en Melgar, Tolima"
        fill
        priority
        className="absolute inset-0 h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-accent-navy/80 via-background/70 to-background" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80" />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-6 py-32 text-center sm:px-8">
        <span className="hero-eyebrow mb-8 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs uppercase tracking-[0.25em] text-foreground/90 backdrop-blur-md">
          <Image
            src="/images/logo.jpeg"
            alt="Valentim Servicios Inmobiliarios y Financieros"
            width={20}
            height={20}
            className="rounded-full"
          />
          Valentim Inmobiliaria · Tolima
        </span>

        <h1
          ref={headlineRef}
          className="font-serif text-4xl font-light leading-[1.08] tracking-tight text-foreground sm:text-6xl md:text-7xl"
        >
          <span className="hero-line block overflow-hidden">Hoy es un lote.</span>
          <span className="hero-line block overflow-hidden italic text-accent">
            Mañana será su hogar.
          </span>
        </h1>

        <p className="hero-sub mt-8 max-w-xl text-base font-light leading-relaxed text-foreground/70 sm:text-lg">
          Lotes urbanos, rurales y campestres en Melgar, Carmen de Apicalá y Cunday,
          con escritura individual y financiación sin intereses. Le
          acompañamos con un diagnóstico gratuito para encontrar el terreno
          donde construirá la casa que imagina para su familia.
        </p>

        <div className="hero-cta mt-12 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="#blueprint"
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-medium uppercase tracking-wider text-background transition-all duration-300 hover:bg-foreground"
          >
            Comenzar mi diagnóstico gratuito
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </a>
          <a
            href="https://wa.me/573224685454"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-sm font-medium uppercase tracking-wider text-foreground backdrop-blur-md transition-all duration-300 hover:border-white/40 hover:bg-white/10"
          >
            <MessageCircle className="h-4 w-4" />
            Atención directa por WhatsApp
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 animate-bounce text-foreground/40">
        <ArrowDown className="h-5 w-5" />
      </div>
    </section>
  );
}
