import type { Metadata } from "next"

import { ComingSoon } from "@venue/shell/coming-soon"

export const metadata: Metadata = { title: "Домэйн" }

export default function WebsiteDomainPage() {
  return (
    <ComingSoon
      section="Вэбсайт"
      title="Домэйн"
      description="Өөрийн домэйн нэрийг вэбсайттай холбох хэсэг."
      backHref="/dashboard"
    />
  )
}
