import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Түдгэлзүүлсэн" }

export default function MerchantsSuspendedPage() {
  return (
    <ComingSoon
      section="Merchant"
      title="Түдгэлзүүлсэн"
      description="Түр зогсоосон байгууллагууд, зогсоосон шалтгаан, сэргээх үйлдэл энд байна."
      backHref="/admin/dashboard"
    />
  )
}
