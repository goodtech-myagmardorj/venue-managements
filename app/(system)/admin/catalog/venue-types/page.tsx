import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Байгууллагын төрөл" }

export default function CatalogVenueTypesPage() {
  return (
    <ComingSoon
      section="Лавлах"
      title="Байгууллагын төрөл"
      description="Ресторан, заал, кино театр гэх мэт байгууллагын төрлүүд."
      backHref="/admin/dashboard"
    />
  )
}
