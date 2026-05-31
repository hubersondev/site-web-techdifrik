import { NextResponse } from "next/server";
import { Resend } from "resend";
import { siteConfig } from "@/lib/constants";
import { contactSchema } from "@/lib/schemas";
import { getClientIp, rateLimit } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";

export const runtime = "nodejs";

const DEFAULT_FROM = "TECHDIFRIK <onboarding@resend.dev>";
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 60 * 60 * 1000;

const isDev = process.env.NODE_ENV !== "production";

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

type ContactPayload = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
};

function buildNotificationEmail(data: ContactPayload) {
  const subject = `[Contact TECHDIFRIK] ${data.subject} — ${data.firstName} ${data.lastName}`;

  const rows: Array<[string, string]> = [
    ["Nom", `${data.firstName} ${data.lastName}`],
    ["Email", data.email],
    ["Téléphone", data.phone || "—"],
    ["Entreprise", data.company || "—"],
    ["Sujet", data.subject],
  ];

  const text = [
    "Nouveau message depuis le formulaire de contact TECHDIFRIK",
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "Message :",
    data.message,
  ].join("\n");

  const html = `<!doctype html>
<html lang="fr">
  <body style="margin:0;padding:0;background-color:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#1f2937;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f5;padding:32px 16px;">
      <tr><td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.08);">
          <tr><td style="background-color:#0a1628;padding:24px 32px;">
            <h1 style="margin:0;color:#ffffff;font-size:18px;font-weight:700;">Nouveau message — Contact TECHDIFRIK</h1>
          </td></tr>
          <tr><td style="padding:24px 32px 8px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;">
              ${rows
                .map(
                  ([k, v]) => `
              <tr>
                <td style="padding:6px 0;color:#6b7280;width:120px;vertical-align:top;">${escapeHtml(k)}</td>
                <td style="padding:6px 0;color:#0a1628;font-weight:500;">${escapeHtml(v)}</td>
              </tr>`,
                )
                .join("")}
            </table>
          </td></tr>
          <tr><td style="padding:8px 32px 32px;">
            <div style="border-left:4px solid #FF6B00;padding:12px 16px;background-color:#f9fafb;border-radius:6px;">
              <p style="margin:0 0 8px;font-size:13px;color:#6b7280;font-weight:600;">Message :</p>
              <p style="margin:0;font-size:14px;line-height:1.6;color:#374151;white-space:pre-wrap;">${escapeHtml(data.message)}</p>
            </div>
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`;

  return { subject, text, html };
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = rateLimit(`contact:${ip}`, RATE_LIMIT, RATE_WINDOW_MS);

  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Trop de demandes. Réessayez plus tard." },
      { status: 429, headers: { "Retry-After": String(limit.resetInSeconds) } },
    );
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    if (firstIssue?.message === "spam_detected") {
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json(
      { error: firstIssue?.message ?? "Données invalides." },
      { status: 400 },
    );
  }

  const data = parsed.data;

  const captcha = await verifyTurnstile(data.turnstileToken, ip);
  if (!captcha.ok) {
    if (isDev) console.error("Contact: échec Turnstile —", captcha.reason);
    return NextResponse.json(
      { error: "Vérification anti-spam échouée. Rechargez la page et réessayez." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_TO_EMAIL || siteConfig.contact.email;

  if (!apiKey) {
    if (isDev) console.error("Contact: RESEND_API_KEY manquante.");
    return NextResponse.json({ error: "Service indisponible." }, { status: 500 });
  }

  const from = process.env.RESEND_FROM_EMAIL || DEFAULT_FROM;
  const resend = new Resend(apiKey);
  const mail = buildNotificationEmail(data);

  const { error } = await resend.emails.send({
    from,
    to: [recipient],
    replyTo: data.email,
    subject: mail.subject,
    html: mail.html,
    text: mail.text,
  });

  if (error) {
    if (isDev) console.error("Contact: erreur Resend emails.send —", error);
    return NextResponse.json(
      { error: "Impossible d'envoyer votre message." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
