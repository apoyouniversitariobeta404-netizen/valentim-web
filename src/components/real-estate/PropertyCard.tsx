import Image from "next/image";
import { ArrowUpRight, CreditCard, Ruler } from "lucide-react";
import type { Property } from "@/lib/properties";

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <article className="property-card group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md transition-all duration-500 hover:border-accent/40 hover:bg-white/[0.07]">
      <div className="relative h-72 w-full overflow-hidden">
        <Image
          src={property.image}
          alt={`Terreno ${property.name} — ${property.location}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />

        {property.tag && (
          <span className="absolute left-6 top-6 rounded-full border border-white/20 bg-black/40 px-4 py-1.5 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-foreground/90 backdrop-blur-md">
            {property.tag}
          </span>
        )}

        <span className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/40 text-foreground/80 backdrop-blur-md transition-all duration-300 group-hover:border-accent/60 group-hover:text-accent">
          <ArrowUpRight className="h-4 w-4" />
        </span>

        <span className="absolute bottom-5 left-6 z-10 text-[0.65rem] uppercase tracking-[0.25em] text-foreground/70">
          {property.type}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-5 px-7 py-8">
        <div>
          <h3 className="font-serif text-xl font-light leading-snug text-foreground sm:text-2xl">
            {property.name}
          </h3>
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

        <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-5">
          <span className="font-serif text-lg text-accent">
            {property.price}
          </span>
          <a
            href="#blueprint"
            className="text-xs font-medium uppercase tracking-wider text-foreground/60 transition-colors duration-300 hover:text-foreground"
          >
            Consultar
          </a>
        </div>
      </div>
    </article>
  );
}
