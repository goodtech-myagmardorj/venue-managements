import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Багц" }

export default function CatalogPackagesPage() {
  return (
    <ComingSoon
      section="Каталог"
      title="Багц"
      description="Хэд хэдэн үйлчилгээг нэгтгэж нэг үнээр санал болгох багц."
      backHref="/merchant/dashboard"
    />
  )
}
