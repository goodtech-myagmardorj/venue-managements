import { AppSidebar } from "@/components/app-sidebar"
import MerchantHeader from "@/components/merchant-header"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { PropsWithChildren } from "react"

export default function MerchantLayout({ children }: PropsWithChildren) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <MerchantHeader />
        <div className="flex flex-1">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  )
}
