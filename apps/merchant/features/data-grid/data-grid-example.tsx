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

// Зарим жишээ Math.random, Date ашигладаг тул зөвхөн браузер дээр зурна (ssr: false).
// Ингэснээр server, браузерын зөрүүнээс hydration алдаа гарахгүй.
const loading = () => (
  <div className="flex h-full items-center justify-center">
    <Spinner />
  </div>
)

const PREVIEWS = {
  "c-data-grid-1": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-1").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-2": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-2").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-3": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-3").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-4": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-4").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-5": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-5").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-6": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-6").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-7": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-7").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-8": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-8").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-9": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-9").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-10": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-10").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-11": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-11").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-12": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-12").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-13": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-13").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-14": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-14").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-15": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-15").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-16": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-16").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-17": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-17").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-18": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-18").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-19": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-19").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-20": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-20").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-21": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-21").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-22": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-22").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-23": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-23").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-24": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-24").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-25": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-25").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-26": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-26").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-27": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-27").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-28": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-28").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-29": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-29").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-30": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-30").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-31": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-31").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-32": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-32").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-33": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-33").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
  "c-data-grid-34": dynamic(
    () =>
      import("@venue/ui/components/examples/c-data-grid-34").then(
        (m) => m.Pattern
      ),
    { ssr: false, loading }
  ),
}

export type DataGridExampleName = keyof typeof PREVIEWS

type DataGridExampleProps = {
  name: DataGridExampleName
  title: string
  description: string
  // reui.io дээрх жишээний өндөр (px). Ачаалж байх үед хуудас үсрэхээс сэргийлнэ.
  height: number
  // Жишээний файлын бүтэн эх код
  code: string
}

// reui.io дээрх шиг: дээр нь ажиллаж байгаа жишээ, доор нь тайлбар ба "Код харах" товч
export function DataGridExample({
  name,
  title,
  description,
  height,
  code,
}: DataGridExampleProps) {
  const Preview = PREVIEWS[name]
  const [copied, setCopied] = useState(false)

  async function copyCode() {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section
      id={name}
      className="scroll-mt-20 overflow-hidden rounded-xl border"
    >
      <div
        className="grid grid-cols-1 items-center p-4"
        style={{ minHeight: height }}
      >
        <Preview />
      </div>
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
