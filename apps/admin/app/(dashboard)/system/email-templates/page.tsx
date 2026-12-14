import type { Metadata } from "next"

import { ComingSoon } from "@venue/shell/coming-soon"

export const metadata: Metadata = { title: "Мэйл загвар" }

export default function SystemEmailTemplatesPage() {
  return (
    <ComingSoon
      section="Систем"
      title="Мэйл загвар"
      description="Системээс автоматаар илгээх мэйлийн загварууд."
      backHref="/dashboard"
    />
  )
}
