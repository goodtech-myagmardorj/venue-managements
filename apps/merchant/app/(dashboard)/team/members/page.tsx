import type { Metadata } from "next"

import { ComingSoon } from "@venue/shell/coming-soon"

export const metadata: Metadata = { title: "Гишүүд" }

export default function TeamMembersPage() {
  return (
    <ComingSoon
      section="Баг"
      title="Гишүүд"
      description="Ажилтнуудаа урих, хасах хэсэг."
      backHref="/dashboard"
    />
  )
}
