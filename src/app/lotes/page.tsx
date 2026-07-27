import type { Metadata } from "next";
import PropertyCard from "@/components/real-estate/PropertyCard";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { properties } from "@/lib/properties";

export const metadata: Metadata = {
  title: "Todos los lotes disponibles | Valentim Inmobiliaria",
  description:
    "Inventario completo de lotes urbanos, campestres y rurales de Valentim Inmobiliaria en Melgar, Carmen de Apicalá y Cunday, Tolima.",
};

export default function LotesPage() {
  return (
    <>
      <main className="flex flex-1 flex-col bg-background pt-32">
        <section className="px-6 pb-16 sm:px-8">
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <span className="mb-6 inline-block text-xs uppercase tracking-[0.25em] text-accent">
              Disponibilidad actual
            </span>
            <h1 className="font-serif text-3xl font-light leading-tight text-foreground sm:text-5xl">
              Todos nuestros lotes,{" "}
              <span className="italic text-accent">en un solo lugar</span>
            </h1>
            <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-foreground/60 sm:text-base">
              {properties.length} proyectos activos en Melgar, Carmen de
              Apicalá y Cunday. Cada uno con escritura individual y
              financiación directa sin intereses.
            </p>
          </div>
        </section>

        <section className="px-6 pb-24 sm:px-8 sm:pb-32">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </section>
      </main>
      <WhatsAppButton />
    </>
  );
}
