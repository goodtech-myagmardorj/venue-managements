import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Тайлан" }

export default function ReportsPage() {
  return (
    <ComingSoon
      title="Тайлан"
      description="Платформын орлого, merchant-ийн өсөлт, захиалгын статистик."
      backHref="/admin/dashboard"
    />
  )
}
