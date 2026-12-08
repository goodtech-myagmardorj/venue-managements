import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Багцууд" }

export default function BillingPlansPage() {
  return (
    <ComingSoon
      section="Багц ба төлбөр"
      title="Багцууд"
      description="Merchant-д санал болгох багцуудыг үнэ, хугацаатай нь үүсгэж засна."
      backHref="/admin/dashboard"
    />
  )
}
