"use client"

import { useRef, useState, type FormEvent } from "react"
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile"
import { ArrowRight } from "lucide-react"
import { contactInfo } from "@/lib/data"

type Status = "idle" | "sending" | "success" | "error"

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ||
  (process.env.NODE_ENV === "development" ? "1x00000000000000000000AA" : "")

export default function ContactForm({ children }: { children: React.ReactNode }) {
  const [service, setService] = useState("")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [message, setMessage] = useState("")
  const [website, setWebsite] = useState("")
  const [status, setStatus] = useState<Status>("idle")
  const [errorMsg, setErrorMsg] = useState("")
  const widget = useRef<TurnstileInstance>(null)
  const [turnstileToken, setTurnstileToken] = useState("")
  const [verificationFailed, setVerificationFailed] = useState(false)

  function handleVerificationError() {
    setTurnstileToken("")
    setVerificationFailed(true)
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (status === "sending" || !turnstileToken) return
    setStatus("sending")
    setErrorMsg("")

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, service, message, website, turnstileToken }),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => null)
        throw new Error(data?.error || "Something went wrong.")
      }

      setStatus("success")
      setName("")
      setEmail("")
      setPhone("")
      setMessage("")
      setWebsite("")
      setService("")
    } catch (err) {
      // Even a failed delivery can consume the single-use token.
      widget.current?.reset()
      setStatus("error")
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong."
      )
    } finally {
      setTurnstileToken("")
    }
  }

  if (status === "success") {
    return (
      <div role="status">
        <p className="form-status">Thank you! We received your request and will be in touch soon.</p>
        <button type="button" className="btn-pill mt-6" onClick={() => setStatus("idle")}>
          Send Another Message
        </button>
      </div>
    )
  }

  if (!siteKey) {
    return (
      <p role="status">
        The form is temporarily unavailable. Call{" "}
        <a className="underline" href={contactInfo.phoneHref}>{contactInfo.phone}</a> for a free estimate.
      </p>
    )
  }

  return (
    <form className="quote-form" method="post" onSubmit={handleSubmit} aria-labelledby="quote-heading">
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off"
          value={website} onChange={e => setWebsite(e.target.value)} />
      </div>
      <label className="field-group">
        <span className="field-label">Full Name *</span>
        <input className="field-control" id="name" name="name" required maxLength={120}
          autoComplete="name" value={name} onChange={e => setName(e.target.value)} />
      </label>
      <label className="field-group">
        <span className="field-label">Phone</span>
        <input className="field-control" id="phone" name="phone" type="tel" maxLength={40}
          autoComplete="tel" value={phone} onChange={e => setPhone(e.target.value)} />
      </label>
      <label className="field-group">
        <span className="field-label">Email *</span>
        <input className="field-control" id="email" name="email" type="email" required maxLength={254}
          autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} />
      </label>
      <label className="field-group">
        <span className="field-label">Service</span>
        <select className="field-control" id="service-select" name="service"
          value={service} onChange={e => setService(e.target.value)}>
          <option value="">Select a service</option>
          {children}
          <option>Kitchen or Bathroom Remodel</option>
          <option>Whole Home Remodel</option>
          <option>Other or Multiple Services</option>
        </select>
      </label>
      <label className="field-group">
        <span className="field-label">Message *</span>
        <textarea className="field-control" id="message" name="message" required maxLength={5000}
          placeholder="Tell us about your project and where you’re located."
          value={message} onChange={e => setMessage(e.target.value)} />
      </label>
      <Turnstile
        ref={widget}
        siteKey={siteKey}
        className="self-center"
        options={{ action: "contact", size: "flexible", theme: "light" }}
        onSuccess={token => {
          setVerificationFailed(false)
          setTurnstileToken(token)
        }}
        onExpire={() => setTurnstileToken("")}
        onTimeout={() => setTurnstileToken("")}
        onError={handleVerificationError}
        onUnsupported={handleVerificationError}
        scriptOptions={{ onError: handleVerificationError }}
      />
      {verificationFailed && (
        <p role="alert">
          Verification failed. Please reload the page or call{" "}
          <a className="underline" href={contactInfo.phoneHref}>{contactInfo.phone}</a>.
        </p>
      )}
      {status === "error" && <p role="alert">{errorMsg}</p>}
      <button className="btn-pill" type="submit" disabled={status === "sending" || !turnstileToken}>
        {status === "sending" ? "Sending…" : "Request a Free Estimate"} <ArrowRight size={16} />
      </button>
    </form>
  )
}
