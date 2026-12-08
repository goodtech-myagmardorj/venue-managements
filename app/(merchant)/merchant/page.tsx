import { redirect } from "next/navigation"

// Хуучин эсвэл богино хаягийг хянах самбар руу шилжүүлнэ.
export default function MerchantRootPage() {
  redirect("/merchant/dashboard")
}
