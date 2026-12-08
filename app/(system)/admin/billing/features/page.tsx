import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Боломж ба хязгаар" }

export default function BillingFeaturesPage() {
  return (
    <ComingSoon
      section="Багц ба төлбөр"
      title="Боломж ба хязгаар"
      description="Багц бүрт ямар боломж нээлттэй, ямар тоон хязгаартайг тохируулна."
      backHref="/admin/dashboard"
    />
  )
}
