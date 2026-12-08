import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Эвентийн төрөл" }

export default function CatalogEventTypesPage() {
  return (
    <ComingSoon
      section="Лавлах"
      title="Эвентийн төрөл"
      description="Хурим, төрсөн өдөр, хурал гэх мэт эвентийн төрлүүд."
      backHref="/admin/dashboard"
    />
  )
}
