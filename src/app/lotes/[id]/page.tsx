import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, CreditCard, MessageCircle, Ruler } from "lucide-react";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { properties } from "@/lib/properties";

type Props = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return properties.map((property) => ({ id: property.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const property = properties.find((p) => p.id === id);
  if (!property) return {};

  return {
    title: `${property.name} | Valentim Inmobiliaria`,
    description: property.description,
  };
}

export default async function PropertyDetailPage({ params }: Props) {
  const { id } = await params;
  const property = properties.find((p) => p.id === id);

  if (!property) notFound();

  return (
    <>
      <main className="flex flex-1 flex-col bg-background pt-32">
        <section className="px-6 pb-10 sm:px-8">
          <div className="mx-auto max-w-5xl">
            <Link
              href="/lotes"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-foreground/50 transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Volver a todos los lotes
            </Link>
          </div>
        </section>

        <section className="px-6 sm:px-8">
          <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-3">
            {property.images.map((src, i) => (
              <div
                key={src}
                className={`relative h-72 overflow-hidden rounded-3xl border border-foreground/10 sm:h-96 ${
                  i === 0 ? "sm:col-span-2 sm:row-span-2" : ""
                }`}
              >
                <Image
                  src={src}
                  alt={`${property.name} — foto ${i + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="object-cover"
                  priority={i === 0}
                />
              </div>
            ))}
          </div>
        </section>

        <section className="px-6 py-16 sm:px-8">
          <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-[1.4fr_1fr]">
            <div>
              {property.tag && (
                <span className="mb-4 inline-block rounded-full border border-foreground/20 bg-foreground/[0.03] px-4 py-1.5 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-foreground/80">
                  {property.tag}
                </span>
              )}
              <h1 className="font-serif text-3xl font-light leading-tight text-foreground sm:text-5xl">
                {property.name}
              </h1>
              <p className="mt-3 text-sm text-foreground/55">
                {property.location}
              </p>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-foreground/70">
                {property.description}
              </p>

              <div className="mt-10 flex flex-col gap-4 text-sm text-foreground/60 sm:flex-row sm:gap-10">
                <span className="flex items-center gap-2">
                  <Ruler className="h-4 w-4 text-accent" />
                  {property.size}
                </span>
                <span className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4 text-accent" />
                  {property.downPayment} · {property.financing}
                </span>
              </div>

              <ul className="mt-10 flex flex-col gap-3">
                {property.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 text-sm text-foreground/70"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                      <Check className="h-3 w-3" />
                    </span>
                    {highlight}
                  </li>
                ))}
              </ul>

              <div className="mt-12 rounded-3xl border border-foreground/10 bg-foreground/[0.03] p-8 backdrop-blur-md">
                <h2 className="font-serif text-xl font-light text-foreground sm:text-2xl">
                  Ficha Técnica
                </h2>
                <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3">
                  {property.specs.map((spec) => (
                    <div key={spec.label}>
                      <dt className="text-xs uppercase tracking-wider text-foreground/50">
                        {spec.label}
                      </dt>
                      <dd className="mt-1.5 text-sm text-foreground">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <aside className="h-fit rounded-3xl border border-foreground/15 bg-foreground/[0.03] p-8 backdrop-blur-md">
              <span className="text-xs uppercase tracking-[0.2em] text-foreground/50">
                Precio
              </span>
              <p className="mt-2 font-serif text-3xl text-accent">
                {property.price}
              </p>

              <a
                href="/#blueprint"
                className="mt-8 flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 text-sm font-medium uppercase tracking-wider text-background transition-colors hover:bg-foreground"
              >
                Iniciar mi diagnóstico
              </a>
              <a
                href={`https://wa.me/573224685454?text=${encodeURIComponent(
                  `Hola, quiero más información sobre ${property.name}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center justify-center gap-2 rounded-full border border-foreground/20 bg-foreground/[0.03] px-6 py-4 text-sm font-medium uppercase tracking-wider text-foreground backdrop-blur-md transition-all duration-300 hover:border-foreground/30 hover:bg-foreground/[0.06]"
              >
                <MessageCircle className="h-4 w-4" />
                Preguntar por WhatsApp
              </a>
            </aside>
          </div>
        </section>
      </main>
      <WhatsAppButton />
    </>
  );
}
