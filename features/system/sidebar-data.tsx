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

import type { AppSidebarData } from "@/components/app-sidebar"

// Platform Admin (дотоод байгууллага)-ийн sidebar.
// Admin merchant-ийн өгөгдлийг засахгүй: зөвхөн хянах, лавлах өгөгдөл удирдана.
export const systemSidebarData: AppSidebarData = {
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
        url: "/admin/account/profile",
        icon: <UserIcon />,
      },
      {
        key: "account.security",
        title: "Нууц үг, аюулгүй байдал",
        url: "/admin/account/security",
        icon: <KeyRoundIcon />,
      },
      {
        key: "account.notifications",
        title: "Мэдэгдлийн тохиргоо",
        url: "/admin/account/notifications",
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
      url: "/admin/dashboard",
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
          url: "/admin/merchants/list",
        },
        {
          key: "merchants.requests",
          title: "Шинэ хүсэлт",
          url: "/admin/merchants/requests",
        },
        {
          key: "merchants.suspended",
          title: "Түдгэлзүүлсэн",
          url: "/admin/merchants/suspended",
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
          url: "/admin/billing/plans",
        },
        {
          key: "billing.features",
          title: "Боломж ба хязгаар",
          url: "/admin/billing/features",
        },
        {
          key: "billing.subscriptions",
          title: "Merchant-ийн багц",
          url: "/admin/billing/subscriptions",
        },
        {
          key: "billing.invoices",
          title: "Нэхэмжлэл",
          url: "/admin/billing/invoices",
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
          url: "/admin/credits/overview",
        },
        {
          key: "credits.ledger",
          title: "Гүйлгээний түүх",
          url: "/admin/credits/ledger",
        },
        {
          key: "credits.adjustments",
          title: "Гараар засвар",
          url: "/admin/credits/adjustments",
        },
        {
          key: "credits.policies",
          title: "Бодлого, хязгаар",
          url: "/admin/credits/policies",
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
          url: "/admin/sites/list",
        },
        {
          key: "sites.domains",
          title: "Домэйн",
          url: "/admin/sites/domains",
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
          url: "/admin/templates/web",
        },
        {
          key: "templates.floorplan",
          title: "Зураглалын загвар",
          url: "/admin/templates/floorplan",
        },
        {
          key: "templates.blocks",
          title: "Builder блокууд",
          url: "/admin/templates/blocks",
        },
      ],
    },
    {
      key: "bookings.overview",
      title: "Захиалга (хяналт)",
      url: "/admin/bookings/overview",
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
          url: "/admin/catalog/venue-types",
        },
        {
          key: "catalog.event-types",
          title: "Эвентийн төрөл",
          url: "/admin/catalog/event-types",
        },
        {
          key: "catalog.amenities",
          title: "Заалны онцлог",
          url: "/admin/catalog/amenities",
        },
        {
          key: "catalog.custom-fields",
          title: "Нэмэлт талбар",
          url: "/admin/catalog/custom-fields",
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
          url: "/admin/support/tickets",
        },
        {
          key: "support.inbox",
          title: "Ирсэн мэйл",
          url: "/admin/support/inbox",
        },
        {
          key: "support.articles",
          title: "Тусламжийн нийтлэл",
          url: "/admin/support/articles",
        },
      ],
    },
    {
      key: "reports",
      title: "Тайлан",
      url: "/admin/reports",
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
          url: "/admin/system/users",
        },
        {
          key: "system.roles",
          title: "Эрх, role",
          url: "/admin/system/roles",
        },
        {
          key: "system.email-templates",
          title: "Мэйл загвар",
          url: "/admin/system/email-templates",
        },
        {
          key: "system.payments",
          title: "Төлбөрийн холболт (QPay)",
          url: "/admin/system/payments",
        },
        {
          key: "system.audit-log",
          title: "Үйлдлийн түүх",
          url: "/admin/system/audit-log",
        },
      ],
    },
  ],
}
