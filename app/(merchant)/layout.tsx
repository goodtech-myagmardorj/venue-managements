import { PropsWithChildren } from "react"

import AppContent from "@/components/app-content"
import AppHeader from "@/components/app-header"
import { AppSidebar } from "@/components/app-sidebar"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { merchantSidebarData } from "@/features/merchant/sidebar-data"

export default function MerchantLayout({ children }: PropsWithChildren) {
  return (
    <SidebarProvider>
      <AppSidebar data={merchantSidebarData} />
      <SidebarInset>
        <AppHeader />
        <AppContent>{children}</AppContent>
      </SidebarInset>
    </SidebarProvider>
  )
}
