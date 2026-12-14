import type { Metadata } from "next"

import { ComingSoon } from "@venue/shell/coming-soon"

export const metadata: Metadata = { title: "Бүтээгдэхүүн" }

export default function CatalogProductsPage() {
  return (
    <ComingSoon
      section="Каталог"
      title="Бүтээгдэхүүн"
      description="Онлайнаар худалдах бүтээгдэхүүнүүд."
      backHref="/dashboard"
    />
  )
}
