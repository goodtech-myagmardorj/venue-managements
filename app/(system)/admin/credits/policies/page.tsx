import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Бодлого, хязгаар" }

export default function CreditsPoliciesPage() {
  return (
    <ComingSoon
      section="Оноо ба кредит"
      title="Бодлого, хязгаар"
      description="Платформ даяарх дүрэм: хугацааны дээд хязгаар, багц бүрт зөвшөөрөх боломж, луйврын хамгаалалт."
      backHref="/admin/dashboard"
    />
  )
}
