import {
  BoxesIcon,
  CalendarCheckIcon,
  ConciergeBellIcon,
  LayoutDashboardIcon,
  PackageIcon,
  StoreIcon,
} from "lucide-react"

import type { AppSidebarData } from "@/components/app-sidebar"

// Merchant (харилцагч байгууллага)-ийн sidebar. Одоохондоо жишээ утга.
export const merchantSidebarData: AppSidebarData = {
  user: {
    name: "Merchant User",
    email: "merchant@example.com",
    avatar: "",
  },
  teams: [{ name: "Миний байгууллага", logo: <StoreIcon />, plan: "Merchant" }],
  navMain: [
    {
      title: "Хянах самбар",
      url: "/dashboard",
      icon: <LayoutDashboardIcon />,
      isActive: true,
      items: [{ title: "Тойм", url: "/dashboard" }],
    },
    {
      title: "Бүтээгдэхүүн",
      url: "#",
      icon: <PackageIcon />,
      items: [
        { title: "Бүгд", url: "#" },
        { title: "Шинэ нэмэх", url: "#" },
      ],
    },
    {
      title: "Үйлчилгээ",
      url: "#",
      icon: <ConciergeBellIcon />,
      items: [{ title: "Бүгд", url: "#" }],
    },
    {
      title: "Багц",
      url: "#",
      icon: <BoxesIcon />,
      items: [{ title: "Бүгд", url: "#" }],
    },
    {
      title: "Захиалга",
      url: "#",
      icon: <CalendarCheckIcon />,
      items: [
        { title: "Танхимын захиалга", url: "#" },
        { title: "Календарь", url: "#" },
      ],
    },
  ],
}
