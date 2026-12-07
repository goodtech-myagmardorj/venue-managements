import {
  Building2Icon,
  LayoutDashboardIcon,
  Settings2Icon,
  ShieldCheckIcon,
  UsersIcon,
} from "lucide-react"

import type { AppSidebarData } from "@/components/app-sidebar"

// System (дотоод admin)-ийн sidebar. Одоохондоо жишээ утга.
export const systemSidebarData: AppSidebarData = {
  user: {
    name: "Admin",
    email: "admin@example.com",
    avatar: "",
  },
  teams: [
    { name: "System Admin", logo: <ShieldCheckIcon />, plan: "Internal" },
  ],
  navMain: [
    {
      title: "Хянах самбар",
      url: "/sys-dashboard",
      icon: <LayoutDashboardIcon />,
      isActive: true,
      items: [
        { title: "Тойм", url: "/sys-dashboard" },
        { title: "Admin", url: "/admin" },
      ],
    },
    {
      title: "Байгууллагууд",
      url: "#",
      icon: <Building2Icon />,
      items: [
        { title: "Бүх merchant", url: "#" },
        { title: "Хүсэлтүүд", url: "#" },
      ],
    },
    {
      title: "Хэрэглэгчид",
      url: "#",
      icon: <UsersIcon />,
      items: [{ title: "Бүгд", url: "#" }],
    },
    {
      title: "Тохиргоо",
      url: "#",
      icon: <Settings2Icon />,
      items: [{ title: "Ерөнхий", url: "#" }],
    },
  ],
}
