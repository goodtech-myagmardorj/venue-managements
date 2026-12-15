import { PropsWithChildren } from "react"

import { AppContent } from "@venue/shell/app-content"
import { AppHeader } from "@venue/shell/app-header"
import { AppSidebar } from "@venue/shell/app-sidebar"
import { SidebarInset, SidebarProvider } from "@venue/ui/components/sidebar"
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
