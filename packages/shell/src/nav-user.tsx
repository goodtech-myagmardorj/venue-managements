"use client"

import { Fragment } from "react"
import Link from "next/link"
import { useTheme } from "next-themes"
import {
  ChevronsUpDownIcon,
  LogOutIcon,
  MonitorIcon,
  MoonIcon,
  PaletteIcon,
  SunIcon,
} from "lucide-react"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@venue/ui/components/avatar"
import { Badge } from "@venue/ui/components/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@venue/ui/components/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@venue/ui/components/sidebar"

export type NavUserInfo = {
  name: string
  email: string
  avatar: string
  // Хэрэглэгчийн role, жишээ нь "Эзэмшигч"
  role?: string
}

export type NavUserMenuItem = {
  key: string
  title: string
  url: string
  icon: React.ReactNode
  // Онцлох мөр (жишээ нь "Багцаа ахиулах")
  highlight?: boolean
}

// Цэсний мөрүүдийг бүлгээр нь өгнө. Бүлэг хооронд зураас татагдана.
export type NavUserMenu = NavUserMenuItem[][]

// "Бат Болд" -> "ББ", "Admin" -> "A"
function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("")
}

function UserInfo({ user }: { user: NavUserInfo }) {
  return (
    <>
      <Avatar>
        <AvatarImage src={user.avatar} alt={user.name} />
        <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
      </Avatar>
      <div className="grid flex-1 text-left text-sm leading-tight">
        <span className="truncate font-medium">{user.name}</span>
        <span className="truncate text-xs text-muted-foreground">
          {user.email}
        </span>
      </div>
    </>
  )
}

function ThemeMenu() {
  const { theme, setTheme } = useTheme()

  return (
    <DropdownMenuSub>
      <DropdownMenuSubTrigger>
        <PaletteIcon />
        Харагдах байдал
      </DropdownMenuSubTrigger>
      <DropdownMenuSubContent>
        <DropdownMenuRadioGroup
          value={theme ?? "system"}
          onValueChange={(value) => setTheme(value)}
        >
          <DropdownMenuRadioItem value="light">
            <SunIcon />
            Цайвар
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="dark">
            <MoonIcon />
            Бараан
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="system">
            <MonitorIcon />
            Системийн
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuSubContent>
    </DropdownMenuSub>
  )
}

export function NavUser({
  user,
  menu,
}: {
  user: NavUserInfo
  menu: NavUserMenu
}) {
  const { isMobile } = useSidebar()

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton size="lg" className="aria-expanded:bg-muted" />
            }
          >
            <UserInfo user={user} />
            <ChevronsUpDownIcon className="ml-auto size-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="min-w-60"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel className="p-0 font-normal text-foreground">
                <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                  <UserInfo user={user} />
                </div>
                {user.role && (
                  <div className="px-1 pb-1.5">
                    <Badge variant="secondary">{user.role}</Badge>
                  </div>
                )}
              </DropdownMenuLabel>
            </DropdownMenuGroup>

            {menu.map((group, index) => (
              <Fragment key={index}>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  {group.map((item) => (
                    <DropdownMenuItem
                      key={item.key}
                      className={
                        item.highlight
                          ? "font-medium text-primary [&_svg]:text-primary"
                          : undefined
                      }
                      render={<Link href={item.url} />}
                    >
                      {item.icon}
                      {item.title}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
              </Fragment>
            ))}

            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <ThemeMenu />
            </DropdownMenuGroup>

            <DropdownMenuSeparator />
            {/* Auth бэлэн болохоор жинхэнэ гаралт (session устгах) энд орно */}
            <DropdownMenuItem
              variant="destructive"
              render={<Link href="/login" />}
            >
              <LogOutIcon />
              Гарах
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
