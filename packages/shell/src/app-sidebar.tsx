"use client"

import * as React from "react"

import { NavMain } from "./nav-main"
import { NavUser, type NavUserMenu } from "./nav-user"
import { TeamSwitcher } from "./team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@venue/ui/components/sidebar"

// Sidebar-д харуулах бүх утга. Layout бүр (Merchant, System) өөрийн утгыг өгнө.
export type AppSidebarData = {
  user: React.ComponentProps<typeof NavUser>["user"]
  // Доод хэсгийн хэрэглэгчийн цэс (профайл, тохиргоо г.м.)
  userMenu: NavUserMenu
  teams: React.ComponentProps<typeof TeamSwitcher>["teams"]
  navMain: React.ComponentProps<typeof NavMain>["items"]
}

export type AppSidebarProps = React.ComponentProps<typeof Sidebar> & {
  data: AppSidebarData
}

export function AppSidebar({ data, ...props }: AppSidebarProps) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} menu={data.userMenu} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
