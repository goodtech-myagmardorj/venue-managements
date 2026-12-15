import { PropsWithChildren } from "react"

import { AppContent } from "@venue/shell/app-content"
import { AppHeader } from "@venue/shell/app-header"
import { AppSidebar } from "@venue/shell/app-sidebar"
import { SidebarInset, SidebarProvider } from "@venue/ui/components/sidebar"
import { adminSidebarData } from "@/features/admin/sidebar-data"

export default function SystemLayout({ children }: PropsWithChildren) {
  return (
    <SidebarProvider>
      <AppSidebar data={adminSidebarData} />
      <SidebarInset>
        <AppHeader />
        <AppContent>{children}</AppContent>
      </SidebarInset>
    </SidebarProvider>
  )
}
