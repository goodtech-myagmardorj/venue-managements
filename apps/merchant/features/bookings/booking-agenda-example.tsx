"use client"

import { useState } from "react"

import { Badge } from "@venue/ui/components/badge"
import { Button } from "@venue/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@venue/ui/components/dialog"
import {
  EventCalendar,
  type EventCalendarRenderEventProps,
} from "@venue/ui/components/reui/event-calendar/event-calendar"
import { EventCalendarContent } from "@venue/ui/components/reui/event-calendar/event-calendar-content"
import { EventCalendarNav } from "@venue/ui/components/reui/event-calendar/event-calendar-nav"
import type { CalendarEvent } from "@venue/ui/components/reui/event-calendar/event-calendar-types"
import { ToggleGroup, ToggleGroupItem } from "@venue/ui/components/toggle-group"
import { eventCalendarMn, mn } from "@venue/ui/lib/event-calendar-mn"

import { at, formatDate, formatTime, TIME_ZONE } from "./example-utils"

const STATUS = {
  pending: { label: "Хүлээгдэж буй", color: "#f59e0b", badge: "outline" },
  confirmed: { label: "Баталгаажсан", color: "#22c55e", badge: "secondary" },
  cancelled: { label: "Цуцалсан", color: "#ef4444", badge: "destructive" },
} as const

type Status = keyof typeof STATUS
type Filter = Status | "all"

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "Бүгд" },
  { value: "pending", label: STATUS.pending.label },
  { value: "confirmed", label: STATUS.confirmed.label },
  { value: "cancelled", label: STATUS.cancelled.label },
]

// Захиалгын нэмэлт мэдээлэл. CalendarEvent<BookingData>-ийн data талбарт орно.
type BookingData = {
  guests: number
  phone: string
  table: string
  status: Status
}

// Туршилтын дата: [нэр, өдөр, эхлэх, дуусах, хүн, ширээ, төлөв]. Дараа нь API-аас авна.
const SAMPLE: [string, number, string, string, number, string, Status][] = [
  ["Болд", 0, "12:00", "13:30", 2, "Ширээ 1", "confirmed"],
  ["Сараа", 0, "18:00", "20:00", 4, "Ширээ 2", "pending"],
  ["Тэмүүлэн", 0, "19:00", "21:00", 3, "Ширээ 3", "confirmed"],
  ["Номин", 1, "13:00", "14:30", 4, "Ширээ 2", "cancelled"],
  ["Ганаа", 1, "18:30", "20:30", 10, "VIP өрөө", "pending"],
  ["Оюунаа", 2, "19:00", "21:30", 6, "VIP өрөө", "confirmed"],
  ["Бат-Эрдэнэ", 4, "17:00", "19:00", 2, "Ширээ 1", "pending"],
]

function createSampleBookings(): CalendarEvent<BookingData>[] {
  return SAMPLE.map(([title, day, start, end, guests, table, status], i) => ({
    id: `booking-${i}`,
    title,
    start: at(start, day),
    end: at(end, day),
    data: { guests, table, status, phone: `0000-000${i}` },
  }))
}

// Оргил цаг 18:00–21:00
const PEAK_START_MIN = 18 * 60
const PEAK_END_MIN = 21 * 60

// Өдөр, олон өдрийн харагдац дээрх захиалгын хайрцаг
function renderBooking({
  occurrence,
}: EventCalendarRenderEventProps<BookingData>) {
  const { title, data } = occurrence.event
  return (
    <span className="flex min-w-0 flex-col">
      <span className="truncate font-medium">{title}</span>
      <span className="truncate text-xs opacity-80">
        {data?.guests} хүн · {data?.table}
      </span>
    </span>
  )
}

// Жагсаалт харагдац дээрх нэг мөр
function renderBookingRow({
  occurrence,
}: EventCalendarRenderEventProps<BookingData>) {
  const { title, data } = occurrence.event
  if (!data) return title
  const status = STATUS[data.status]
  return (
    <span className="flex w-full flex-wrap items-center gap-x-3 gap-y-1">
      <span className="w-24 text-muted-foreground tabular-nums">
        {formatTime(occurrence.start)}–{formatTime(occurrence.end)}
      </span>
      <span className="font-medium">{title}</span>
      <span className="text-muted-foreground">
        {data.guests} хүн · {data.table}
      </span>
      <Badge variant={status.badge}>{status.label}</Badge>
    </span>
  )
}

export function BookingAgendaExample() {
  const [bookings, setBookings] = useState(createSampleBookings)
  const [filter, setFilter] = useState<Filter>("all")
  const [loading, setLoading] = useState(false)
  const [range, setRange] = useState("")
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const selected = bookings.find((booking) => booking.id === selectedId)

  const visibleBookings = bookings
    .filter(({ data }) => filter === "all" || data?.status === filter)
    .map((booking) => ({
      ...booking,
      color: booking.data && STATUS[booking.data.status].color,
    }))

  function setStatus(status: Status) {
    setBookings((current) =>
      current.map((booking) =>
        booking.id === selectedId && booking.data
          ? { ...booking, data: { ...booking.data, status } }
          : booking
      )
    )
    setSelectedId(null)
  }

  // API-аас дахин татаж байгааг дуурайлгана
  function simulateReload() {
    setLoading(true)
    setTimeout(() => setLoading(false), 1500)
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <ToggleGroup
          variant="outline"
          size="sm"
          value={[filter]}
          onValueChange={(value) => {
            const next = FILTERS.find((item) => item.value === value[0])
            if (next) setFilter(next.value)
          }}
        >
          {FILTERS.map(({ value, label }) => (
            <ToggleGroupItem key={value} value={value}>
              {label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <Button
          variant="outline"
          size="sm"
          disabled={loading}
          onClick={simulateReload}
        >
          {loading ? "Ачаалж байна…" : "Дахин ачаалах"}
        </Button>
        <span className="text-sm text-muted-foreground">
          API-аас татах хугацаа: {range}
        </span>
      </div>

      <EventCalendar<BookingData>
        className="h-[calc(100svh-14rem)] min-h-[560px] w-full"
        events={visibleBookings}
        loading={loading}
        defaultView="agenda"
        views={["agenda", "days", "day"]}
        dayCountPresets={[3, 5]}
        agendaDayCount={14}
        timeZone={TIME_ZONE}
        locale={mn}
        i18n={eventCalendarMn}
        weekStartsOn={1}
        dayStartHour={10}
        dayEndHour={24}
        scrollToHour={16}
        interactions={{ drag: false, resize: false, selectSlot: false }}
        onEventClick={(occurrence) => setSelectedId(occurrence.eventId)}
        onRangeChange={({ range: { start, end } }) =>
          // end нь хугацаанд ордоггүй тул 1ms хасаж сүүлийн өдрийг харуулна
          setRange(
            `${formatDate(start)} – ${formatDate(new Date(end.getTime() - 1))}`
          )
        }
        renderEvent={renderBooking}
        renderAgendaEvent={renderBookingRow}
        renderDayColumnBackground={({ boundsStartMin }) => (
          <div
            className="absolute inset-x-0 bg-amber-500/10"
            style={{
              top: `calc(var(--ec-hour-height) * ${(PEAK_START_MIN - boundsStartMin) / 60})`,
              height: `calc(var(--ec-hour-height) * ${(PEAK_END_MIN - PEAK_START_MIN) / 60})`,
            }}
          />
        )}
      >
        <EventCalendarNav />
        <EventCalendarContent />
      </EventCalendar>

      <Dialog
        open={selected !== undefined}
        onOpenChange={(open) => {
          if (!open) setSelectedId(null)
        }}
      >
        <DialogContent>
          {selected?.data && (
            <>
              <DialogHeader>
                <DialogTitle>{selected.title}</DialogTitle>
                <DialogDescription>
                  {formatDate(selected.start)}, {formatTime(selected.start)}–
                  {formatTime(selected.end)}
                </DialogDescription>
              </DialogHeader>
              <p>
                {selected.data.guests} хүн · {selected.data.table} · Утас:{" "}
                {selected.data.phone}
              </p>
              <DialogFooter>
                <Button
                  variant="outline"
                  disabled={selected.data.status === "cancelled"}
                  onClick={() => setStatus("cancelled")}
                >
                  Цуцлах
                </Button>
                <Button
                  disabled={selected.data.status === "confirmed"}
                  onClick={() => setStatus("confirmed")}
                >
                  Баталгаажуулах
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
