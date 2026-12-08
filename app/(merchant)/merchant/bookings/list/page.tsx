import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Жагсаалт" }

export default function BookingsListPage() {
  return (
    <ComingSoon
      section="Захиалга"
      title="Жагсаалт"
      description="Бүх захиалгыг хайх, шүүх, төлөвийг нь өөрчлөх хэсэг."
      backHref="/merchant/dashboard"
    />
  )
}
