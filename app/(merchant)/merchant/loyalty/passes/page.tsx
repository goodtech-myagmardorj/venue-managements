import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Урьдчилсан багц, тасалбар" }

export default function LoyaltyPassesPage() {
  return (
    <ComingSoon
      section="Оноо ба кредит"
      title="Урьдчилсан багц, тасалбар"
      description="Урьдчилж худалдсан олон удаагийн тасалбар, кредит багц (жишээ нь 10 удаагийн эрх)."
      backHref="/merchant/dashboard"
    />
  )
}
