import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Миний профайл" }

export default function AccountProfilePage() {
  return (
    <ComingSoon
      section="Миний бүртгэл"
      title="Миний профайл"
      description="Нэр, зураг, утас, имэйл зэрэг хувийн мэдээллээ засах хэсэг."
      backHref="/merchant/dashboard"
    />
  )
}
