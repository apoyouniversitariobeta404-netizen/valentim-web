import Image from "next/image";
import BlueprintForm from "./BlueprintForm";

const ADVISORS = [
  {
    name: "David Celis",
    role: "Asesor Inmobiliario",
    photo: "/images/team/david-celis.png",
  },
  {
    name: "Julieth Rubiano",
    role: "Asesora Inmobiliaria",
    photo: "/images/team/julieth-rubiano.jpg",
  },
] as const;

export default function BlueprintSection() {
  return (
    <section
      id="blueprint"
      className="relative w-full bg-surface px-6 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-2xl text-center">
        <span className="mb-6 inline-block text-xs uppercase tracking-[0.25em] text-accent">
          Blueprint / Diagnóstico
        </span>
        <h2 className="font-serif text-3xl font-light leading-tight text-foreground sm:text-5xl">
          Antes de agendar, queremos{" "}
          <span className="italic text-accent">conocerle</span>
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-foreground/60 sm:text-base">
          Este breve diagnóstico gratuito nos permite entender su perfil,
          su presupuesto y la casa que visualiza construir, para conectarle
          de inmediato con el asesor y el proyecto correctos.
        </p>

        <div className="mx-auto mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {ADVISORS.map((advisor) => (
            <div key={advisor.name} className="flex items-center gap-3">
              <Image
                src={advisor.photo}
                alt={advisor.name}
                width={52}
                height={52}
                className="rounded-full border border-white/20 object-cover"
              />
              <div className="text-left">
                <p className="text-sm font-medium text-foreground">
                  {advisor.name}
                </p>
                <p className="text-xs text-foreground/50">{advisor.role}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-6 max-w-md text-xs uppercase tracking-[0.15em] text-foreground/40">
          Atendemos también de forma presencial en el CC. Paseo Villa del Río, Bogotá — con cita previa
        </p>
      </div>

      <div className="mx-auto mt-16 max-w-xl">
        <BlueprintForm />
      </div>
    </section>
  );
}
