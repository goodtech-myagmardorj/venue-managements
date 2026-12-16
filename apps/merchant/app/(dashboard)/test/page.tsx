import type { Metadata } from "next"
import { connection } from "next/server"

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@venue/ui/components/tabs"
import { BookingAgendaExample } from "@/features/bookings/booking-agenda-example"
import { BookingCalendarExample } from "@/features/bookings/booking-calendar-example"
import { VenueScheduleExample } from "@/features/bookings/venue-schedule-example"

export const metadata: Metadata = { title: "Календарийн жишээ" }

export default async function TestPage() {
  // Жишээ дата "өнөөдөр"-өөс хамаардаг тул build хийх үед биш, хүсэлт бүрт үүсгэнэ
  await connection()

  return (
    <div className="flex w-full min-w-0 flex-1 flex-col gap-4 p-4">
      <h1 className="text-xl font-semibold">Календарийн жишээ</h1>
      <Tabs defaultValue="tables">
        <TabsList>
          <TabsTrigger value="tables">Ширээний захиалга</TabsTrigger>
          <TabsTrigger value="schedule">Арга хэмжээ</TabsTrigger>
          <TabsTrigger value="agenda">Захиалгын жагсаалт</TabsTrigger>
        </TabsList>
        <TabsContent value="tables">
          <BookingCalendarExample />
        </TabsContent>
        <TabsContent value="schedule">
          <VenueScheduleExample />
        </TabsContent>
        <TabsContent value="agenda">
          <BookingAgendaExample />
        </TabsContent>
      </Tabs>
    </div>
  )
}
