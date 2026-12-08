import type { Metadata } from "next"

import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "Campaign" }

export default function PromotionsCampaignsPage() {
  return (
    <ComingSoon
      section="Урамшуулал"
      title="Campaign"
      description="Тодорхой хугацаанд явуулах урамшууллын аян."
      backHref="/merchant/dashboard"
    />
  )
}
