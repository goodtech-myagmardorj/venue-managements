import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Хянах самбар" }

export default function AdminDashboardPage() {
  return (
    <ComingSoon
      title="Хянах самбар"
      description="Платформын ерөнхий тойм: merchant-ийн тоо, шинэ хүсэлт, орлого, захиалгын статистик нэг дор харагдана."
    />
  )
}
