import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Шинэ хүсэлт" }

export default function MerchantsRequestsPage() {
  return (
    <ComingSoon
      section="Merchant"
      title="Шинэ хүсэлт"
      description="Шинээр бүртгүүлэх хүсэлт илгээсэн байгууллагуудыг шалгаж батлах, татгалзах хэсэг."
      backHref="/admin/dashboard"
    />
  )
}
