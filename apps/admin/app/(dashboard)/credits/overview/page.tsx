import type { Metadata } from "next"

import { ComingSoon } from "@venue/shell/coming-soon"

export const metadata: Metadata = { title: "Тойм" }

export default function CreditsOverviewPage() {
  return (
    <ComingSoon
      section="Оноо ба кредит"
      title="Тойм"
      description="Бүх merchant-ийн олгосон, зарцуулсан, хугацаа нь дууссан оноо болон кредитийн нийт дүн."
      backHref="/dashboard"
    />
  )
}
