import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Календарь" }

export default function BookingsCalendarPage() {
  return (
    <ComingSoon
      section="Захиалга"
      title="Календарь"
      description="Захиалгуудыг өдөр, долоо хоног, сараар календарь дээр харах хэсэг."
      backHref="/merchant/dashboard"
    />
  )
}
