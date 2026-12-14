import type { Metadata } from "next"

import { ComingSoon } from "@venue/shell/coming-soon"

export const metadata: Metadata = { title: "Ажлын цаг" }

export default function SettingsHoursPage() {
  return (
    <ComingSoon
      section="Тохиргоо"
      title="Ажлын цаг"
      description="Ажлын өдөр, цагийн хуваарь."
      backHref="/dashboard"
    />
  )
}
