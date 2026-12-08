import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Эрх, role" }

export default function SystemRolesPage() {
  return (
    <ComingSoon
      section="Систем"
      title="Эрх, role"
      description="Админ role болон тэдгээрийн эрхийн тохиргоо."
      backHref="/admin/dashboard"
    />
  )
}
