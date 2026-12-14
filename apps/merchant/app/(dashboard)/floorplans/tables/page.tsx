import type { Metadata } from "next"

import { ComingSoon } from "@venue/shell/coming-soon"

export const metadata: Metadata = { title: "Ширээний жагсаалт" }

export default function FloorplansTablesPage() {
  return (
    <ComingSoon
      section="Талбайн зураглал"
      title="Ширээний жагсаалт"
      description="Ширээ, суудлын жагсаалт, багтаамж."
      backHref="/dashboard"
    />
  )
}
