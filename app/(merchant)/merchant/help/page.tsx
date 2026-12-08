import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Тусламж, дэмжлэг" }

export default function HelpPage() {
  return (
    <ComingSoon
      title="Тусламж, дэмжлэг"
      description="Заавар, түгээмэл асуулт, платформын багт хүсэлт илгээх хэсэг."
      backHref="/merchant/dashboard"
    />
  )
}
