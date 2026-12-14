import type { Metadata } from "next"

import { ComingSoon } from "@venue/shell/coming-soon"

export const metadata: Metadata = { title: "Merchant-ийн багц" }

export default function BillingSubscriptionsPage() {
  return (
    <ComingSoon
      section="Багц ба төлбөр"
      title="Merchant-ийн багц"
      description="Merchant бүр ямар багцтай, хэзээ дуусах, сунгалтын төлөв энд харагдана."
      backHref="/dashboard"
    />
  )
}
