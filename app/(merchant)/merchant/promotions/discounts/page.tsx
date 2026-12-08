import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Хөнгөлөлт" }

export default function PromotionsDiscountsPage() {
  return (
    <ComingSoon
      section="Урамшуулал"
      title="Хөнгөлөлт"
      description="Хөнгөлөлтийн код, хувь, хүчинтэй хугацаа."
      backHref="/merchant/dashboard"
    />
  )
}
