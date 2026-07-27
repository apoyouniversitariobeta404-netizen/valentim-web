import { z } from "zod";

export const blueprintSchema = z.object({
  profile: z.enum(["inversionista", "primera_vivienda", "patrimonio_familiar"], {
    error: "Seleccione un perfil.",
  }),
  downPayment: z.enum(["3-5", "5-8", "8+"], {
    error: "Seleccione su cuota inicial disponible.",
  }),
  timeline: z.enum(["inmediato", "3_meses", "6_meses", "explorando"], {
    error: "Seleccione cuándo quiere iniciar.",
  }),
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
  1: ["downPayment", "timeline"],
  2: ["fullName", "email", "phone", "preferredContact"],
};
