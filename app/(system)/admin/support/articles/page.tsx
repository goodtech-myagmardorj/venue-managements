import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Тусламжийн нийтлэл" }

export default function SupportArticlesPage() {
  return (
    <ComingSoon
      section="Дэмжлэг"
      title="Тусламжийн нийтлэл"
      description="Merchant-д зориулсан тусламжийн нийтлэл, заавар."
      backHref="/admin/dashboard"
    />
  )
}
