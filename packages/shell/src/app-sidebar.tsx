"use client"

import * as React from "react"

import { NavMain } from "@venue/shell/nav-main"
import { NavProjects } from "@venue/shell/nav-projects"
import { NavUser, type NavUserMenu } from "@venue/shell/nav-user"
import { TeamSwitcher } from "@venue/shell/team-switcher"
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
  projects?: React.ComponentProps<typeof NavProjects>["projects"]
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
        {data.projects && <NavProjects projects={data.projects} />}
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} menu={data.userMenu} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
