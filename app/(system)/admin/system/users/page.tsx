import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Админ хэрэглэгч" }

export default function SystemUsersPage() {
  return (
    <ComingSoon
      section="Систем"
      title="Админ хэрэглэгч"
      description="Дотоод админ хэрэглэгчдийг нэмэх, хасах хэсэг."
      backHref="/admin/dashboard"
    />
  )
}
