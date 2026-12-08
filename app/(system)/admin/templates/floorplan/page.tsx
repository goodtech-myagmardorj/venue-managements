import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Зураглалын загвар" }

export default function TemplatesFloorplanPage() {
  return (
    <ComingSoon
      section="Загварын сан"
      title="Зураглалын загвар"
      description="Ресторан, кино театр, заалны бэлэн суудал, ширээний зураглалууд."
      backHref="/admin/dashboard"
    />
  )
}
