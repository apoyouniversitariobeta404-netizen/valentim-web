import BlueprintForm from "./BlueprintForm";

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
      </div>

      <div className="mx-auto mt-16 max-w-xl">
        <BlueprintForm />
      </div>
    </section>
  );
}
