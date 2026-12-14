import type { Metadata } from "next"

import { ComingSoon } from "@venue/shell/coming-soon"

export const metadata: Metadata = { title: "Үндсэн үйлчилгээ" }

export default function CatalogServicesPage() {
  return (
    <ComingSoon
      section="Каталог"
      title="Үндсэн үйлчилгээ"
      description="Заал түрээс зэрэг үндсэн үйлчилгээнүүд."
      backHref="/dashboard"
    />
  )
}
