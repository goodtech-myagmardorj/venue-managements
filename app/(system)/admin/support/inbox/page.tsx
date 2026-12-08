import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Ирсэн мэйл" }

export default function SupportInboxPage() {
  return (
    <ComingSoon
      section="Дэмжлэг"
      title="Ирсэн мэйл"
      description="Дэмжлэгийн хаягт ирсэн мэйлүүд."
      backHref="/admin/dashboard"
    />
  )
}
