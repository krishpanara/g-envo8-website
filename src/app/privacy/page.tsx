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
          <p><strong>Last updated:</strong> December 2026</p>
          <p>{site.name} (“G-enov8”, “we”, “us”) respects your privacy and is committed to protecting your personal information in line with the Philippine Data Privacy Act of 2012 (Republic Act No. 10173), its implementing rules and other applicable laws. This notice explains how we collect, use, share and protect personal information submitted through {site.domain}.</p>

          <h2>Information we collect</h2>
          <ul>
            <li><strong>Information you give us:</strong> name, business email, company, position, country, contact number, industry, areas of interest and any message or proposal you send through our forms.</li>
            <li><strong>With your consent:</strong> campaign attribution data (such as UTM parameters and the referring site) and analytics about how the website is used.</li>
            <li><strong>Technical information:</strong> limited data needed to operate and secure the website, such as browser type and security logs.</li>
          </ul>
          <p>Please do not submit sensitive personal information, or confidential information about your organization, through our website forms.</p>

          <h2>How we use your information</h2>
          <ul>
            <li>To respond to inquiries, consultation and demo requests, and partnership applications.</li>
            <li>To manage our business relationship with you.</li>
            <li>To send newsletters you subscribe to. You can unsubscribe at any time.</li>
            <li>To improve our website and services, using analytics only with your consent.</li>
            <li>To protect the website against misuse and to meet legal obligations.</li>
          </ul>
          <p>We process personal information on the basis of your consent, our legitimate interest in responding to business inquiries, and compliance with legal obligations.</p>

          <h2>Cookies</h2>
          <p>We use essential cookies to operate the site. Analytics cookies are only set after you select “Accept all” in the cookie banner. You can change your choice at any time by clearing your browser storage for this site.</p>

          <h2>Sharing and international transfers</h2>
          <p>We do not sell personal information. We share it only with trusted service providers that help us operate, such as hosting, email and customer relationship management providers, under contractual and security safeguards. Some providers may process information outside the Philippines; where they do, we require protection consistent with Philippine law.</p>

          <h2>How we protect your information</h2>
          <p>We apply reasonable organizational, physical and technical security measures, including encrypted connections (HTTPS), access controls and limited access on a need-to-know basis, to protect personal information against loss, misuse and unauthorized access.</p>

          <h2>Retention</h2>
          <p>We keep personal information only for as long as needed for the purposes described above, or as required by law, and then securely delete or anonymize it.</p>

          <h2>Your rights</h2>
          <p>Under the Data Privacy Act, you have the right to be informed, to access, to object, to correct, to erasure or blocking, to data portability and to claim damages. You may withdraw your consent at any time. To exercise these rights, email us at <a className="text-brand" href={`mailto:${site.email}`}>{site.email}</a> with the subject “Data Privacy Request”. If you believe your rights have been violated, you may also file a complaint with the National Privacy Commission (privacy.gov.ph).</p>

          <h2>Confidentiality of business information</h2>
          <p>Information you share with us about your organization during inquiries, consultations and demonstrations is treated as confidential and used only to evaluate and respond to your request. Where needed, we are happy to sign a non-disclosure agreement before detailed discussions.</p>

          <h2>Changes to this notice</h2>
          <p>We may update this notice from time to time. The latest version will always be available on this page.</p>

          <h2>Contact</h2>
          <p>Data privacy inquiries: <a className="text-brand" href={`mailto:${site.email}`}>{site.email}</a></p>
          <p>{site.name}, {site.address.full}.</p>
        </div>
      </Section>
    </>
  )
}
