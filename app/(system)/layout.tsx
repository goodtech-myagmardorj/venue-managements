import { PropsWithChildren } from "react"

import AppContent from "@/components/app-content"
import AppHeader from "@/components/app-header"
import { AppSidebar } from "@/components/app-sidebar"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { systemSidebarData } from "@/features/system/sidebar-data"

export default function SystemLayout({ children }: PropsWithChildren) {
  return (
    <SidebarProvider>
      <AppSidebar data={systemSidebarData} />
      <SidebarInset>
        <AppHeader />
        <AppContent>{children}</AppContent>
      </SidebarInset>
    </SidebarProvider>
  )
}
