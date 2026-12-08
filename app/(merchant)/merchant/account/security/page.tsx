import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Нууц үг, аюулгүй байдал" }

export default function AccountSecurityPage() {
  return (
    <ComingSoon
      section="Миний бүртгэл"
      title="Нууц үг, аюулгүй байдал"
      description="Нууц үг солих, хоёр шатлалт баталгаажуулалт, нэвтэрсэн төхөөрөмжүүдээ харах хэсэг."
      backHref="/merchant/dashboard"
    />
  )
}
