import type { Metadata } from "next"

import { ComingSoon } from "@venue/shell/coming-soon"

export const metadata: Metadata = { title: "Онооны дүрэм" }

export default function LoyaltyRulesPage() {
  return (
    <ComingSoon
      section="Оноо ба кредит"
      title="Онооны дүрэм"
      description="Захиалга, зарцуулсан дүн бүрээс хэдэн оноо олгох, оноог хэрхэн хөнгөлөлт болгож ашиглах дүрэм."
      backHref="/dashboard"
    />
  )
}
