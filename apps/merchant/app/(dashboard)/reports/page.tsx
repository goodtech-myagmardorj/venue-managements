import type { Metadata } from "next"

import { ComingSoon } from "@venue/shell/coming-soon"

export const metadata: Metadata = { title: "Тайлан" }

export default function ReportsPage() {
  return (
    <ComingSoon
      title="Тайлан"
      description="Орлого, захиалга, дүүргэлтийн тайлан."
      backHref="/dashboard"
    />
  )
}
