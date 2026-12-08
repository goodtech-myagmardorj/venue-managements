import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Заалны онцлог" }

export default function CatalogAmenitiesPage() {
  return (
    <ComingSoon
      section="Лавлах"
      title="Заалны онцлог"
      description="Тайз, проектор, зогсоол гэх мэт заалны онцлогууд."
      backHref="/admin/dashboard"
    />
  )
}
