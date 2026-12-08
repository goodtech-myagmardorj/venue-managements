import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Харилцагчид" }

export default function CustomersPage() {
  return (
    <ComingSoon
      title="Харилцагчид"
      description="Захиалга өгсөн харилцагчдын мэдээлэл, захиалгын түүх."
      backHref="/merchant/dashboard"
    />
  )
}
