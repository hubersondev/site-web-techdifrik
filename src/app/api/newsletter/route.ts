import { NextResponse } from "next/server"
import { Resend } from "resend"
import { siteConfig } from "@/lib/constants"
import { newsletterSchema } from "@/lib/schemas"
import { getClientIp, rateLimit } from "@/lib/rate-limit"
import { verifyTurnstile } from "@/lib/turnstile"

export const runtime = "nodejs"

const DEFAULT_FROM = "TECHDIFRIK <onboarding@resend.dev>"
const RATE_LIMIT = 3
const RATE_WINDOW_MS = 60 * 60 * 1000

const isDev = process.env.NODE_ENV !== "production"

function buildWelcomeEmail() {
  const subject = "Bienvenue dans la communauté TECHDIFRIK !"

  const text = [
    "Bienvenue chez TECHDIFRIK !",
    "",
    "Merci de vous être abonné à notre newsletter. Vous recevrez désormais nos dernières actualités, conseils et nouveautés produits directement dans votre boîte mail.",
    "",
    "Ce que vous allez recevoir :",
    "- Les nouveautés de CertifFNE et de nos solutions",
    "- Des analyses sur la transformation digitale en Côte d'Ivoire",
    "- Des guides pratiques pour votre entreprise",
    "",
    `Une question ? Contactez-nous à ${siteConfig.contact.email} ou au ${siteConfig.contact.phone}.`,
    "",
    "À très vite,",
    "L'équipe TECHDIFRIK",
    siteConfig.url,
  ].join("\n")

  const html = `<!doctype html>
<html lang="fr">
  <body style="margin:0;padding:0;background-color:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#1f2937;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f5;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.08);">
            <tr>
              <td style="background-color:#0a1628;padding:32px 32px 28px;text-align:center;">
                <h1 style="margin:0;color:#ffffff;font-size:24px;font-weight:700;letter-spacing:-0.01em;">
                  TECH<span style="color:#FF6B00;">DIFRIK</span>
                </h1>
                <p style="margin:8px 0 0;color:#9ca3af;font-size:13px;">Transformation digitale en Côte d'Ivoire</p>
              </td>
            </tr>
            <tr>
              <td style="padding:36px 32px 16px;">
                <h2 style="margin:0 0 12px;color:#0a1628;font-size:22px;font-weight:700;">Bienvenue !</h2>
                <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#374151;">
                  Merci de vous être abonné à notre newsletter. Vous recevrez désormais nos dernières actualités, conseils et nouveautés produits directement dans votre boîte mail.
                </p>
                <div style="background-color:#f9fafb;border-left:4px solid #155A36;padding:16px 20px;border-radius:6px;margin:24px 0;">
                  <p style="margin:0 0 8px;font-size:14px;font-weight:600;color:#0a1628;">Ce que vous allez recevoir :</p>
                  <ul style="margin:0;padding-left:20px;font-size:14px;line-height:1.7;color:#374151;">
                    <li>Les nouveautés de <strong>CertifFNE</strong> et de nos solutions</li>
                    <li>Des analyses sur la transformation digitale en Côte d'Ivoire</li>
                    <li>Des guides pratiques pour votre entreprise</li>
                  </ul>
                </div>
                <p style="margin:0 0 8px;font-size:14px;line-height:1.6;color:#374151;">
                  Une question ? Contactez-nous à
                  <a href="mailto:${siteConfig.contact.email}" style="color:#155A36;text-decoration:none;font-weight:500;">${siteConfig.contact.email}</a>
                  ou au <strong>${siteConfig.contact.phone}</strong>.
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:8px 32px 32px;">
                <table role="presentation" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="background-color:#FF6B00;border-radius:8px;">
                      <a href="${siteConfig.url}" style="display:inline-block;padding:12px 24px;color:#ffffff;text-decoration:none;font-size:14px;font-weight:600;">
                        Visiter le site
                      </a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="background-color:#f9fafb;padding:20px 32px;border-top:1px solid #e5e7eb;text-align:center;">
                <p style="margin:0;font-size:12px;color:#6b7280;line-height:1.5;">
                  © ${new Date().getFullYear()} TECHDIFRIK — ${siteConfig.contact.address}
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`

  return { subject, text, html }
}

export async function POST(request: Request) {
  const ip = getClientIp(request)
  const limit = rateLimit(`newsletter:${ip}`, RATE_LIMIT, RATE_WINDOW_MS)

  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Trop de demandes. Réessayez plus tard." },
      { status: 429, headers: { "Retry-After": String(limit.resetInSeconds) } },
    )
  }

  let raw: unknown
  try {
    raw = await request.json()
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 })
  }

  const parsed = newsletterSchema.safeParse(raw)
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]
    if (firstIssue?.message === "spam_detected") {
      return NextResponse.json({ ok: true })
    }
    return NextResponse.json(
      { error: "Adresse email invalide." },
      { status: 400 },
    )
  }

  const { email, turnstileToken } = parsed.data

  const captcha = await verifyTurnstile(turnstileToken, ip)
  if (!captcha.ok) {
    if (isDev) console.error("Newsletter: échec Turnstile —", captcha.reason)
    return NextResponse.json(
      { error: "Vérification anti-spam échouée. Rechargez la page et réessayez." },
      { status: 400 },
    )
  }

  const apiKey = process.env.RESEND_API_KEY

  if (!apiKey) {
    if (isDev) console.error("Newsletter: RESEND_API_KEY manquante.")
    return NextResponse.json({ error: "Service indisponible." }, { status: 500 })
  }

  const resend = new Resend(apiKey)

  const { error } = await resend.contacts.create({
    email,
    unsubscribed: false,
  })

  if (error) {
    const message = (error.message ?? "").toLowerCase()
    if (message.includes("already") || message.includes("exists")) {
      return NextResponse.json({ ok: true, alreadySubscribed: true })
    }
    if (isDev) console.error("Newsletter: erreur Resend contacts.create —", error)
    return NextResponse.json(
      { error: "Impossible d'enregistrer votre abonnement." },
      { status: 502 },
    )
  }

  const from = process.env.RESEND_FROM_EMAIL || DEFAULT_FROM
  const welcome = buildWelcomeEmail()
  const { error: emailError } = await resend.emails.send({
    from,
    to: [email],
    subject: welcome.subject,
    html: welcome.html,
    text: welcome.text,
  })

  if (emailError && isDev) {
    console.error("Newsletter: contact créé mais email de bienvenue échoué —", emailError)
  }

  return NextResponse.json({ ok: true })
}
