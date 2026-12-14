import type { Metadata } from "next"

import { ComingSoon } from "@venue/shell/coming-soon"

export const metadata: Metadata = { title: "Хянах самбар" }

export default function MerchantDashboardPage() {
  return (
    <ComingSoon
      title="Хянах самбар"
      description="Өнөөдрийн захиалга, хүлээгдэж буй хүсэлт, орлого, дүүргэлтийн тойм нэг дор харагдана."
    />
  )
}
