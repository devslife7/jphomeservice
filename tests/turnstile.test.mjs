import assert from "node:assert/strict"
import { test } from "node:test"
import { verifyContactToken } from "../lib/turnstile.ts"

const valid = { success: true, action: "contact", hostname: "www.jphomeservice.org" }
const testSecret = "1x0000000000000000000000000000000AA"

test("contact form verification", async t => {
  const original = process.env
  process.env = { ...original, NODE_ENV: "production", TURNSTILE_SECRET_KEY: "test-secret" }
  t.after(() => { process.env = original })

  let reply = valid
  const fetch = t.mock.method(globalThis, "fetch", async (url, request) => {
    assert.equal(url, "https://challenges.cloudflare.com/turnstile/v0/siteverify")
    assert.equal(request.method, "POST")
    assert.equal(request.body.get("response"), "token")
    assert.equal(request.body.get("secret"), process.env.TURNSTILE_SECRET_KEY)
    return Response.json(reply)
  })

  await t.test("rejects missing or oversized tokens before contacting Cloudflare", async () => {
    for (const token of [undefined, {}, "", " ", "x".repeat(2049)]) {
      assert.equal(await verifyContactToken(token), "invalid")
    }
    assert.equal(fetch.mock.callCount(), 0)
  })

  await t.test("accepts the contact action on both production hosts", async () => {
    for (const hostname of ["jphomeservice.org", "www.jphomeservice.org"]) {
      reply = { ...valid, hostname }
      assert.equal(await verifyContactToken("token"), "valid")
    }
  })

  await t.test("rejects expired, reused, wrong-action and wrong-host tokens", async () => {
    for (const result of [
      { success: false, "error-codes": ["timeout-or-duplicate"] },
      { ...valid, action: "other" },
      { ...valid, hostname: "other.example" },
      { success: true },
    ]) {
      reply = result
      assert.equal(await verifyContactToken("token"), "invalid")
    }
  })

  await t.test("fails closed when Cloudflare is offline or the secret is missing", async () => {
    fetch.mock.mockImplementationOnce(async () => { throw new Error("Offline") })
    assert.equal(await verifyContactToken("token"), "unavailable")
    delete process.env.TURNSTILE_SECRET_KEY
    assert.equal(await verifyContactToken("token"), "unavailable")
  })

  await t.test("allows the dummy configuration only during development", async () => {
    process.env.TURNSTILE_SECRET_KEY = testSecret
    reply = { success: true, hostname: "example.com" }
    assert.equal(await verifyContactToken("token"), "unavailable")
    process.env.NODE_ENV = "development"
    assert.equal(await verifyContactToken("token"), "valid")
  })
})
