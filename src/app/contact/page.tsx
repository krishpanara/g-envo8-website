import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Clock, Globe, Mail, MapPin, Sparkles } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { PageHero, Section } from "@/components/sections/primitives"
import { ContactTabs } from "@/components/forms/contact-tabs"
import { FacebookIcon, LinkedInIcon } from "@/components/brand"
import { ctas, site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contact Us — Book a Consultation or Request a Proposal",
  description:
    "Contact G-enov8 Technologies in Taguig City, Philippines. Book an Enterprise AI or technology consultation, request a proposal or product demo, or explore a technology partnership. International inquiries welcome.",
  alternates: { canonical: "/contact" },
}

export default function ContactPage() {
  const details = [
    { icon: <Mail />, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: <Globe />, label: "Website", value: site.domain, href: site.url },
    { icon: <MapPin />, label: "Office", value: site.address.full },
    { icon: <Clock />, label: "Response time", value: "Within two business days · Philippine Time (UTC+8)" },
  ]
  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact Us" }]}
        eyebrow="Contact Us"
        title={<>Let’s Start Your <span className="text-gradient-brand">Digital Transformation Journey.</span></>}
        description="Tell us about your goals, from Enterprise AI and intelligent automation to cloud, fintech and digital transformation. Whether you are in the Philippines or abroad, our team will connect you with the right specialists."
      />

      <Section className="pt-0 sm:pt-0">
        <div className="relative -mt-16 grid gap-8 lg:grid-cols-[380px_1fr]">
          <Reveal className="space-y-5">
            <div className="rounded-3xl bg-navy p-8 text-white shadow-[0_30px_60px_-30px_rgba(23,35,52,0.6)]">
              <p className="font-heading text-xl font-bold">Contact details</p>
              <ul className="mt-6 space-y-5">
                {details.map((d) => (
                  <li key={d.label} className="flex gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand [&_svg]:size-5">{d.icon}</span>
                    <span>
                      <span className="block text-xs font-semibold tracking-wider text-white/40 uppercase">{d.label}</span>
                      {d.href ? (
                        <a href={d.href} className="text-[15px] text-white/85 hover:text-brand">{d.value}</a>
                      ) : (
                        <span className="text-[15px] text-white/85">{d.value}</span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex gap-3 border-t border-white/10 pt-6">
                <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-sm text-white/80 transition hover:border-brand hover:text-white">
                  <LinkedInIcon className="size-4" /> LinkedIn
                </a>
                <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-sm text-white/80 transition hover:border-brand hover:text-white">
                  <FacebookIcon className="size-4" /> Facebook
                </a>
              </div>
            </div>
            <Link
              href={ctas.aiConsultation.href}
              className="group relative block overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-brand-700 p-7 text-white shadow-[0_30px_60px_-30px_rgba(244,119,33,0.8)] transition hover:-translate-y-0.5"
            >
              <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
              <div className="relative">
                <span className="flex size-11 items-center justify-center rounded-xl bg-white/20"><Sparkles className="size-5" /></span>
                <p className="mt-5 font-heading text-xl font-bold">Exploring Enterprise AI?</p>
                <p className="mt-2 text-[15px] leading-relaxed text-white/85">
                  Book an AI consultation for AI strategy, intelligent automation, generative AI, data intelligence or GEN AIQ.
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 font-semibold transition-all group-hover:gap-2.5">
                  {ctas.aiConsultation.label} <ArrowRight className="size-4" />
                </span>
              </div>
            </Link>
            <div className="overflow-hidden rounded-3xl border border-navy/10">
              <iframe
                title="G-enov8 office location — Arca South, Taguig City"
                src="https://www.google.com/maps?q=Arca+South,+Taguig+City,+Philippines&output=embed"
                className="h-64 w-full grayscale-[30%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="rounded-3xl border border-navy/10 bg-white p-6 shadow-[0_30px_60px_-30px_rgba(23,35,52,0.25)] sm:p-10">
            <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">How can we help?</h2>
            <p className="mt-2 mb-8 text-slate-600">Choose an inquiry type below. Fields marked <span className="text-brand">*</span> are required.</p>
            <ContactTabs />
          </Reveal>
        </div>
      </Section>
    </>
  )
}
