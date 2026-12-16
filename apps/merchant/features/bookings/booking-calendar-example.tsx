"use client"

import { useState } from "react"

import { EventCalendar } from "@venue/ui/components/reui/event-calendar/event-calendar"
import { EventCalendarContent } from "@venue/ui/components/reui/event-calendar/event-calendar-content"
import { EventCalendarNav } from "@venue/ui/components/reui/event-calendar/event-calendar-nav"
import type {
  CalendarEvent,
  EventCalendarProposedUpdate,
  EventCalendarResource,
} from "@venue/ui/components/reui/event-calendar/event-calendar-types"
import { eventCalendarMn, mn } from "@venue/ui/lib/event-calendar-mn"

import { at, TIME_ZONE } from "./example-utils"

const TABLES: EventCalendarResource[] = [
  { id: "t1", title: "Ширээ 1 (2 хүн)" },
  { id: "t2", title: "Ширээ 2 (4 хүн)" },
  { id: "t3", title: "Ширээ 3 (4 хүн)" },
  { id: "vip", title: "VIP өрөө (10 хүн)" },
]

// Туршилтын дата. Дараа нь API-аас авна.
function createSampleBookings(): CalendarEvent[] {
  return [
    {
      id: "b1",
      title: "Болд · 2 хүн",
      start: at("12:00"),
      end: at("13:30"),
      resourceId: "t1",
      color: "#3b82f6",
    },
    {
      id: "b2",
      title: "Сараа · 4 хүн",
      start: at("13:00"),
      end: at("15:00"),
      resourceId: "t2",
      color: "#22c55e",
    },
    {
      id: "b3",
      title: "Тэмүүлэн · 3 хүн",
      start: at("15:30"),
      end: at("17:00"),
      resourceId: "t2",
      color: "#f59e0b",
    },
    {
      id: "b4",
      title: "Номин · 4 хүн",
      start: at("14:00"),
      end: at("16:00"),
      resourceId: "t3",
      color: "#3b82f6",
    },
    {
      id: "b5",
      title: "Төрсөн өдөр · 10 хүн",
      start: at("16:00"),
      end: at("19:00"),
      resourceId: "vip",
      color: "#a855f7",
    },
  ]
}

type Slot = {
  id?: string
  resourceId?: string
  start: Date
  end: Date
  allDay: boolean
}

// Захиалж болох эсэх: ширээ сул, хамгийн багадаа 30 минут.
// Зөвхөн дэлгэцийн шалгалт: жинхэнэ хамгаалалт нь backend дээр байна.
const MIN_DURATION_MS = 30 * 60 * 1000

function canBook(bookings: CalendarEvent[], slot: Slot) {
  if (!slot.resourceId || slot.allDay) return false
  if (slot.end.getTime() - slot.start.getTime() < MIN_DURATION_MS) return false
  return !bookings.some(
    (booking) =>
      booking.id !== slot.id &&
      booking.resourceId === slot.resourceId &&
      booking.start < slot.end &&
      booking.end > slot.start
  )
}

export function BookingCalendarExample() {
  const [bookings, setBookings] = useState(createSampleBookings)

  const canUpdate = (update: EventCalendarProposedUpdate) =>
    canBook(bookings, {
      id: update.event.id,
      resourceId: update.resourceId ?? update.event.resourceId,
      start: update.start,
      end: update.end,
      allDay: update.allDay,
    })

  return (
    <EventCalendar
      className="h-[calc(100svh-11rem)] min-h-[560px] w-full"
      events={bookings}
      onEventsChange={setBookings}
      resources={TABLES}
      defaultView="resource"
      timeZone={TIME_ZONE}
      locale={mn}
      i18n={eventCalendarMn}
      weekStartsOn={1}
      dayStartHour={10}
      dayEndHour={24}
      slotDuration={60}
      snapDuration={15}
      // canDropEvent чирэх үед анхааруулна, onEventUpdate тавих үед буцаана. Хоёулаа хэрэгтэй.
      canDropEvent={canUpdate}
      onEventUpdate={canUpdate}
      // Хоосон зайг чирж шинэ захиалга үүсгэнэ ("Ширээгээр" харагдац дээр)
      canSelectSlot={(slot) => canBook(bookings, slot)}
      onSelectSlot={(slot) => {
        if (!canBook(bookings, slot)) return
        setBookings((current) => [
          ...current,
          {
            id: crypto.randomUUID(),
            title: "Шинэ захиалга",
            start: slot.start,
            end: slot.end,
            resourceId: slot.resourceId,
            color: "#64748b",
          },
        ])
      }}
    >
      <EventCalendarNav />
      <EventCalendarContent />
    </EventCalendar>
  )
}
