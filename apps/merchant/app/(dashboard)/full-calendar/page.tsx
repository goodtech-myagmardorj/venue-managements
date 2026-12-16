import { readFile } from "node:fs/promises"
import path from "node:path"
import type { Metadata } from "next"

import {
  CalendarExample,
  type CalendarExampleName,
} from "@/features/full-calendar/calendar-example"

export const metadata: Metadata = { title: "Full calendar" }

// https://reui.io/components/event-calendar дээрх 5 жишээ, ижил дарааллаар
const EXAMPLES: {
  name: CalendarExampleName
  title: string
  description: string
}[] = [
  {
    name: "c-event-calendar-1",
    title: "Бүх харагдац, тохиргоо",
    description:
      "Сар, 7 хоног, өдөр, жагсаалт, нөөцөөр. Settings дотроос бүгдийг шууд сольж үзнэ.",
  },
  {
    name: "c-event-calendar-2",
    title: "Өрөөний захиалга",
    description: "Өрөө бүр нэг багана: зочидтой, гарах, цэвэрлэгээ, орох.",
  },
  {
    name: "c-event-calendar-3",
    title: "Event нэмэх, засах, устгах",
    description: "Хоосон өдөр эсвэл event дээр дарахад форм нээгдэнэ.",
  },
  {
    name: "c-event-calendar-4",
    title: "Өөрийн загвартай event",
    description: "Icon-той, олон өдөр үргэлжлэх төслүүд (renderEvent).",
  },
  {
    name: "c-event-calendar-5",
    title: "Чирж цаг захиалах",
    description: "Сул цагийг чирж захиална. Давхцсан цагийг хориглоно.",
  },
]

// Харуулж буй код нь ажиллаж буй файлтайгаа үргэлж ижил байхын тулд файлаас шууд уншина
function readExample(name: CalendarExampleName) {
  return readFile(
    path.join(
      process.cwd(),
      "../../packages/ui/src/components/examples",
      `${name}.tsx`
    ),
    "utf8"
  )
}

export default async function FullCalendarPage() {
  const examples = await Promise.all(
    EXAMPLES.map(async (example) => ({
      ...example,
      code: await readExample(example.name),
    }))
  )

  return (
    <div className="mx-auto flex w-full max-w-6xl min-w-0 flex-1 flex-col gap-8 p-4">
      <div>
        <h1 className="text-xl font-semibold">Full calendar</h1>
        <p className="text-sm text-muted-foreground">
          ReUI Event Calendar-ийн албан ёсны 5 жишээ, кодтой нь.
        </p>
      </div>
      {examples.map((example) => (
        <CalendarExample key={example.name} {...example} />
      ))}
    </div>
  )
}
