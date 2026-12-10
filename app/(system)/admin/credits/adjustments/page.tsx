import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Гараар засвар" }

export default function CreditsAdjustmentsPage() {
  return (
    <ComingSoon
      section="Оноо ба кредит"
      title="Гараар засвар"
      description="Алдаа, гомдлын үед оноог шалтгаантайгаар нэмэх, хасах. Үйлдэл бүр аудитад бүртгэгдэнэ."
      backHref="/admin/dashboard"
    />
  )
}
