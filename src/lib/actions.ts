"use server";

import { Resend } from "resend";
import { blueprintSchema, type BlueprintFormValues } from "@/lib/blueprint-schema";

// IMPORTANTE: mientras no se verifique un dominio propio en resend.com/domains,
// la cuenta de Resend (modo sandbox) SOLO entrega correos a la dirección del
// dueño de la cuenta — isoacha@gmail.com, confirmado por el propio mensaje de
// error de Resend. Cualquier otra dirección en este array hace que Resend
// rechace el envío completo (403), no solo la ignora. Reenviar manualmente
// desde isoacha@gmail.com al equipo mientras tanto. En cuanto se verifique un
// dominio, restaurar aquí los correos reales:
// ["apoyouniversitariobeta404@gmail.com", "inmobiliariavalentim@gmail.com"]
const NOTIFY_EMAILS = ["isoacha@gmail.com"];

const PROFILE_LABELS: Record<BlueprintFormValues["profile"], string> = {
  inversionista: "Inversionista",
  primera_vivienda: "Primera vivienda",
  patrimonio_familiar: "Patrimonio familiar",
};

const DOWN_PAYMENT_LABELS: Record<BlueprintFormValues["downPayment"], string> = {
  "3-5": "$3 – $5 millones",
  "5-8": "$5 – $8 millones",
  "8+": "$8 millones o más",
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

  let resendOk = false;

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY no está configurada.");
  } else {
    const resend = new Resend(apiKey);

    // IMPORTANTE: Para que Resend envíe a correos externos (Gmail),
    // necesitas verificar un dominio propio en https://resend.com/domains
    // y cambiar RESEND_FROM_EMAIL a algo como "notificaciones@tudominio.com".
    // Mientras uses onboarding@resend.dev, solo llegará al email del owner de la cuenta Resend.
    const fromAddress =
      process.env.RESEND_FROM_EMAIL ?? "Valentim Inmobiliaria <onboarding@resend.dev>";

    const html = `
      <div style="font-family: Helvetica, Arial, sans-serif; color: #171717; line-height: 1.6;">
        <h2 style="margin-bottom: 4px;">Nuevo diagnóstico Blueprint</h2>
        <p style="color: #666; margin-top: 0;">Valentim Inmobiliaria</p>
        <table cellpadding="8" style="border-collapse: collapse; margin-top: 16px;">
          <tr><td><strong>Perfil</strong></td><td>${escapeHtml(PROFILE_LABELS[data.profile])}</td></tr>
          <tr><td><strong>Cuota inicial disponible</strong></td><td>${escapeHtml(DOWN_PAYMENT_LABELS[data.downPayment])}</td></tr>
          <tr><td><strong>Inicio de inversión</strong></td><td>${escapeHtml(TIMELINE_LABELS[data.timeline])}</td></tr>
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
        to: NOTIFY_EMAILS,
        replyTo: data.email,
        subject: `Nuevo diagnóstico Blueprint — ${data.fullName}`,
        html,
      });

      if (error) {
        console.error("Resend error:", JSON.stringify(error));
      } else {
        resendOk = true;
      }
    } catch (err) {
      console.error("Error inesperado enviando el diagnóstico por Resend:", err);
    }
  }

  // Fallback: además del envío por Resend, siempre intenta el webhook
  // (n8n / Make / Zapier) si está configurado, para no depender de un solo canal.
  let webhookOk = false;
  const webhookUrl = process.env.WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profile: PROFILE_LABELS[data.profile],
          downPayment: DOWN_PAYMENT_LABELS[data.downPayment],
          timeline: TIMELINE_LABELS[data.timeline],
          fullName: data.fullName,
          email: data.email,
          phone: data.phone,
          preferredContact: CONTACT_LABELS[data.preferredContact],
          submittedAt: new Date().toISOString(),
        }),
      });
      webhookOk = res.ok;
      if (!res.ok) {
        console.error("Webhook fallback respondió con error:", res.status);
      }
    } catch (webhookErr) {
      console.error("Webhook fallback error:", webhookErr);
    }
  }

  if (!resendOk && !webhookOk) {
    return {
      ok: false,
      error: "No se pudo enviar el diagnóstico. Intente nuevamente.",
    };
  }

  return { ok: true };
}
