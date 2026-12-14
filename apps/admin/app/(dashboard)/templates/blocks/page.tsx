import type { Metadata } from "next"

import { ComingSoon } from "@venue/shell/coming-soon"

export const metadata: Metadata = { title: "Builder блокууд" }

export default function TemplatesBlocksPage() {
  return (
    <ComingSoon
      section="Загварын сан"
      title="Builder блокууд"
      description="Вэб builder дээр ашиглах блокуудыг удирдах хэсэг."
      backHref="/dashboard"
    />
  )
}
