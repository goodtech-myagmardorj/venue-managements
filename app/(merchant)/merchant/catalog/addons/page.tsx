import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Дагалдах үйлчилгээ" }

export default function CatalogAddonsPage() {
  return (
    <ComingSoon
      section="Каталог"
      title="Дагалдах үйлчилгээ"
      description="Чимэглэл, хөгжим, хоол зэрэг нэмэлтээр авах үйлчилгээ."
      backHref="/merchant/dashboard"
    />
  )
}
