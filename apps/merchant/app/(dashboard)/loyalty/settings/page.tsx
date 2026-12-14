import type { Metadata } from "next"

import { ComingSoon } from "@venue/shell/coming-soon"

export const metadata: Metadata = { title: "Тохиргоо" }

export default function LoyaltySettingsPage() {
  return (
    <ComingSoon
      section="Оноо ба кредит"
      title="Тохиргоо"
      description="Онооны хүчинтэй хугацаа, нэрлэх нэр (оноо, кредит), харилцагчид харагдах байдал."
      backHref="/dashboard"
    />
  )
}
