import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Заал, талбай" }

export default function FloorplansSpacesPage() {
  return (
    <ComingSoon
      section="Талбайн зураглал"
      title="Заал, талбай"
      description="Заал, танхим, талбайгаа бүртгэж удирдах хэсэг."
      backHref="/merchant/dashboard"
    />
  )
}
