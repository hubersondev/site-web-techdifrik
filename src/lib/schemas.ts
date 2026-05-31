import { z } from "zod";

export const HONEYPOT_FIELD = "website";
export const TURNSTILE_FIELD = "turnstileToken";

const honeypot = z
  .string()
  .max(0, { message: "spam_detected" })
  .optional()
  .or(z.literal(""));

const turnstileToken = z.string().max(2048).optional().or(z.literal(""));

export const newsletterSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  [HONEYPOT_FIELD]: honeypot,
  [TURNSTILE_FIELD]: turnstileToken,
});

export const contactSchema = z.object({
  firstName: z.string().trim().min(1, "Prénom requis").max(80),
  lastName: z.string().trim().min(1, "Nom requis").max(80),
  email: z.string().trim().toLowerCase().email().max(254),
  phone: z
    .string()
    .trim()
    .max(40)
    .regex(/^[\d\s+()\-.]*$/, "Numéro invalide")
    .optional()
    .or(z.literal("")),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  subject: z.string().trim().min(1, "Sujet requis").max(120),
  message: z.string().trim().min(10, "Message trop court").max(5000),
  [HONEYPOT_FIELD]: honeypot,
  [TURNSTILE_FIELD]: turnstileToken,
});

export type ContactInput = z.infer<typeof contactSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
