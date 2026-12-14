import {
  ArmchairIcon,
  BellIcon,
  CalendarCheckIcon,
  ChartColumnIcon,
  CoinsIcon,
  GlobeIcon,
  KeyRoundIcon,
  LayoutDashboardIcon,
  LifeBuoyIcon,
  PackageIcon,
  Settings2Icon,
  SparklesIcon,
  StoreIcon,
  TicketPercentIcon,
  UserCogIcon,
  UserIcon,
  UsersIcon,
} from "lucide-react"

import type { AppSidebarData } from "@venue/shell/app-sidebar"

// Merchant (харилцагч байгууллага)-ийн sidebar.
// Дараа нь дээд талд заал/салбар сонгогч нэмэгдэнэ.
export const merchantSidebarData: AppSidebarData = {
  user: {
    name: "Бат Болд",
    email: "merchant@example.com",
    avatar: "",
    role: "Эзэмшигч",
  },
  userMenu: [
    [
      {
        key: "settings.subscription",
        title: "Багцаа ахиулах",
        url: "/settings/subscription",
        icon: <SparklesIcon />,
        highlight: true,
      },
    ],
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
    [
      {
        key: "help",
        title: "Тусламж, дэмжлэг",
        url: "/help",
        icon: <LifeBuoyIcon />,
      },
    ],
  ],
  teams: [{ name: "Миний байгууллага", logo: <StoreIcon />, plan: "Merchant" }],
  navMain: [
    {
      key: "dashboard",
      title: "Хянах самбар",
      url: "/dashboard",
      icon: <LayoutDashboardIcon />,
    },
    {
      key: "bookings",
      title: "Захиалга",
      icon: <CalendarCheckIcon />,
      permission: "booking.manage",
      items: [
        {
          key: "bookings.calendar",
          title: "Календарь",
          url: "/bookings/calendar",
        },
        {
          key: "bookings.list",
          title: "Жагсаалт",
          url: "/bookings/list",
        },
        {
          key: "bookings.pending",
          title: "Хүлээгдэж буй",
          url: "/bookings/pending",
        },
      ],
    },
    {
      key: "floorplans",
      title: "Талбайн зураглал",
      icon: <ArmchairIcon />,
      permission: "floorplan.edit",
      items: [
        {
          key: "floorplans.spaces",
          title: "Заал, талбай",
          url: "/floorplans/spaces",
        },
        {
          key: "floorplans.editor",
          title: "Зураглал засах",
          url: "/floorplans/editor",
        },
        {
          key: "floorplans.tables",
          title: "Ширээний жагсаалт",
          url: "/floorplans/tables",
        },
      ],
    },
    {
      key: "website",
      title: "Вэбсайт",
      icon: <GlobeIcon />,
      permission: "site.edit",
      items: [
        {
          key: "website.pages",
          title: "Хуудаснууд",
          url: "/website/pages",
        },
        {
          key: "website.theme",
          title: "Загвар, өнгө",
          url: "/website/theme",
        },
        {
          key: "website.domain",
          title: "Домэйн",
          url: "/website/domain",
          feature: "custom_domain",
        },
        {
          key: "website.versions",
          title: "Нийтлэлийн түүх",
          url: "/website/versions",
        },
      ],
    },
    {
      key: "catalog",
      title: "Каталог",
      icon: <PackageIcon />,
      permission: "catalog.manage",
      items: [
        {
          key: "catalog.services",
          title: "Үндсэн үйлчилгээ",
          url: "/catalog/services",
        },
        {
          key: "catalog.addons",
          title: "Дагалдах үйлчилгээ",
          url: "/catalog/addons",
        },
        {
          key: "catalog.packages",
          title: "Багц",
          url: "/catalog/packages",
        },
        {
          key: "catalog.products",
          title: "Бүтээгдэхүүн",
          url: "/catalog/products",
          feature: "ecommerce",
        },
      ],
    },
    {
      key: "promotions",
      title: "Урамшуулал",
      icon: <TicketPercentIcon />,
      feature: "promotions",
      items: [
        {
          key: "promotions.discounts",
          title: "Хөнгөлөлт",
          url: "/promotions/discounts",
        },
        {
          key: "promotions.campaigns",
          title: "Campaign",
          url: "/promotions/campaigns",
        },
      ],
    },
    {
      key: "loyalty",
      title: "Оноо ба кредит",
      icon: <CoinsIcon />,
      permission: "loyalty.manage",
      feature: "loyalty",
      items: [
        {
          key: "loyalty.rules",
          title: "Онооны дүрэм",
          url: "/loyalty/rules",
        },
        {
          key: "loyalty.tiers",
          title: "Гишүүнчлэлийн түвшин",
          url: "/loyalty/tiers",
        },
        {
          key: "loyalty.gift-cards",
          title: "Бэлгийн карт",
          url: "/loyalty/gift-cards",
        },
        {
          key: "loyalty.passes",
          title: "Урьдчилсан багц, тасалбар",
          url: "/loyalty/passes",
        },
        {
          key: "loyalty.ledger",
          title: "Гүйлгээний түүх",
          url: "/loyalty/ledger",
        },
        {
          key: "loyalty.settings",
          title: "Тохиргоо",
          url: "/loyalty/settings",
        },
      ],
    },
    {
      key: "customers",
      title: "Харилцагчид",
      url: "/customers",
      icon: <UsersIcon />,
    },
    {
      key: "reports",
      title: "Тайлан",
      url: "/reports",
      icon: <ChartColumnIcon />,
      permission: "report.view",
    },
    {
      key: "team",
      title: "Баг",
      icon: <UserCogIcon />,
      permission: "team.manage",
      items: [
        {
          key: "team.members",
          title: "Гишүүд",
          url: "/team/members",
        },
        {
          key: "team.roles",
          title: "Эрх",
          url: "/team/roles",
        },
      ],
    },
    {
      key: "settings",
      title: "Тохиргоо",
      icon: <Settings2Icon />,
      permission: "settings.manage",
      items: [
        {
          key: "settings.profile",
          title: "Байгууллагын мэдээлэл",
          url: "/settings/profile",
        },
        {
          key: "settings.hours",
          title: "Ажлын цаг",
          url: "/settings/hours",
        },
        {
          key: "settings.booking-rules",
          title: "Захиалгын дүрэм",
          url: "/settings/booking-rules",
        },
        {
          key: "settings.payments",
          title: "Төлбөр, урьдчилгаа",
          url: "/settings/payments",
        },
        {
          key: "settings.subscription",
          title: "Миний багц",
          url: "/settings/subscription",
        },
      ],
    },
  ],
}
