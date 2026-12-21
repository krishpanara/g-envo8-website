"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { InquiryForm } from "@/components/forms/inquiry-form"
import type { FormVariant } from "@/lib/forms"

export function InquiryDialog({
  trigger,
  title,
  description,
  variant = "consultation",
  defaultInterest,
  defaultInquiryType = "Consulting services",
}: {
  trigger: React.ReactNode
  title: string
  description?: string
  variant?: Exclude<FormVariant, "newsletter">
  defaultInterest?: string
  defaultInquiryType?: string
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl font-bold text-navy">{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        <InquiryForm variant={variant} defaultInterest={defaultInterest} defaultInquiryType={defaultInquiryType} />
      </DialogContent>
    </Dialog>
  )
}
