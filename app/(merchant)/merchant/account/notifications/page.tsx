import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Мэдэгдлийн тохиргоо" }

export default function AccountNotificationsPage() {
  return (
    <ComingSoon
      section="Миний бүртгэл"
      title="Мэдэгдлийн тохиргоо"
      description="Ямар үйл явдлаар имэйл, апп-ын мэдэгдэл авахаа сонгох хэсэг."
      backHref="/merchant/dashboard"
    />
  )
}
