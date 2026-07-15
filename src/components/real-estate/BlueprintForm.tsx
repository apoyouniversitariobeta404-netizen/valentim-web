"use client";

import { useRef, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import gsap from "gsap";
import {
  Check,
  ChevronRight,
  ChevronLeft,
  CalendarCheck,
  Loader2,
  MessageCircle,
} from "lucide-react";
import {
  blueprintSchema,
  stepFields,
  type BlueprintFormValues,
} from "@/lib/blueprint-schema";
import { submitBlueprint } from "@/lib/actions";

const STEPS = [
  { title: "Su perfil", subtitle: "Cuéntenos quién es usted." },
  { title: "Su visión", subtitle: "Defina su horizonte y la casa que imagina." },
  { title: "Contacto", subtitle: "Para enviarle su diagnóstico." },
];

const ADVISORS = [
  { name: "David Celis", phone: "573224685454", display: "322 468 5454" },
  { name: "Julieth Rubiano", phone: "573502401925", display: "350 240 1925" },
] as const;

const PROFILE_OPTIONS = [
  { value: "inversionista", label: "Inversionista" },
  { value: "primera_vivienda", label: "Primera vivienda" },
  { value: "reubicacion", label: "Reubicación" },
  { value: "patrimonio_familiar", label: "Patrimonio familiar" },
] as const;

const BUDGET_OPTIONS = [
  { value: "<150k", label: "Menos de $150k" },
  { value: "150k-350k", label: "$150k – $350k" },
  { value: "350k-750k", label: "$350k – $750k" },
  { value: ">750k", label: "Más de $750k" },
] as const;

const TIMELINE_OPTIONS = [
  { value: "inmediato", label: "Inmediato" },
  { value: "3_meses", label: "En 3 meses" },
  { value: "6_meses", label: "En 6 meses" },
  { value: "explorando", label: "Solo explorando" },
] as const;

const CONTACT_OPTIONS = [
  { value: "whatsapp", label: "WhatsApp" },
  { value: "llamada", label: "Llamada" },
  { value: "correo", label: "Correo" },
] as const;

function OptionGrid<T extends string>({
  options,
  value,
  onChange,
}: {
  options: readonly { value: T; label: string }[];
  value: T | undefined;
  onChange: (v: T) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          className={`flex items-center justify-between rounded-2xl border px-6 py-5 text-left text-sm font-medium transition-all duration-300 ${
            value === opt.value
              ? "border-accent bg-accent/10 text-foreground"
              : "border-white/15 bg-white/5 text-foreground/70 hover:border-white/30 hover:bg-white/10"
          }`}
        >
          {opt.label}
          {value === opt.value && <Check className="h-4 w-4 text-accent" />}
        </button>
      ))}
    </div>
  );
}

export default function BlueprintForm() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const {
    control,
    register,
    trigger,
    handleSubmit,
    formState: { errors },
  } = useForm<BlueprintFormValues>({
    resolver: zodResolver(blueprintSchema),
    mode: "onChange",
  });

  const animateStep = (direction: 1 | -1) => {
    if (!panelRef.current) return;
    gsap.fromTo(
      panelRef.current,
      { opacity: 0, x: 24 * direction },
      { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" }
    );
  };

  const goNext = async () => {
    const fields = stepFields[step];
    const valid = await trigger(fields);
    if (!valid) return;
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
    requestAnimationFrame(() => animateStep(1));
  };

  const goBack = () => {
    setStep((s) => Math.max(s - 1, 0));
    requestAnimationFrame(() => animateStep(-1));
  };

  const onSubmit = async (data: BlueprintFormValues) => {
    setSubmitting(true);
    setSubmitError(null);
    const result = await submitBlueprint(data);
    setSubmitting(false);
    if (!result.ok) {
      setSubmitError(result.error);
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center rounded-3xl border border-white/15 bg-white/5 px-8 py-16 text-center backdrop-blur-md">
        <span className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent/15 text-accent">
          <CalendarCheck className="h-8 w-8" />
        </span>
        <h3 className="font-serif text-2xl text-foreground">
          Diagnóstico recibido
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-foreground/70">
          Gracias por compartir su visión. Para agendar su consultoría
          privada ahora mismo, escriba directamente a su asesor asignado:
        </p>

        <div className="mt-8 flex w-full flex-col gap-4">
          {ADVISORS.map((advisor) => (
            <a
              key={advisor.phone}
              href={`https://wa.me/${advisor.phone}?text=${encodeURIComponent(
                "Hola, acabo de completar mi diagnóstico Blueprint en la web de Valentim Inmobiliaria y me gustaría agendar mi consultoría."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-white/15 bg-white/5 px-6 py-4 text-left transition-all duration-300 hover:border-accent/50 hover:bg-white/10"
            >
              <span>
                <span className="block text-sm font-medium text-foreground">
                  {advisor.name}
                </span>
                <span className="block text-xs text-foreground/50">
                  {advisor.display}
                </span>
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366]/15 text-[#25D366] transition-colors group-hover:bg-[#25D366] group-hover:text-background">
                <MessageCircle className="h-4 w-4" />
              </span>
            </a>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-xl rounded-3xl border border-white/15 bg-white/5 p-8 backdrop-blur-md sm:p-10">
      <div className="mb-10 flex items-center gap-3">
        {STEPS.map((s, i) => (
          <div key={s.title} className="flex flex-1 flex-col gap-2">
            <div
              className={`h-1 rounded-full transition-colors duration-500 ${
                i <= step ? "bg-accent" : "bg-white/15"
              }`}
            />
            <span
              className={`hidden text-xs uppercase tracking-wider sm:block ${
                i === step ? "text-foreground" : "text-foreground/40"
              }`}
            >
              {s.title}
            </span>
          </div>
        ))}
      </div>

      <div ref={panelRef}>
        <h3 className="font-serif text-2xl text-foreground sm:text-3xl">
          {STEPS[step].title}
        </h3>
        <p className="mt-2 text-sm text-foreground/60">{STEPS[step].subtitle}</p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-8 flex flex-col gap-6"
        >
          {step === 0 && (
            <Controller
              control={control}
              name="profile"
              render={({ field }) => (
                <OptionGrid
                  options={PROFILE_OPTIONS}
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />
          )}
          {errors.profile && (
            <p className="text-xs text-red-400">{errors.profile.message}</p>
          )}

          {step === 1 && (
            <>
              <div>
                <label className="mb-3 block text-xs uppercase tracking-wider text-foreground/50">
                  Rango de inversión
                </label>
                <Controller
                  control={control}
                  name="budget"
                  render={({ field }) => (
                    <OptionGrid
                      options={BUDGET_OPTIONS}
                      value={field.value}
                      onChange={field.onChange}
                    />
                  )}
                />
                {errors.budget && (
                  <p className="mt-2 text-xs text-red-400">
                    {errors.budget.message}
                  </p>
                )}
              </div>
              <div>
                <label className="mb-3 block text-xs uppercase tracking-wider text-foreground/50">
                  Horizonte de tiempo
                </label>
                <Controller
                  control={control}
                  name="timeline"
                  render={({ field }) => (
                    <OptionGrid
                      options={TIMELINE_OPTIONS}
                      value={field.value}
                      onChange={field.onChange}
                    />
                  )}
                />
                {errors.timeline && (
                  <p className="mt-2 text-xs text-red-400">
                    {errors.timeline.message}
                  </p>
                )}
              </div>
              <div>
                <label className="mb-3 block text-xs uppercase tracking-wider text-foreground/50">
                  ¿Cómo imagina la casa que construirá en su lote?
                </label>
                <textarea
                  {...register("homeVision")}
                  rows={4}
                  placeholder="Ej: una casa de descanso familiar con piscina y jardín para recibir a mis nietos..."
                  className="w-full resize-none rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-sm text-foreground placeholder:text-foreground/40 outline-none transition-colors focus:border-accent"
                />
                {errors.homeVision && (
                  <p className="mt-2 text-xs text-red-400">
                    {errors.homeVision.message}
                  </p>
                )}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div>
                <input
                  {...register("fullName")}
                  placeholder="Nombre completo"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-5 py-4 text-sm text-foreground placeholder:text-foreground/40 outline-none transition-colors focus:border-accent"
                />
                {errors.fullName && (
                  <p className="mt-2 text-xs text-red-400">
                    {errors.fullName.message}
                  </p>
                )}
              </div>
              <div>
                <input
                  {...register("email")}
                  placeholder="Correo electrónico"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-5 py-4 text-sm text-foreground placeholder:text-foreground/40 outline-none transition-colors focus:border-accent"
                />
                {errors.email && (
                  <p className="mt-2 text-xs text-red-400">
                    {errors.email.message}
                  </p>
                )}
              </div>
              <div>
                <input
                  {...register("phone")}
                  placeholder="Teléfono"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-5 py-4 text-sm text-foreground placeholder:text-foreground/40 outline-none transition-colors focus:border-accent"
                />
                {errors.phone && (
                  <p className="mt-2 text-xs text-red-400">
                    {errors.phone.message}
                  </p>
                )}
              </div>
              <div>
                <label className="mb-3 block text-xs uppercase tracking-wider text-foreground/50">
                  Canal preferido de contacto
                </label>
                <Controller
                  control={control}
                  name="preferredContact"
                  render={({ field }) => (
                    <OptionGrid
                      options={CONTACT_OPTIONS}
                      value={field.value}
                      onChange={field.onChange}
                    />
                  )}
                />
                {errors.preferredContact && (
                  <p className="mt-2 text-xs text-red-400">
                    {errors.preferredContact.message}
                  </p>
                )}
              </div>
            </>
          )}

          <div className="mt-4 flex items-center justify-between">
            <button
              type="button"
              onClick={goBack}
              disabled={step === 0}
              className="inline-flex items-center gap-1 text-sm text-foreground/50 transition-colors hover:text-foreground disabled:opacity-0"
            >
              <ChevronLeft className="h-4 w-4" />
              Atrás
            </button>

            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3.5 text-sm font-medium uppercase tracking-wider text-background transition-colors hover:bg-foreground"
              >
                Continuar
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3.5 text-sm font-medium uppercase tracking-wider text-background transition-colors hover:bg-foreground disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    Enviando
                    <Loader2 className="h-4 w-4 animate-spin" />
                  </>
                ) : (
                  <>
                    Agendar consultoría
                    <CalendarCheck className="h-4 w-4" />
                  </>
                )}
              </button>
            )}
          </div>

          {submitError && (
            <p className="text-center text-sm text-red-400">{submitError}</p>
          )}
        </form>
      </div>
    </div>
  );
}
