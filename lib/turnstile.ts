const siteverify = "https://challenges.cloudflare.com/turnstile/v0/siteverify"
const contactHosts = new Set(["jphomeservice.org", "www.jphomeservice.org"])
const testSecret = "1x0000000000000000000000000000000AA"

export async function verifyContactToken(token: unknown): Promise<"valid" | "invalid" | "unavailable"> {
  if (typeof token !== "string" || !token.trim() || token.length > 2048) {
    return "invalid"
  }

  const development = process.env.NODE_ENV === "development"
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim() || (development ? testSecret : "")
  if (!secret || (!development && secret === testSecret)) {
    console.error("Contact API requires a production TURNSTILE_SECRET_KEY")
    return "unavailable"
  }

  try {
    const response = await fetch(siteverify, {
      method: "POST",
      body: new URLSearchParams({ secret, response: token }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    })
    if (!response.ok) return "unavailable"

    const result = await response.json()
    if (result.success !== true) {
      const codes = result["error-codes"] ?? []
      if (codes.includes("invalid-input-secret") || codes.includes("internal-error")) {
        console.error("Turnstile verification unavailable:", codes)
        return "unavailable"
      }
      return "invalid"
    }

    // Cloudflare's test key returns a dummy hostname and omits the action.
    if (development && secret === testSecret) return "valid"
    return result.action === "contact" && contactHosts.has(result.hostname) ? "valid" : "invalid"
  } catch {
    console.error("Could not verify the contact form with Turnstile")
    return "unavailable"
  }
}
