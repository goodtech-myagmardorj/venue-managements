import type { Metadata } from "next"

import { ComingSoon } from "@venue/shell/coming-soon"

export const metadata: Metadata = { title: "Гишүүнчлэлийн түвшин" }

export default function LoyaltyTiersPage() {
  return (
    <ComingSoon
      section="Оноо ба кредит"
      title="Гишүүнчлэлийн түвшин"
      description="Мөнгөлөг, алтан гэх мэт түвшин, түвшин бүрийн давуу эрх ба ахих нөхцөл."
      backHref="/dashboard"
    />
  )
}
