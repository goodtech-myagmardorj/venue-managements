import { format, subMilliseconds } from "date-fns"
import { mn } from "date-fns/locale/mn"

import type { EventCalendarI18nOverrides } from "@venue/ui/components/reui/event-calendar/event-calendar-i18n"

const DAY = "yyyy 'оны' M'-р сарын' d"

// EventCalendar-ийн монгол орчуулга. Бүх апп-д хуваалцагдана.
// Хэрэглэх нь: <EventCalendar locale={mn} i18n={eventCalendarMn} />
export const eventCalendarMn: EventCalendarI18nOverrides = {
  labels: {
    today: "Өнөөдөр",
    previous: "Өмнөх",
    next: "Дараах",
    addEvent: "Захиалга нэмэх",
    allDay: "Өдөржин",
    more: (count) => `+${count} бусад`,
    noEvents: "Захиалга алга",
    loading: "Ачаалж байна",
    event: "захиалга",
    events: (count) => `${count} захиалга`,
    selectView: "Харагдац сонгох",
    // Сарын харагдацын нарийн баганад багтах ёстой тул зөвхөн дугаар
    week: (weekNumber) => `${weekNumber}`,
    resources: "Ширээ",
    goToDate: "Огноо руу очих",
    dropNotAllowed: "Энд байрлуулах боломжгүй",
    continues: "үргэлжилнэ",
    timeFrom: (time) => `${time}-с эхлэн`,
    timeUntil: (time) => `${time} хүртэл`,
    toggleDayEvents: (count) => `${count} захиалга`,
  },
  viewNames: {
    month: "Сар",
    week: "7 хоног",
    day: "Өдөр",
    days: (count) => `${count} өдөр`,
    agenda: "Жагсаалт",
    resource: "Ширээгээр",
  },
  formats: {
    monthTitle: "yyyy 'оны' M'-р сар'",
    dayTitle: `${DAY}, EEEE`,
    agendaDayHeader: "M'-р сарын' d, EEEE",
    moreDayHeader: "M'-р сарын' d, EEEE",
    monthCellAriaLabel: `${DAY}, EEEE`,
    dayAria: `${DAY}, EEEE`,
    timeGutter: "HH:mm",
    timeGutterMinute: "HH:mm",
    eventTime: "HH:mm",
  },
  functions: {
    formatTitle: (view, { date, activeRange, locale }) => {
      if (view === "month") {
        return format(date, "yyyy 'оны' M'-р сар'", { locale })
      }
      if (view === "day" || view === "resource") {
        return format(date, `${DAY}, EEEE`, { locale })
      }
      // activeRange.end нь тухайн хугацаанд ордоггүй тул 1ms хасаж сүүлийн өдрийг авна
      const last = subMilliseconds(activeRange.end, 1)
      return `${format(activeRange.start, DAY, { locale })} – ${format(last, "M'-р сарын' d", { locale })}`
    },
  },
}

export { mn }
