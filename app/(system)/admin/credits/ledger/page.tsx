import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Гүйлгээний түүх" }

export default function CreditsLedgerPage() {
  return (
    <ComingSoon
      section="Оноо ба кредит"
      title="Гүйлгээний түүх"
      description="Оноо, кредитийн бүх хөдөлгөөн (олголт, зарцуулалт, буцаалт, хугацаа дуусалт). Зөвхөн харах, устгахгүй."
      backHref="/admin/dashboard"
    />
  )
}
