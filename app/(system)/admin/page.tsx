import { redirect } from "next/navigation"

// Хуучин эсвэл богино хаягийг хянах самбар руу шилжүүлнэ.
export default function AdminRootPage() {
  redirect("/admin/dashboard")
}
