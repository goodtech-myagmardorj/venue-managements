import type { Metadata } from "next"

import { ComingSoon } from "@venue/shell/coming-soon"

export const metadata: Metadata = { title: "Байгууллагын мэдээлэл" }

export default function SettingsProfilePage() {
  return (
    <ComingSoon
      section="Тохиргоо"
      title="Байгууллагын мэдээлэл"
      description="Нэр, хаяг, лого, холбоо барих мэдээлэл."
      backHref="/dashboard"
    />
  )
}
