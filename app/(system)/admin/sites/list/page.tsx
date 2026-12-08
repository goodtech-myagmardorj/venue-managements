import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Нийтэлсэн сайтууд" }

export default function SitesListPage() {
  return (
    <ComingSoon
      section="Сайтууд"
      title="Нийтэлсэн сайтууд"
      description="Merchant-уудын нийтэлсэн вэбсайтуудын жагсаалт, төлөв."
      backHref="/admin/dashboard"
    />
  )
}
