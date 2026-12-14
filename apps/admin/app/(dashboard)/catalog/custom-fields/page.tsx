import type { Metadata } from "next"

import { ComingSoon } from "@venue/shell/coming-soon"

export const metadata: Metadata = { title: "Нэмэлт талбар" }

export default function CatalogCustomFieldsPage() {
  return (
    <ComingSoon
      section="Лавлах"
      title="Нэмэлт талбар"
      description="Merchant-ийн өгөгдөлд нэмж болох нэмэлт талбаруудын тодорхойлолт."
      backHref="/dashboard"
    />
  )
}
