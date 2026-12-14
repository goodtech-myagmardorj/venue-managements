import type { Metadata } from "next"

import { ComingSoon } from "@venue/shell/coming-soon"

export const metadata: Metadata = { title: "Бүх merchant" }

export default function MerchantsListPage() {
  return (
    <ComingSoon
      section="Merchant"
      title="Бүх merchant"
      description="Платформд бүртгэлтэй бүх байгууллагыг хайх, шүүх, дэлгэрэнгүйг нь харах хэсэг."
      backHref="/dashboard"
    />
  )
}
