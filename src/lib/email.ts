import { site } from "@/lib/site"
import type { InquiryPayload } from "@/lib/forms"

/**
 * Transactional email for website leads, via the Resend REST API
 * (https://resend.com/docs/api-reference/emails/send-email). No SDK needed.
 *
 * Env:
 *   RESEND_API_KEY         — enables email sending (unset = emails skipped)
 *   INQUIRY_FROM_EMAIL     — verified sender, e.g. "G-enov8 Technologies <no-reply@genov8tech.com>"
 *   INQUIRY_NOTIFY_EMAIL   — team inbox(es), comma-separated (default: site.email)
 */
type Lead = Partial<InquiryPayload> & { leadSegment: string; receivedAt: string }

const LABELS: [keyof Lead, string][] = [
  ["fullName", "Name"],
  ["email", "Business email"],
  ["company", "Company"],
  ["position", "Position"],
  ["country", "Country"],
  ["phone", "Contact number"],
  ["website", "Website"],
  ["industry", "Industry"],
  ["inquiryType", "Inquiry type"],
  ["interest", "Service / product of interest"],
  ["offering", "Technology or service offered"],
  ["partnershipModel", "Partnership model"],
  ["partnerMarket", "Partnership market"],
  ["budget", "Estimated budget"],
  ["contactMethod", "Preferred contact method"],
  ["meetingTime", "Preferred meeting time"],
  ["timezone", "Visitor time zone"],
  ["proposal", "Partnership proposal"],
  ["message", "Message / project description"],
  ["page", "Submitted from"],
  ["leadSegment", "Lead segment"],
  ["receivedAt", "Received"],
]

const esc = (v: unknown) =>
  String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)

export function emailEnabled() {
  return Boolean(process.env.RESEND_API_KEY && process.env.INQUIRY_FROM_EMAIL)
}

async function send(to: string[], subject: string, html: string, replyTo?: string) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({ from: process.env.INQUIRY_FROM_EMAIL, to, subject, html, reply_to: replyTo }),
  })
  if (!res.ok) throw new Error(`Email API responded ${res.status}: ${await res.text()}`)
}

function variantLabel(v?: string) {
  return v === "partner" ? "Partnership application" : v === "demo" ? "Product demo request" : v === "consultation" ? "Consultation request" : v === "newsletter" ? "Newsletter subscription" : "Business inquiry"
}

/** Notify the G-enov8 team about a new lead. */
export async function sendTeamNotification(lead: Lead) {
  const to = (process.env.INQUIRY_NOTIFY_EMAIL ?? site.email).split(",").map((s) => s.trim()).filter(Boolean)
  const rows = LABELS.filter(([k]) => lead[k] !== undefined && lead[k] !== "")
    .map(([k, label]) => `<tr><td style="padding:6px 12px 6px 0;color:#64748b;vertical-align:top;white-space:nowrap">${label}</td><td style="padding:6px 0;color:#172334">${esc(lead[k]).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")
  const source = lead.source && Object.keys(lead.source).length
    ? `<p style="margin:20px 0 6px;font-weight:600">Campaign attribution</p><p style="margin:0;color:#64748b">${Object.entries(lead.source).map(([k, v]) => `${esc(k)}: ${esc(v)}`).join("<br>")}</p>`
    : ""
  const subject = `New ${variantLabel(lead.variant).toLowerCase()} — ${lead.company ?? lead.email}`
  const html = `<div style="font-family:Inter,Arial,sans-serif;font-size:14px;max-width:640px">
<h2 style="color:#172334;margin:0 0 4px">${esc(variantLabel(lead.variant))}</h2>
<p style="margin:0 0 18px;color:#f47721;font-weight:600">${esc(lead.leadSegment)} lead</p>
<table style="border-collapse:collapse">${rows}</table>${source}</div>`
  await send(to, subject, html, lead.email)
}

/** Acknowledge the visitor's submission. */
export async function sendAcknowledgment(lead: Lead) {
  if (!lead.email) return
  const name = lead.fullName?.split(" ")[0]
  const newsletter = lead.variant === "newsletter"
  const subject = newsletter ? "You're subscribed to G-enov8 Insights" : "We've received your inquiry — G-enov8 Technologies"
  const body = newsletter
    ? "<p>Thank you for subscribing to G-enov8 Insights. You will receive our latest perspectives on digital transformation, AI, cloud, fintech and SME growth.</p>"
    : `<p>Thank you for contacting G-enov8 Technologies. We have received your ${esc(variantLabel(lead.variant).toLowerCase())}${lead.interest ? ` regarding <strong>${esc(lead.interest)}</strong>` : ""}.</p>
<p>A member of our team will review your details and contact you${lead.contactMethod ? ` by ${esc(lead.contactMethod.toLowerCase())}` : ""}, usually within ${lead.variant === "partner" ? "five" : "two"} business days (Philippine Time, UTC+8).</p>`
  const html = `<div style="font-family:Inter,Arial,sans-serif;font-size:15px;line-height:1.6;color:#172334;max-width:600px">
<p>${name ? `Hi ${esc(name)},` : "Hello,"}</p>${body}
<p style="margin-top:24px">Kind regards,<br><strong>G-enov8 Technologies</strong><br>
<span style="color:#64748b">${esc(site.tagline)}</span><br>
<a href="${site.url}" style="color:#f47721">${site.url.replace("https://", "")}</a></p></div>`
  await send([lead.email], subject, html, site.email)
}
