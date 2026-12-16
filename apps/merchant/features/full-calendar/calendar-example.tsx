"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import { CheckIcon, CodeIcon, CopyIcon } from "lucide-react"

import { Button } from "@venue/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@venue/ui/components/dialog"
import { Spinner } from "@venue/ui/components/spinner"

// Жишээнүүд "өнөөдөр"-өөс хамаарсан дататай тул зөвхөн браузер дээр зурна (ssr: false).
// Ингэснээр server, браузерын цагийн бүсийн зөрүүнээс hydration алдаа гарахгүй.
const loading = () => (
  <div className="flex h-[640px] items-center justify-center">
    <Spinner />
  </div>
)

const PREVIEWS = {
  "c-event-calendar-1": dynamic(
    () =>
      import("@venue/ui/components/examples/c-event-calendar-1").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-event-calendar-2": dynamic(
    () =>
      import("@venue/ui/components/examples/c-event-calendar-2").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-event-calendar-3": dynamic(
    () =>
      import("@venue/ui/components/examples/c-event-calendar-3").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-event-calendar-4": dynamic(
    () =>
      import("@venue/ui/components/examples/c-event-calendar-4").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-event-calendar-5": dynamic(
    () =>
      import("@venue/ui/components/examples/c-event-calendar-5").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
}

export type CalendarExampleName = keyof typeof PREVIEWS

type CalendarExampleProps = {
  name: CalendarExampleName
  title: string
  description: string
  // Жишээний файлын бүтэн эх код
  code: string
}

// reui.io дээрх шиг: дээр нь ажиллаж байгаа жишээ, доор нь тайлбар ба "Код харах" товч
export function CalendarExample({
  name,
  title,
  description,
  code,
}: CalendarExampleProps) {
  const Preview = PREVIEWS[name]
  const [copied, setCopied] = useState(false)

  async function copyCode() {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="overflow-hidden rounded-xl border">
      <Preview />
      <div className="flex flex-wrap items-center justify-between gap-3 border-t bg-muted/30 px-4 py-3">
        <div className="min-w-0">
          <h2 className="font-medium">{title}</h2>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <Dialog>
          <DialogTrigger render={<Button variant="outline" size="sm" />}>
            <CodeIcon data-icon="inline-start" />
            Код харах
          </DialogTrigger>
          <DialogContent className="grid-cols-1 sm:max-w-[min(64rem,calc(100%-2rem))]">
            <DialogHeader>
              <DialogTitle>{title}</DialogTitle>
              <DialogDescription>
                packages/ui/src/components/examples/{name}.tsx
              </DialogDescription>
            </DialogHeader>
            <pre className="max-h-[65svh] overflow-auto rounded-lg border bg-muted/50 p-4 font-mono text-xs leading-relaxed">
              <code>{code}</code>
            </pre>
            <Button className="justify-self-end" onClick={copyCode}>
              {copied ? (
                <CheckIcon data-icon="inline-start" />
              ) : (
                <CopyIcon data-icon="inline-start" />
              )}
              {copied ? "Хуулагдлаа" : "Код хуулах"}
            </Button>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}
