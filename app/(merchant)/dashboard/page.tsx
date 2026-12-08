import { redirect } from "next/navigation"

// Хуучин эсвэл богино хаягийг хянах самбар руу шилжүүлнэ.
export default function OldDashboardPage() {
  redirect("/merchant/dashboard")
}
