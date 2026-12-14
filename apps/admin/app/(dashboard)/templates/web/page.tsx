import type { Metadata } from "next"

import { ComingSoon } from "@venue/shell/coming-soon"

export const metadata: Metadata = { title: "Вэб загвар" }

export default function TemplatesWebPage() {
  return (
    <ComingSoon
      section="Загварын сан"
      title="Вэб загвар"
      description="Merchant сонгоод шууд эхлэх бэлэн вэбсайтын загварууд."
      backHref="/dashboard"
    />
  )
}
