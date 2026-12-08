import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Нийтлэлийн түүх" }

export default function WebsiteVersionsPage() {
  return (
    <ComingSoon
      section="Вэбсайт"
      title="Нийтлэлийн түүх"
      description="Өмнө нийтэлсэн хувилбарууд, хуучин хувилбар руу буцаах."
      backHref="/merchant/dashboard"
    />
  )
}
