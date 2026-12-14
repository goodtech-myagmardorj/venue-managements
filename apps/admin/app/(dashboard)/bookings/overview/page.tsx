import type { Metadata } from "next"

import { ComingSoon } from "@venue/shell/coming-soon"

export const metadata: Metadata = { title: "Захиалга (хяналт)" }

export default function BookingsOverviewPage() {
  return (
    <ComingSoon
      title="Захиалга (хяналт)"
      description="Бүх merchant-ийн захиалгыг зөвхөн харах горимоор хянах хэсэг."
      backHref="/dashboard"
    />
  )
}
