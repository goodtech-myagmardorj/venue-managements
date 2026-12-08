import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Хүсэлт, асуудал" }

export default function SupportTicketsPage() {
  return (
    <ComingSoon
      section="Дэмжлэг"
      title="Хүсэлт, асуудал"
      description="Merchant-аас ирсэн хүсэлт, асуудлыг бүртгэж шийдвэрлэх хэсэг."
      backHref="/admin/dashboard"
    />
  )
}
