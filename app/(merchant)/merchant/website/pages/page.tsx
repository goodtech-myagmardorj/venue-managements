import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Хуудаснууд" }

export default function WebsitePagesPage() {
  return (
    <ComingSoon
      section="Вэбсайт"
      title="Хуудаснууд"
      description="Вэбсайтынхаа хуудсуудыг builder-ээр бүтээж засах хэсэг."
      backHref="/merchant/dashboard"
    />
  )
}
