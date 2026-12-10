import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Гүйлгээний түүх" }

export default function LoyaltyLedgerPage() {
  return (
    <ComingSoon
      section="Оноо ба кредит"
      title="Гүйлгээний түүх"
      description="Харилцагч бүрийн оноо, кредитийн олголт, зарцуулалт, хугацаа дуусалтын түүх."
      backHref="/merchant/dashboard"
    />
  )
}
