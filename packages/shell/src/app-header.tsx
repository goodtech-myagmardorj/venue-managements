import { Separator } from "@venue/ui/components/separator"
import { SidebarTrigger } from "@venue/ui/components/sidebar"
import { ModeToggle } from "./mode-toggle"

// Breadcrumb-ийг цэсний өгөгдлөөс үүсгэж дараа нь энд нэмнэ.
export function AppHeader() {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
      <div className="flex items-center gap-2 px-4">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mr-2 data-vertical:h-4 data-vertical:self-auto"
        />
      </div>
      <div className="px-4">
        <ModeToggle />
      </div>
    </header>
  )
}
