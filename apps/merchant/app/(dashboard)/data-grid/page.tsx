import { readFile } from "node:fs/promises"
import path from "node:path"
import type { Metadata } from "next"

import { Toaster } from "@venue/ui/components/sonner"
import {
  DataGridExample,
  type DataGridExampleName,
} from "@/features/data-grid/data-grid-example"

export const metadata: Metadata = { title: "Data grid" }

// https://reui.io/components/data-grid дээрх үнэгүй 34 жишээ, ижил дарааллаар.
// [гарчиг, тайлбар, reui.io дээрх өндөр]
const EXAMPLES: [title: string, description: string, height: number][] = [
  ["Хуудаслалт", "Үндсэн хүснэгт, доороо хуудаслалттай.", 400],
  ["Нүдний хүрээ", "Багана хооронд босоо зураастай.", 504],
  ["Шигүү мөр", "Мөрийн өндрийг багасгаж, олон мөр багтаана.", 392],
  ["Хүрээгүй", "Мөр хоорондын зураасгүй хүснэгт.", 508],
  ["Судалтай мөр", "Мөрүүд ээлжилсэн дэвсгэртэй.", 440],
  ["Автомат өргөн", "Баганын өргөн агуулгаасаа хамаарна.", 500],
  ["Мөр сонгох", "Checkbox-оор нэг, олон эсвэл бүх мөрийг сонгоно.", 504],
  ["Дэлгэдэг мөр", "Мөрийг дэлгэж нэмэлт мэдээлэл харна.", 436],
  ["Дотоод хүснэгт", "Мөрийг дэлгэхэд дотор нь өөр хүснэгт гарна.", 504],
  ["Icon-той багана", "Баганын гарчигт icon нэмсэн.", 500],
  ["Эрэмбэлэх", "Баганын гарчиг дээр дарж эрэмбэлнэ.", 504],
  ["Багана зөөх", "Гарчгийн цэснээс баганыг зүүн, баруун тийш зөөнө.", 504],
  ["Багана чирэх", "Баганыг чирж дарааллыг нь солино.", 420],
  ["Мөр чирэх", "Мөрийг чирж дарааллыг нь солино.", 440],
  ["Баганын өргөн солих", "Баганын ирмэгээс чирж өргөнийг нь солино.", 508],
  [
    "Багана бэхлэх",
    "Баганыг зүүн, баруун талд бэхэлж хажуу тийш гүйлгэнэ.",
    420,
  ],
  ["Бэхэлсэн толгой", "Доош гүйлгэхэд гарчгийн мөр дээрээ үлдэнэ.", 560],
  ["Баганын удирдлага", "Эрэмбэлэх, зөөх, бэхлэх үйлдэл нэг цэсэнд.", 504],
  ["Card дотор", "Гарчиг, товчтой Card дотор байрлуулсан.", 584],
  ["Багана нуух", "Харагдах баганыг цэснээс сонгоно.", 584],
  ["Ачаалж буй төлөв", "Дата ирэх хүртэл skeleton харуулна.", 544],
  ["CRUD", "Хайх, шүүх, сонгох, мөр бүрийн үйлдлийн цэс.", 592],
  ["CRUD, Frame дотор", "Өмнөх жишээг Frame хүрээнд байрлуулсан.", 600],
  ["Нийт дүнгийн мөр", "Хүснэгтийн доод талд нийт дүнтэй.", 556],
  ["Хураангуй үзүүлэлт", "Доод талд хураангуй тоон үзүүлэлттэй.", 612],
  ["Багана бүрийн дүн", "Багана бүрийн доор нэгтгэсэн дүнтэй.", 620],
  [
    "Төгсгөлгүй гүйлгэх, локал",
    "Бүх дата браузерт, харагдах мөрийг л зурна.",
    548,
  ],
  [
    "Төгсгөлгүй гүйлгэх, сервер",
    "Доош гүйлгэх тусам дараагийн датаг татна.",
    548,
  ],
  ["Мөр бэхлэх", "Сонгосон мөрийг хүснэгтийн дээд талд бэхэлнэ.", 760],
  ["Мод бүтэцтэй мөр", "Эцэг, хүүхэд мөрүүдийг дэлгэж, хураана.", 608],
  ["Excel шиг засах", "Нүд сонгох, хуулах, буулгах, шууд засах.", 560],
  ["Багана virtualization", "Олон баганаас зөвхөн харагдахыг нь зурна.", 620],
  ["Орчуулга", "Хүснэгтийн бичгийг өөр хэлээр харуулна.", 480],
  [
    "Сервер талын хуудаслалт",
    "Хуудаслалт, эрэмбэ, хайлт, шүүлт сервер талд.",
    500,
  ],
]

// Харуулж буй код нь ажиллаж буй файлтайгаа үргэлж ижил байхын тулд файлаас шууд уншина
function readExample(name: DataGridExampleName) {
  return readFile(
    path.join(
      process.cwd(),
      "../../packages/ui/src/components/examples",
      `${name}.tsx`
    ),
    "utf8"
  )
}

export default async function DataGridPage() {
  const examples = await Promise.all(
    EXAMPLES.map(async ([title, description, height], index) => {
      const name = `c-data-grid-${index + 1}` as DataGridExampleName
      return {
        name,
        title: `${index + 1}. ${title}`,
        description,
        height,
        code: await readExample(name),
      }
    })
  )

  return (
    <div className="mx-auto flex w-full max-w-6xl min-w-0 flex-1 flex-col gap-8 p-4">
      <div>
        <h1 className="text-xl font-semibold">Data grid</h1>
        <p className="text-sm text-muted-foreground">
          ReUI Data Grid-ийн албан ёсны үнэгүй 34 жишээ, кодтой нь.
        </p>
      </div>
      <nav className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
        {examples.map(({ name, title }) => (
          <a
            key={name}
            href={`#${name}`}
            className="text-muted-foreground hover:text-foreground"
          >
            {title}
          </a>
        ))}
      </nav>
      {examples.map((example) => (
        <DataGridExample key={example.name} {...example} />
      ))}
      <Toaster />
    </div>
  )
}
