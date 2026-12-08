import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Ажлын цаг" }

export default function SettingsHoursPage() {
  return (
    <ComingSoon
      section="Тохиргоо"
      title="Ажлын цаг"
      description="Ажлын өдөр, цагийн хуваарь."
      backHref="/merchant/dashboard"
    />
  )
}
