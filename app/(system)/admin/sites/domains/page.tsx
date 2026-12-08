import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Домэйн" }

export default function SitesDomainsPage() {
  return (
    <ComingSoon
      section="Сайтууд"
      title="Домэйн"
      description="Холбосон домэйнууд, DNS баталгаажуулалтын төлөв."
      backHref="/admin/dashboard"
    />
  )
}
