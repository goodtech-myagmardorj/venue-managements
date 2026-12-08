import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Эрх" }

export default function TeamRolesPage() {
  return (
    <ComingSoon
      section="Баг"
      title="Эрх"
      description="Ажилтан бүр юу хийж болохыг тохируулах хэсэг."
      backHref="/merchant/dashboard"
    />
  )
}
