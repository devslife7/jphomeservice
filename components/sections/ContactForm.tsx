"use client"

import { useState, type FormEvent } from "react"
import { ArrowRight } from "lucide-react"

type Status = "idle" | "sending" | "success" | "error"

export default function ContactForm({ children }: { children: React.ReactNode }) {
  const [service, setService] = useState("")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [message, setMessage] = useState("")
  const [website, setWebsite] = useState("")
  const [status, setStatus] = useState<Status>("idle")
  const [errorMsg, setErrorMsg] = useState("")

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (status === "sending") return
    setStatus("sending")
    setErrorMsg("")

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, service, message, website }),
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
      setStatus("error")
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong."
      )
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
      {status === "error" && <p role="alert">{errorMsg}</p>}
      <button className="btn-pill" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Request a Free Estimate"} <ArrowRight size={16} />
      </button>
    </form>
  )
}
