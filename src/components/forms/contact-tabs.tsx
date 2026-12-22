"use client"

import { useState } from "react"
import { useLocationSearch } from "@/lib/use-client-value"
import { Briefcase, Handshake, MessagesSquare, MonitorPlay } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { InquiryForm } from "@/components/forms/inquiry-form"

const tabs = [
  { value: "inquiry", label: "Business inquiry", icon: MessagesSquare },
  { value: "consultation", label: "Consultation", icon: Briefcase },
  { value: "demo", label: "Product demo", icon: MonitorPlay },
  { value: "partner", label: "Partnership", icon: Handshake },
] as const

function tabFromQuery(search: string) {
  const type = new URLSearchParams(search).get("type")
  if (type === "partner" || type === "reseller") return "partner"
  if (type === "consulting" || type === "ai") return "consultation"
  if (type === "demo" || type === "saas") return "demo"
  return "inquiry"
}

export function ContactTabs() {
  const search = useLocationSearch()
  const [chosen, setChosen] = useState<string | null>(null)
  const tab = chosen ?? tabFromQuery(search)

  return (
    <Tabs value={tab} onValueChange={setChosen} className="w-full">
      <TabsList className="mb-8 grid h-auto! w-full grid-cols-2 gap-1 rounded-xl bg-mist p-1.5 sm:grid-cols-4">
        {tabs.map((t) => (
          <TabsTrigger
            key={t.value}
            value={t.value}
            className="h-11! gap-2 rounded-lg text-[13px] font-semibold text-navy/70 data-[state=active]:bg-white data-[state=active]:text-navy data-[state=active]:shadow-sm"
          >
            <t.icon className="size-4 text-brand" />
            {t.label}
          </TabsTrigger>
        ))}
      </TabsList>
      <TabsContent value="inquiry">
        <InquiryForm variant="contact" readQuery defaultInquiryType="General business inquiry" />
      </TabsContent>
      <TabsContent value="consultation">
        <InquiryForm variant="consultation" readQuery defaultInquiryType="Consulting services" submitLabel="Request a Consultation" />
      </TabsContent>
      <TabsContent value="demo">
        <InquiryForm variant="demo" readQuery />
      </TabsContent>
      <TabsContent value="partner">
        <InquiryForm variant="partner" defaultInquiryType="Strategic partnership" />
      </TabsContent>
    </Tabs>
  )
}
