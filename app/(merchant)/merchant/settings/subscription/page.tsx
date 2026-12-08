import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Миний багц" }

export default function SettingsSubscriptionPage() {
  return (
    <ComingSoon
      section="Тохиргоо"
      title="Миний багц"
      description="Таны одоогийн багц, хязгаар, сунгалтын мэдээлэл."
      backHref="/merchant/dashboard"
    />
  )
}
