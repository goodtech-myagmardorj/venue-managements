import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Төлбөр, урьдчилгаа" }

export default function SettingsPaymentsPage() {
  return (
    <ComingSoon
      section="Тохиргоо"
      title="Төлбөр, урьдчилгаа"
      description="Урьдчилгааны хувь, хүлээн авах төлбөрийн арга."
      backHref="/merchant/dashboard"
    />
  )
}
