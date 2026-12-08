import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Хүлээгдэж буй" }

export default function BookingsPendingPage() {
  return (
    <ComingSoon
      section="Захиалга"
      title="Хүлээгдэж буй"
      description="Баталгаажуулалт хүлээж буй захиалгууд энд цугларна."
      backHref="/merchant/dashboard"
    />
  )
}
