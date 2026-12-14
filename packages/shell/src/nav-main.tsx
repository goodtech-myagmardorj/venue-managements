"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronRightIcon } from "lucide-react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@venue/ui/components/collapsible"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@venue/ui/components/sidebar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@venue/ui/components/dropdown-menu"

// Цэсний нэг мөр.
// permission = хэрэглэгчийн role-ийн эрх, feature = merchant-ийн багцад орсон боломж.
// Одоохондоо зөвхөн өгөгдөлд хадгална. Auth бэлэн болохоор энэ хоёроор цэсийг шүүнэ.
export type NavSubItem = {
  key: string
  title: string
  url: string
  permission?: string
  feature?: string
}

// Дээд түвшний цэс. `items` байвал задардаг бүлэг, байхгүй бол шууд линк.
export type NavItem = {
  key: string
  title: string
  url?: string
  icon?: React.ReactNode
  permission?: string
  feature?: string
  items?: NavSubItem[]
}

export function NavMain({ items }: { items: NavItem[] }) {
  const pathname = usePathname()
  const { state, isMobile } = useSidebar()
  // Зөвхөн icon болж эвхэгдсэн (desktop) үе
  const collapsed = state === "collapsed" && !isMobile

  // Одоогийн хуудас аль бүлэгт байна
  const activeKey = items.find((item) =>
    item.items?.some((sub) => sub.url === pathname)
  )?.key

  // Нээлттэй бүлгүүд. Controlled state: хэрэглэгч өөрөө нээж хаана,
  // хуудас солигдоход идэвхтэй бүлэг нэмэгдэж нээгдэнэ (бусдыг хаахгүй).
  const [openKeys, setOpenKeys] = useState<string[]>(
    activeKey ? [activeKey] : []
  )
  const [prevActiveKey, setPrevActiveKey] = useState(activeKey)
  if (activeKey !== prevActiveKey) {
    setPrevActiveKey(activeKey)
    if (activeKey && !openKeys.includes(activeKey)) {
      setOpenKeys([...openKeys, activeKey])
    }
  }

  function toggle(key: string, open: boolean) {
    setOpenKeys((keys) =>
      open ? [...keys, key] : keys.filter((k) => k !== key)
    )
  }

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Цэс</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) =>
          item.items?.length && collapsed ? (
            // Sidebar эвхэгдсэн үед дэд цэс нуугддаг тул хажуу тийш нээгдэх цэсээр харуулна
            <SidebarMenuItem key={item.key}>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <SidebarMenuButton isActive={item.key === activeKey} />
                  }
                >
                  {item.icon}
                  <span>{item.title}</span>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  className="min-w-48"
                  side="right"
                  align="start"
                  sideOffset={4}
                >
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>{item.title}</DropdownMenuLabel>
                    {item.items.map((sub) => (
                      <DropdownMenuItem
                        key={sub.key}
                        className={
                          sub.url === pathname ? "font-medium" : undefined
                        }
                        render={<Link href={sub.url} />}
                      >
                        {sub.title}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          ) : item.items?.length ? (
            <Collapsible
              key={item.key}
              open={openKeys.includes(item.key)}
              onOpenChange={(open) => toggle(item.key, open)}
              className="group/collapsible"
              render={<SidebarMenuItem />}
            >
              <CollapsibleTrigger
                render={
                  <SidebarMenuButton
                    tooltip={item.title}
                    // Идэвхтэй хуудас энэ бүлэгт байвал бүлэг бүхэлдээ тодорно
                    isActive={item.key === activeKey}
                  />
                }
              >
                {item.icon}
                <span>{item.title}</span>
                <ChevronRightIcon className="ml-auto transition-transform duration-200 group-data-open/collapsible:rotate-90" />
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  {item.items.map((sub) => (
                    <SidebarMenuSubItem key={sub.key}>
                      <SidebarMenuSubButton
                        isActive={sub.url === pathname}
                        render={<Link href={sub.url} />}
                      >
                        <span>{sub.title}</span>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </Collapsible>
          ) : (
            <SidebarMenuItem key={item.key}>
              <SidebarMenuButton
                tooltip={item.title}
                isActive={item.url === pathname}
                render={<Link href={item.url ?? "#"} />}
              >
                {item.icon}
                <span>{item.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )
        )}
      </SidebarMenu>
    </SidebarGroup>
  )
}
