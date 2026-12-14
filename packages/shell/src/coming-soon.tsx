import Link from "next/link"
import { ArrowLeftIcon, HammerIcon } from "lucide-react"

import { Badge } from "@venue/ui/components/badge"
import { Button } from "@venue/ui/components/button"

type ComingSoonProps = {
  // Хуудасны нэр, жишээ нь "Календарь"
  title: string
  // Цэсний бүлэг, жишээ нь "Захиалга"
  section?: string
  // Энэ хуудсанд юу хийгдэхийг нэг өгүүлбэрээр
  description?: string
  // Буцах товчны хаяг (тухайн хэсгийн хянах самбар). Хянах самбар өөрөө бол өгөхгүй.
  backHref?: string
}

// Хараахан хийгдээгүй хуудсанд харуулах дундын компонент.
// 404 биш: хуудас байгаа, зүгээр л хөгжүүлэлт явагдаж байна гэдгийг ойлгуулна.
export function ComingSoon({
  title,
  section,
  description,
  backHref,
}: ComingSoonProps) {
  return (
    <div className="flex w-full flex-1 items-center justify-center p-4 md:p-8">
      <div className="relative flex w-full max-w-xl flex-col items-center gap-6 overflow-hidden rounded-2xl border border-dashed bg-muted/30 px-6 py-14 text-center">
        {/* Арын зөөлөн судал: "барилгын талбай" мэдрэмж */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-[repeating-linear-gradient(-45deg,var(--color-primary)_0_10px,transparent_10px_20px)] opacity-20"
        />

        <div className="relative flex size-16 items-center justify-center">
          <span className="absolute inset-0 animate-ping rounded-full bg-primary/10 [animation-duration:2.5s]" />
          <span className="relative flex size-16 items-center justify-center rounded-full bg-background shadow-sm ring-1 ring-border">
            <HammerIcon className="size-7 text-primary" />
          </span>
        </div>

        <Badge variant="secondary" className="gap-1.5">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-amber-500 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-amber-500" />
          </span>
          Хөгжүүлэгдэж байна
        </Badge>

        <div className="flex flex-col gap-2">
          {section && (
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              {section}
            </p>
          )}
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          {description && (
            <p className="mx-auto max-w-md text-sm/relaxed text-muted-foreground">
              {description}
            </p>
          )}
        </div>

        <p className="max-w-sm text-sm text-muted-foreground">
          Энэ хуудас удахгүй нээгдэнэ. Одоогоор бусад хэсгийг ашиглаж болно.
        </p>

        {backHref && (
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href={backHref} />}
          >
            <ArrowLeftIcon data-icon="inline-start" />
            Хянах самбар руу буцах
          </Button>
        )}
      </div>
    </div>
  )
}
