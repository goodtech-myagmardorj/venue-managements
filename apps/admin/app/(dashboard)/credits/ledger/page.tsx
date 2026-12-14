import type { Metadata } from "next"

import { ComingSoon } from "@venue/shell/coming-soon"

export const metadata: Metadata = { title: "Гүйлгээний түүх" }

export default function CreditsLedgerPage() {
  return (
    <ComingSoon
      section="Оноо ба кредит"
      title="Гүйлгээний түүх"
      description="Оноо, кредитийн бүх хөдөлгөөн (олголт, зарцуулалт, буцаалт, хугацаа дуусалт). Зөвхөн харах, устгахгүй."
      backHref="/dashboard"
    />
  )
}
