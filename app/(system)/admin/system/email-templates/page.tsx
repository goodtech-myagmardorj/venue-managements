import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Мэйл загвар" }

export default function SystemEmailTemplatesPage() {
  return (
    <ComingSoon
      section="Систем"
      title="Мэйл загвар"
      description="Системээс автоматаар илгээх мэйлийн загварууд."
      backHref="/admin/dashboard"
    />
  )
}
