"use client"

import * as React from "react"

import { NavMain } from "@/components/nav-main"
import { NavProjects } from "@/components/nav-projects"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

// Child компонентуудын props-оос төрлийг нь гаргаж авна.
// Ингэснээр NavMain гэх мэтийн төрөл өөрчлөгдөхөд энд автоматаар дагана.
export type AppSidebarData = {
  user: React.ComponentProps<typeof NavUser>["user"]
  teams: React.ComponentProps<typeof TeamSwitcher>["teams"]
  navMain: React.ComponentProps<typeof NavMain>["items"]
  projects: React.ComponentProps<typeof NavProjects>["projects"]
}

// Sidebar-ийн бүх props (side, variant, className ...) + өөрийн data.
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
        <NavProjects projects={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
