import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Үйлдлийн түүх" }

export default function SystemAuditLogPage() {
  return (
    <ComingSoon
      section="Систем"
      title="Үйлдлийн түүх"
      description="Хэн, хэзээ, юуг өөрчилснийг харуулах түүх."
      backHref="/admin/dashboard"
    />
  )
}
