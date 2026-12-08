import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Зураглал засах" }

export default function FloorplansEditorPage() {
  return (
    <ComingSoon
      section="Талбайн зураглал"
      title="Зураглал засах"
      description="Ширээ, суудлын байршлыг чирж тавиад зураглал үүсгэх засварлагч."
      backHref="/merchant/dashboard"
    />
  )
}
