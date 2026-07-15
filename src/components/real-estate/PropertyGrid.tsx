"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PropertyCard from "./PropertyCard";
import { properties } from "@/lib/properties";

gsap.registerPlugin(ScrollTrigger);

export default function PropertyGrid() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".property-card",
        { opacity: 0, y: 48 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="portafolio"
      className="relative w-full bg-background px-6 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <span className="mb-6 inline-block text-xs uppercase tracking-[0.25em] text-accent">
          Portafolio de Lotes
        </span>
        <h2 className="font-serif text-3xl font-light leading-tight text-foreground sm:text-5xl">
          Terrenos hoy,{" "}
          <span className="italic text-accent">el hogar que construirá mañana</span>
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-foreground/60 sm:text-base">
          Proyectos en Melgar, Carmen de Apicalá y Cunday, en zonas de alta
          proyección de valorización. Cada lote pasa por un proceso de
          verificación antes de llegar a usted.
        </p>
      </div>

      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </section>
  );
}
