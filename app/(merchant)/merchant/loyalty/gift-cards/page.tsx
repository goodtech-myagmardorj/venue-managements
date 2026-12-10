import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Бэлгийн карт" }

export default function LoyaltyGiftCardsPage() {
  return (
    <ComingSoon
      section="Оноо ба кредит"
      title="Бэлгийн карт"
      description="Тодорхой дүнтэй бэлгийн карт гаргах, үлдэгдэл шалгах, хугацаа тохируулах."
      backHref="/merchant/dashboard"
    />
  )
}
