"use server";

import { Resend } from "resend";
import { blueprintSchema, type BlueprintFormValues } from "@/lib/blueprint-schema";

const NOTIFY_EMAIL = "apoyouniversitariobeta404@gmail.com";

const PROFILE_LABELS: Record<BlueprintFormValues["profile"], string> = {
  inversionista: "Inversionista",
  primera_vivienda: "Primera vivienda",
  reubicacion: "Reubicación",
  patrimonio_familiar: "Patrimonio familiar",
};

const BUDGET_LABELS: Record<BlueprintFormValues["budget"], string> = {
  "<150k": "Menos de $150k",
  "150k-350k": "$150k – $350k",
  "350k-750k": "$350k – $750k",
  ">750k": "Más de $750k",
};

const TIMELINE_LABELS: Record<BlueprintFormValues["timeline"], string> = {
  inmediato: "Inmediato",
  "3_meses": "En 3 meses",
  "6_meses": "En 6 meses",
  explorando: "Solo explorando",
};

const CONTACT_LABELS: Record<BlueprintFormValues["preferredContact"], string> = {
  whatsapp: "WhatsApp",
  llamada: "Llamada",
  correo: "Correo",
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export type SubmitBlueprintResult =
  | { ok: true }
  | { ok: false; error: string };

export async function submitBlueprint(
  raw: BlueprintFormValues
): Promise<SubmitBlueprintResult> {
  const parsed = blueprintSchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false, error: "Los datos enviados no son válidos." };
  }
  const data = parsed.data;

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY no está configurada.");
    return {
      ok: false,
      error: "El servicio de notificaciones no está configurado.",
    };
  }

  const resend = new Resend(apiKey);

  const fromAddress =
    process.env.RESEND_FROM_EMAIL ?? "Valentim Inmobiliaria <onboarding@resend.dev>";

  const html = `
    <div style="font-family: Helvetica, Arial, sans-serif; color: #171717; line-height: 1.6;">
      <h2 style="margin-bottom: 4px;">Nuevo diagnóstico Blueprint</h2>
      <p style="color: #666; margin-top: 0;">Valentim Inmobiliaria</p>
      <table cellpadding="8" style="border-collapse: collapse; margin-top: 16px;">
        <tr><td><strong>Perfil</strong></td><td>${escapeHtml(PROFILE_LABELS[data.profile])}</td></tr>
        <tr><td><strong>Presupuesto</strong></td><td>${escapeHtml(BUDGET_LABELS[data.budget])}</td></tr>
        <tr><td><strong>Horizonte</strong></td><td>${escapeHtml(TIMELINE_LABELS[data.timeline])}</td></tr>
        <tr><td><strong>Visión de su casa</strong></td><td>${escapeHtml(data.homeVision)}</td></tr>
        <tr><td><strong>Nombre</strong></td><td>${escapeHtml(data.fullName)}</td></tr>
        <tr><td><strong>Email</strong></td><td>${escapeHtml(data.email)}</td></tr>
        <tr><td><strong>Teléfono</strong></td><td>${escapeHtml(data.phone)}</td></tr>
        <tr><td><strong>Contacto preferido</strong></td><td>${escapeHtml(CONTACT_LABELS[data.preferredContact])}</td></tr>
      </table>
    </div>
  `;

  try {
    const { error } = await resend.emails.send({
      from: fromAddress,
      to: NOTIFY_EMAIL,
      replyTo: data.email,
      subject: `Nuevo diagnóstico Blueprint — ${data.fullName}`,
      html,
    });

    if (error) {
      console.error("Resend error:", error);
      return { ok: false, error: "No se pudo enviar el diagnóstico. Intente nuevamente." };
    }

    return { ok: true };
  } catch (err) {
    console.error("Error inesperado enviando el diagnóstico:", err);
    return { ok: false, error: "No se pudo enviar el diagnóstico. Intente nuevamente." };
  }
}
