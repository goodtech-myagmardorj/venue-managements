import {
  BellIcon,
  BookMarkedIcon,
  Building2Icon,
  CalendarSearchIcon,
  ChartColumnIcon,
  CoinsIcon,
  CreditCardIcon,
  GlobeIcon,
  KeyRoundIcon,
  LayoutDashboardIcon,
  LayoutTemplateIcon,
  LifeBuoyIcon,
  Settings2Icon,
  ShieldCheckIcon,
  UserIcon,
} from "lucide-react"

import type { AppSidebarData } from "@venue/shell/app-sidebar"

// Platform Admin (дотоод байгууллага)-ийн sidebar.
// Admin merchant-ийн өгөгдлийг засахгүй: зөвхөн хянах, лавлах өгөгдөл удирдана.
export const adminSidebarData: AppSidebarData = {
  user: {
    name: "Админ Хэрэглэгч",
    email: "admin@example.com",
    avatar: "",
    role: "Супер админ",
  },
  userMenu: [
    [
      {
        key: "account.profile",
        title: "Миний профайл",
        url: "/account/profile",
        icon: <UserIcon />,
      },
      {
        key: "account.security",
        title: "Нууц үг, аюулгүй байдал",
        url: "/account/security",
        icon: <KeyRoundIcon />,
      },
      {
        key: "account.notifications",
        title: "Мэдэгдлийн тохиргоо",
        url: "/account/notifications",
        icon: <BellIcon />,
      },
    ],
  ],
  teams: [
    { name: "System Admin", logo: <ShieldCheckIcon />, plan: "Internal" },
  ],
  navMain: [
    {
      key: "dashboard",
      title: "Хянах самбар",
      url: "/dashboard",
      icon: <LayoutDashboardIcon />,
    },
    {
      key: "merchants",
      title: "Merchant",
      icon: <Building2Icon />,
      items: [
        {
          key: "merchants.list",
          title: "Бүх merchant",
          url: "/merchants/list",
        },
        {
          key: "merchants.requests",
          title: "Шинэ хүсэлт",
          url: "/merchants/requests",
        },
        {
          key: "merchants.suspended",
          title: "Түдгэлзүүлсэн",
          url: "/merchants/suspended",
        },
      ],
    },
    {
      key: "billing",
      title: "Багц ба төлбөр",
      icon: <CreditCardIcon />,
      items: [
        {
          key: "billing.plans",
          title: "Багцууд",
          url: "/billing/plans",
        },
        {
          key: "billing.features",
          title: "Боломж ба хязгаар",
          url: "/billing/features",
        },
        {
          key: "billing.subscriptions",
          title: "Merchant-ийн багц",
          url: "/billing/subscriptions",
        },
        {
          key: "billing.invoices",
          title: "Нэхэмжлэл",
          url: "/billing/invoices",
        },
      ],
    },
    {
      key: "credits",
      title: "Оноо ба кредит",
      icon: <CoinsIcon />,
      items: [
        {
          key: "credits.overview",
          title: "Тойм",
          url: "/credits/overview",
        },
        {
          key: "credits.ledger",
          title: "Гүйлгээний түүх",
          url: "/credits/ledger",
        },
        {
          key: "credits.adjustments",
          title: "Гараар засвар",
          url: "/credits/adjustments",
        },
        {
          key: "credits.policies",
          title: "Бодлого, хязгаар",
          url: "/credits/policies",
        },
      ],
    },
    {
      key: "sites",
      title: "Сайтууд",
      icon: <GlobeIcon />,
      items: [
        {
          key: "sites.list",
          title: "Нийтэлсэн сайтууд",
          url: "/sites/list",
        },
        {
          key: "sites.domains",
          title: "Домэйн",
          url: "/sites/domains",
        },
      ],
    },
    {
      key: "templates",
      title: "Загварын сан",
      icon: <LayoutTemplateIcon />,
      items: [
        {
          key: "templates.web",
          title: "Вэб загвар",
          url: "/templates/web",
        },
        {
          key: "templates.floorplan",
          title: "Зураглалын загвар",
          url: "/templates/floorplan",
        },
        {
          key: "templates.blocks",
          title: "Builder блокууд",
          url: "/templates/blocks",
        },
      ],
    },
    {
      key: "bookings.overview",
      title: "Захиалга (хяналт)",
      url: "/bookings/overview",
      icon: <CalendarSearchIcon />,
    },
    {
      key: "catalog",
      title: "Лавлах",
      icon: <BookMarkedIcon />,
      items: [
        {
          key: "catalog.venue-types",
          title: "Байгууллагын төрөл",
          url: "/catalog/venue-types",
        },
        {
          key: "catalog.event-types",
          title: "Эвентийн төрөл",
          url: "/catalog/event-types",
        },
        {
          key: "catalog.amenities",
          title: "Заалны онцлог",
          url: "/catalog/amenities",
        },
        {
          key: "catalog.custom-fields",
          title: "Нэмэлт талбар",
          url: "/catalog/custom-fields",
        },
      ],
    },
    {
      key: "support",
      title: "Дэмжлэг",
      icon: <LifeBuoyIcon />,
      items: [
        {
          key: "support.tickets",
          title: "Хүсэлт, асуудал",
          url: "/support/tickets",
        },
        {
          key: "support.inbox",
          title: "Ирсэн мэйл",
          url: "/support/inbox",
        },
        {
          key: "support.articles",
          title: "Тусламжийн нийтлэл",
          url: "/support/articles",
        },
      ],
    },
    {
      key: "reports",
      title: "Тайлан",
      url: "/reports",
      icon: <ChartColumnIcon />,
    },
    {
      key: "system",
      title: "Систем",
      icon: <Settings2Icon />,
      items: [
        {
          key: "system.users",
          title: "Админ хэрэглэгч",
          url: "/system/users",
        },
        {
          key: "system.roles",
          title: "Эрх, role",
          url: "/system/roles",
        },
        {
          key: "system.email-templates",
          title: "Мэйл загвар",
          url: "/system/email-templates",
        },
        {
          key: "system.payments",
          title: "Төлбөрийн холболт (QPay)",
          url: "/system/payments",
        },
        {
          key: "system.audit-log",
          title: "Үйлдлийн түүх",
          url: "/system/audit-log",
        },
      ],
    },
  ],
}
