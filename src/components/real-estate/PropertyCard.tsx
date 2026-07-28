"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, CreditCard, Ruler } from "lucide-react";
import type { Property } from "@/lib/properties";

export default function PropertyCard({ property }: { property: Property }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <article className="property-card group relative flex flex-col overflow-hidden rounded-3xl border border-foreground/10 bg-foreground/[0.03] backdrop-blur-md transition-all duration-500 hover:border-accent/40 hover:bg-foreground/[0.05]">
      <div className="relative h-72 w-full overflow-hidden">
        <div className="h-full" ref={emblaRef}>
          <div className="flex h-full">
            {property.images.map((src, i) => (
              <div key={src} className="relative h-full min-w-0 flex-[0_0_100%]">
                <Image
                  src={src}
                  alt={`${property.name} — foto ${i + 1} de ${property.location}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-accent-navy/80 via-accent-navy/5 to-accent-navy/10" />

        {property.tag && (
          <span className="absolute left-6 top-6 z-10 rounded-full border border-white/20 bg-black/40 px-4 py-1.5 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-white/90 backdrop-blur-md">
            {property.tag}
          </span>
        )}

        {property.images.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Foto anterior"
              onClick={() => emblaApi?.scrollPrev()}
              className="absolute left-3 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white/90 opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Foto siguiente"
              onClick={() => emblaApi?.scrollNext()}
              className="absolute right-3 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white/90 opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
              {property.images.map((src, i) => (
                <span
                  key={src}
                  className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                    i === selectedIndex ? "bg-accent" : "bg-white/40"
                  }`}
                />
              ))}
            </div>
          </>
        )}

        <span className="absolute right-6 top-6 z-10 rounded-full bg-black/40 px-3 py-1 text-[0.65rem] uppercase tracking-[0.25em] text-white/80 backdrop-blur-md">
          {property.type}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-5 px-7 py-8">
        <div>
          <Link href={`/lotes/${property.id}`}>
            <h3 className="font-serif text-xl font-light leading-snug text-foreground transition-colors hover:text-accent sm:text-2xl">
              {property.name}
            </h3>
          </Link>
          <p className="mt-2 text-sm text-foreground/55">{property.location}</p>
        </div>

        <p className="text-sm leading-relaxed text-foreground/60">
          {property.description}
        </p>

        <div className="flex flex-col gap-2 text-xs uppercase tracking-wider text-foreground/50">
          <span className="flex items-center gap-1.5">
            <Ruler className="h-3.5 w-3.5" />
            {property.size}
          </span>
          <span className="flex items-center gap-1.5">
            <CreditCard className="h-3.5 w-3.5" />
            {property.downPayment} · {property.financing}
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-foreground/10 pt-5">
          <span className="font-serif text-lg text-accent">
            {property.price}
          </span>
          <Link
            href={`/lotes/${property.id}`}
            className="text-xs font-medium uppercase tracking-wider text-foreground/60 transition-colors duration-300 hover:text-foreground"
          >
            Ver detalle
          </Link>
        </div>
      </div>
    </article>
  );
}
