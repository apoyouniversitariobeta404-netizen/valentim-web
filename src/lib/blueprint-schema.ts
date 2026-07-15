import { z } from "zod";

export const blueprintSchema = z.object({
  profile: z.enum(["inversionista", "primera_vivienda", "reubicacion", "patrimonio_familiar"], {
    error: "Seleccione un perfil.",
  }),
  budget: z.enum(["<150k", "150k-350k", "350k-750k", ">750k"], {
    error: "Seleccione un rango de inversión.",
  }),
  timeline: z.enum(["inmediato", "3_meses", "6_meses", "explorando"], {
    error: "Seleccione un horizonte de tiempo.",
  }),
  homeVision: z
    .string()
    .min(10, "Cuéntenos un poco más sobre la casa que imagina (mín. 10 caracteres).")
    .max(500, "Máximo 500 caracteres."),
  fullName: z.string().min(2, "Ingrese su nombre completo."),
  email: z.email("Ingrese un correo válido."),
  phone: z.string().min(7, "Ingrese un teléfono válido."),
  preferredContact: z.enum(["whatsapp", "llamada", "correo"], {
    error: "Seleccione un canal de contacto.",
  }),
});

export type BlueprintFormValues = z.infer<typeof blueprintSchema>;

export const stepFields: Record<number, (keyof BlueprintFormValues)[]> = {
  0: ["profile"],
  1: ["budget", "timeline", "homeVision"],
  2: ["fullName", "email", "phone", "preferredContact"],
};
