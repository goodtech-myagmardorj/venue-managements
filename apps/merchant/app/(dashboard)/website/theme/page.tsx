import type { Metadata } from "next"

import { ComingSoon } from "@venue/shell/coming-soon"

export const metadata: Metadata = { title: "Загвар, өнгө" }

export default function WebsiteThemePage() {
  return (
    <ComingSoon
      section="Вэбсайт"
      title="Загвар, өнгө"
      description="Өнгө, фонт, лого зэрэг вэбсайтын харагдах байдал."
      backHref="/dashboard"
    />
  )
}
