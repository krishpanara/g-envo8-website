import type { Metadata } from "next"
import { PageHero, Section } from "@/components/sections/primitives"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: "How G-enov8 Technologies collects, uses and protects personal information submitted through this website.",
  alternates: { canonical: "/privacy" },
}

/* NOTE: Template privacy notice. Have it reviewed by counsel for compliance with the
   Philippine Data Privacy Act of 2012 (RA 10173) and other applicable markets before launch. */
export default function PrivacyPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Privacy Notice" }]} eyebrow="Legal" title="Privacy Notice" description="How we collect, use and protect your personal information." />
      <Section>
        <div className="prose-article mx-auto max-w-3xl">
          <p>{site.name} (“G-enov8”, “we”) respects your privacy. This notice explains how we handle personal information submitted through {site.domain}.</p>
          <h2>Information we collect</h2>
          <ul>
            <li>Details you provide in forms: name, business email, company, position, country, contact number, industry, interests and message.</li>
            <li>With your consent, campaign attribution data (such as UTM parameters and referring site) and analytics about how the website is used.</li>
            <li>Technical information needed to operate and secure the website.</li>
          </ul>
          <h2>How we use it</h2>
          <ul>
            <li>To respond to inquiries, consultations, demo requests and partnership applications.</li>
            <li>To manage business relationships in our customer relationship management (CRM) system.</li>
            <li>To send newsletters you subscribe to (you may unsubscribe at any time).</li>
            <li>To improve our website and services, using analytics only with your consent.</li>
          </ul>
          <h2>Cookies</h2>
          <p>We use essential cookies to operate the site. Analytics cookies are only set after you select “Accept all” in the cookie banner. You can change your choice by clearing your browser storage for this site.</p>
          <h2>Sharing and retention</h2>
          <p>We do not sell personal information. We share it only with service providers that help us operate (such as hosting, CRM and email providers), under appropriate safeguards. We retain information only as long as needed for the purposes above or as required by law.</p>
          <h2>Your rights</h2>
          <p>Subject to applicable law, including the Philippine Data Privacy Act of 2012, you may request access to, correction of, or deletion of your personal information, and object to processing. Contact us at <a className="text-brand" href={`mailto:${site.email}`}>{site.email}</a>.</p>
          <h2>Contact</h2>
          <p>{site.name}, {site.address.full}.</p>
        </div>
      </Section>
    </>
  )
}
