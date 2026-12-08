import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Үндсэн үйлчилгээ" }

export default function CatalogServicesPage() {
  return (
    <ComingSoon
      section="Каталог"
      title="Үндсэн үйлчилгээ"
      description="Заал түрээс зэрэг үндсэн үйлчилгээнүүд."
      backHref="/merchant/dashboard"
    />
  )
}
