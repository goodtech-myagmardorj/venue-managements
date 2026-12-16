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
import { Label } from "@venue/ui/components/label"
import { EventCalendar } from "@venue/ui/components/reui/event-calendar/event-calendar"
import { EventCalendarContent } from "@venue/ui/components/reui/event-calendar/event-calendar-content"
import {
  EventCalendarDatePicker,
  EventCalendarNav,
  EventCalendarToolbar,
} from "@venue/ui/components/reui/event-calendar/event-calendar-nav"
import type {
  CalendarEvent,
  EventCalendarOccurrence,
  EventCalendarProposedUpdate,
  EventCalendarViewSettings,
} from "@venue/ui/components/reui/event-calendar/event-calendar-types"
import { Switch } from "@venue/ui/components/switch"
import { eventCalendarMn, mn } from "@venue/ui/lib/event-calendar-mn"

import { at, formatDate, formatTime, TIME_ZONE } from "./example-utils"

const DAY_MS = 24 * 60 * 60 * 1000

// Туршилтын дата. Дараа нь API-аас авна.
function createSampleEvents(): CalendarEvent[] {
  return [
    {
      id: "live-music",
      title: "Амьд хөгжим",
      start: at("19:00", -14),
      end: at("21:00", -14),
      color: "#a855f7",
      // Давталтыг объектоор бичих хувилбар
      recurrence: { freq: "weekly", byWeekday: ["FR", "SA"] },
    },
    {
      id: "staff-meeting",
      title: "Ажилчдын хурал",
      start: at("10:00", -14),
      end: at("11:00", -14),
      color: "#64748b",
      // Давталтыг RRULE текстээр бичих хувилбар
      recurrence: "RRULE:FREQ=WEEKLY;BYDAY=MO",
    },
    {
      id: "renovation",
      title: "VIP өрөөний засвар",
      start: at("00:00", 1),
      end: at("00:00", 4),
      allDay: true,
      color: "#f59e0b",
    },
    {
      id: "wedding",
      title: "Хурим (баталгаажсан)",
      start: at("15:00", 2),
      end: at("22:00", 2),
      color: "#f43f5e",
      // Чирэх, сунгах боломжгүй
      readOnly: true,
    },
    {
      id: "corporate",
      title: "Байгууллагын арга хэмжээ",
      start: at("18:00"),
      end: at("22:00"),
      color: "#3b82f6",
    },
    {
      id: "tasting",
      title: "Шинэ цэсний амталгаа",
      start: at("14:00", -1),
      end: at("16:00", -1),
      color: "#22c55e",
    },
  ]
}

const VIEW_SETTINGS = [
  { key: "weekends", label: "Амралтын өдөр" },
  { key: "weekNumbers", label: "7 хоногийн дугаар" },
  { key: "offDays", label: "Амралтын өдрийг саарал болгох" },
] as const

export function VenueScheduleExample() {
  const [events, setEvents] = useState(createSampleEvents)
  const [selected, setSelected] = useState<EventCalendarOccurrence | null>(null)
  const [locked, setLocked] = useState(false)
  const [viewSettings, setViewSettings] = useState<EventCalendarViewSettings>({
    weekends: true,
    weekNumbers: true,
    offDays: true,
  })
  const [message, setMessage] = useState(
    "Хоосон өдөр дээр дарж нэмнэ, чирж зөөнө, дээр нь дарж дэлгэрэнгүйг харна."
  )

  function addEvent(start: Date, end: Date, allDay: boolean) {
    setEvents((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        title: "Шинэ арга хэмжээ",
        start,
        end,
        allDay,
        color: "#14b8a6",
      },
    ])
    setMessage(`${formatDate(start)}-нд шинэ арга хэмжээ нэмлээ.`)
  }

  function handleUpdate(update: EventCalendarProposedUpdate) {
    const { event, occurrence, start, end, allDay } = update
    if (!occurrence?.isRecurring) {
      setMessage(`"${event.title}" шинэчлэгдлээ.`)
      return true
    }
    // Давтагдах арга хэмжээг шууд зөвшөөрвөл бүх цуврал нь шилжинэ.
    // Тиймээс татгалзаад, зөвхөн энэ удаагийнхыг тусдаа event болгож солино.
    setEvents((current) => [
      ...current,
      {
        ...event,
        id: crypto.randomUUID(),
        recurrence: undefined,
        recurringEventId: event.id,
        originalStart: occurrence.start,
        start,
        end,
        allDay,
      },
    ])
    setMessage(`"${event.title}": зөвхөн энэ удаагийнхыг зөөлөө.`)
    return false
  }

  function removeSelected() {
    if (!selected) return
    const id = selected.eventId
    setEvents((current) =>
      current.filter(
        (event) => event.id !== id && event.recurringEventId !== id
      )
    )
    setMessage(`"${selected.event.title}" устгагдлаа.`)
    setSelected(null)
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        {VIEW_SETTINGS.map(({ key, label }) => (
          <Label key={key}>
            <Switch
              size="sm"
              checked={viewSettings[key]}
              onCheckedChange={(checked) =>
                setViewSettings((current) => ({ ...current, [key]: checked }))
              }
            />
            {label}
          </Label>
        ))}
        <Label>
          <Switch size="sm" checked={locked} onCheckedChange={setLocked} />
          Засварлахыг түгжих
        </Label>
      </div>

      <p aria-live="polite" className="text-sm text-muted-foreground">
        {message}
      </p>

      <EventCalendar
        className="h-[calc(100svh-16rem)] min-h-[560px] w-full"
        events={events}
        onEventsChange={setEvents}
        defaultView="month"
        views={["month", "week", "day"]}
        timeZone={TIME_ZONE}
        locale={mn}
        i18n={eventCalendarMn}
        weekStartsOn={1}
        scrollToHour={9}
        showDayAddButton
        eventTooltip
        viewSettings={viewSettings}
        onViewSettingsChange={setViewSettings}
        interactions={{ drag: !locked, resize: !locked, selectSlot: !locked }}
        onEventClick={(occurrence) => setSelected(occurrence)}
        onEventUpdate={handleUpdate}
        onDragBlocked={(occurrence) =>
          setMessage(
            `"${occurrence.event.title}" түгжээтэй тул зөөх боломжгүй.`
          )
        }
        onSlotClick={({ date, end, allDay }) => {
          if (locked) return
          addEvent(date, end ?? new Date(date.getTime() + DAY_MS), allDay)
        }}
        onSelectSlot={({ start, end, allDay }) => addEvent(start, end, allDay)}
      >
        <div className="flex flex-wrap items-center gap-2">
          <EventCalendarNav className="min-w-0 flex-1" />
          <EventCalendarToolbar>
            <EventCalendarDatePicker />
          </EventCalendarToolbar>
        </div>
        <EventCalendarContent />
      </EventCalendar>

      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null)
        }}
      >
        <DialogContent>
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle>{selected.event.title}</DialogTitle>
                <DialogDescription>
                  {formatDate(selected.start)}
                  {selected.allDay
                    ? ", өдөржин"
                    : `, ${formatTime(selected.start)}–${formatTime(selected.end)}`}
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-wrap gap-2">
                {selected.isRecurring && (
                  <Badge variant="secondary">Давтагддаг</Badge>
                )}
                {selected.event.recurringEventId && (
                  <Badge variant="secondary">Цувралаас зөөсөн</Badge>
                )}
                {selected.event.readOnly && (
                  <Badge variant="outline">Түгжээтэй</Badge>
                )}
              </div>
              <DialogFooter>
                <Button
                  variant="destructive"
                  disabled={locked || selected.event.readOnly}
                  onClick={removeSelected}
                >
                  {selected.isRecurring ? "Цувралыг устгах" : "Устгах"}
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
