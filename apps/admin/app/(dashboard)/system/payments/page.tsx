import type { Metadata } from "next"

import { ComingSoon } from "@venue/shell/coming-soon"

export const metadata: Metadata = { title: "Төлбөрийн холболт (QPay)" }

export default function SystemPaymentsPage() {
  return (
    <ComingSoon
      section="Систем"
      title="Төлбөрийн холболт (QPay)"
      description="QPay болон бусад төлбөрийн холболтын тохиргоо."
      backHref="/dashboard"
    />
  )
}
