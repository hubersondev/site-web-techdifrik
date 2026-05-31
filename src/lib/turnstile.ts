const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

type TurnstileVerifyResponse = {
  success: boolean;
  "error-codes"?: string[];
  challenge_ts?: string;
  hostname?: string;
  action?: string;
};

export async function verifyTurnstile(
  token: string | undefined | null,
  remoteIp?: string,
): Promise<{ ok: boolean; reason?: string }> {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      return { ok: false, reason: "turnstile_not_configured" };
    }
    return { ok: true };
  }

  if (!token) return { ok: false, reason: "missing_token" };

  const params = new URLSearchParams();
  params.set("secret", secret);
  params.set("response", token);
  if (remoteIp && remoteIp !== "unknown") params.set("remoteip", remoteIp);

  try {
    const response = await fetch(VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
    });

    const data = (await response.json()) as TurnstileVerifyResponse;
    if (!data.success) {
      return {
        ok: false,
        reason: data["error-codes"]?.[0] ?? "verification_failed",
      };
    }
    return { ok: true };
  } catch {
    return { ok: false, reason: "network_error" };
  }
}
