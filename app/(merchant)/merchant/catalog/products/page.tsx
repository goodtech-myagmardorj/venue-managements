import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Бүтээгдэхүүн" }

export default function CatalogProductsPage() {
  return (
    <ComingSoon
      section="Каталог"
      title="Бүтээгдэхүүн"
      description="Онлайнаар худалдах бүтээгдэхүүнүүд."
      backHref="/merchant/dashboard"
    />
  )
}
