import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Захиалгын дүрэм" }

export default function SettingsBookingRulesPage() {
  return (
    <ComingSoon
      section="Тохиргоо"
      title="Захиалгын дүрэм"
      description="Хамгийн бага хугацаа, цуцлалтын нөхцөл зэрэг захиалгын дүрэм."
      backHref="/merchant/dashboard"
    />
  )
}
