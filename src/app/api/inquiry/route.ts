import { validateInquiry, type InquiryPayload } from "@/lib/forms"
import { emailEnabled, sendAcknowledgment, sendTeamNotification } from "@/lib/email"

/**
 * Lead capture endpoint for all website forms (contact, consultation, demo,
 * partnership, newsletter).
 *
 * CRM-ready: set INQUIRY_WEBHOOK_URL (e.g. a HubSpot / Zoho / Make / Zapier /
 * n8n webhook) and every validated lead is forwarded as JSON with a
 * `leadSegment` for routing.
 *
 * Email: set RESEND_API_KEY + INQUIRY_FROM_EMAIL (and optionally
 * INQUIRY_NOTIFY_EMAIL) to notify the team and send the visitor an
 * acknowledgment. See src/lib/email.ts.
 */
export async function POST(request: Request) {
  let body: Partial<InquiryPayload>
  try {
    body = await request.json()
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 })
  }

  // Honeypot: bots fill hidden fields. Pretend success, store nothing.
  if (body.company_url) return Response.json({ ok: true })

  const errors = validateInquiry(body)
  if (Object.keys(errors).length) {
    return Response.json({ ok: false, errors }, { status: 422 })
  }

  const lead = {
    ...body,
    company_url: undefined,
    leadSegment: segment(body),
    receivedAt: new Date().toISOString(),
    // Attribution is only kept when the visitor consented.
    source: body.consent ? body.source : undefined,
  }

  const webhook = process.env.INQUIRY_WEBHOOK_URL
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(lead),
      })
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`)
    } catch (err) {
      console.error("[inquiry] CRM forwarding failed", err)
      return Response.json({ ok: false, error: "We could not submit your inquiry. Please email us directly." }, { status: 502 })
    }
  } else {
    console.info("[inquiry] New lead (configure INQUIRY_WEBHOOK_URL to forward):", lead.leadSegment, lead.email)
  }

  if (emailEnabled()) {
    // Email failures are logged but never block the visitor's confirmation.
    const results = await Promise.allSettled([sendTeamNotification(lead), sendAcknowledgment(lead)])
    for (const r of results) if (r.status === "rejected") console.error("[inquiry] Email failed", r.reason)
  }

  return Response.json({ ok: true })
}

function segment(p: Partial<InquiryPayload>): "enterprise" | "product" | "sme" | "partner" | "newsletter" {
  if (p.variant === "newsletter") return "newsletter"
  if (p.variant === "partner" || /partner|reseller/i.test(p.inquiryType ?? "")) return "partner"
  if (p.variant === "demo" || /SaaS|GEN /i.test(`${p.inquiryType} ${p.interest}`)) return "product"
  if (/SME|Cooperative/i.test(`${p.industry} ${p.interest}`)) return "sme"
  return "enterprise"
}
