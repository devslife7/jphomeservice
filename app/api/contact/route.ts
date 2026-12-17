import { NextResponse } from "next/server"
import { Resend } from "resend"
import { contactInfo } from "@/lib/data"
import { verifyContactToken } from "@/lib/turnstile"

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim()
}

export async function POST(request: Request) {
  try {
    let body: unknown
    try {
      body = await request.json()
    } catch {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      )
    }

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      )
    }

    const { name, email, phone, service, message, website, turnstileToken } =
      body as Record<string, unknown>

    // Honeypot trap for automated spam submissions
    if (typeof website === "string" && website.trim().length > 0) {
      return NextResponse.json({ success: true })
    }

    const cleanName = typeof name === "string" ? sanitizeHeaderValue(name) : ""
    const cleanEmail =
      typeof email === "string" ? sanitizeHeaderValue(email) : ""
    const cleanPhone = typeof phone === "string" ? phone.trim() : ""
    const cleanService = typeof service === "string" ? sanitizeHeaderValue(service) : ""
    const cleanMessage = typeof message === "string" ? message.trim() : ""

    if (!cleanName || !cleanEmail || !cleanMessage) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      )
    }

    if (
      cleanName.length > 120 ||
      cleanEmail.length > 254 ||
      cleanPhone.length > 40 ||
      cleanService.length > 100 ||
      cleanMessage.length > 5000
    ) {
      return NextResponse.json(
        { error: "One or more fields exceed the allowed length." },
        { status: 400 }
      )
    }

    if (!EMAIL_REGEX.test(cleanEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      )
    }

    const verification = await verifyContactToken(turnstileToken)
    if (verification === "unavailable") {
      return NextResponse.json(
        { error: `Verification is unavailable. Please try again later or call ${contactInfo.phone}.` },
        { status: 503 }
      )
    }
    if (verification !== "valid") {
      return NextResponse.json(
        { error: "Verification failed or expired. Please verify again and resubmit." },
        { status: 400 }
      )
    }

    const apiKey = process.env.RESEND_API_KEY
    const fromEmail = process.env.RESEND_FROM_EMAIL
    const toEmail =
      process.env.RESEND_TO_EMAIL ??
      process.env.CONTACT_EMAIL ??
      contactInfo.email

    if (!apiKey || !fromEmail) {
      console.error("Contact API misconfigured: missing RESEND_API_KEY or RESEND_FROM_EMAIL")
      return NextResponse.json(
        { error: "Contact service is temporarily unavailable." },
        { status: 500 }
      )
    }

    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from: `JP Home Services <${fromEmail}>`,
      to: toEmail,
      replyTo: cleanEmail,
      subject: `New Contact Form Submission from ${cleanName}`,
      text: [
        `Name: ${cleanName}`,
        `Email: ${cleanEmail}`,
        cleanPhone ? `Phone: ${cleanPhone}` : null,
        cleanService ? `Service: ${cleanService}` : null,
        "",
        "Message:",
        cleanMessage,
      ]
        .filter((line): line is string => line !== null)
        .join("\n"),
    })

    if (error) {
      console.error("Resend error:", error)
      return NextResponse.json(
        { error: "Failed to send message. Please try again later." },
        { status: 502 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error("Contact API unexpected error:", err)
    return NextResponse.json(
      { error: "Failed to send message. Please try again later." },
      { status: 500 }
    )
  }
}
