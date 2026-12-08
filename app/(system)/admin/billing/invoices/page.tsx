import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Нэхэмжлэл" }

export default function BillingInvoicesPage() {
  return (
    <ComingSoon
      section="Багц ба төлбөр"
      title="Нэхэмжлэл"
      description="Merchant-д илгээсэн нэхэмжлэл, төлбөрийн төлөвийг хянах хэсэг."
      backHref="/admin/dashboard"
    />
  )
}
