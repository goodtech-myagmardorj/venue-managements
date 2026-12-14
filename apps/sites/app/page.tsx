import { Button } from "@venue/ui/components/button"

export default function Page() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-2xl font-medium">Sites</h1>
      <p className="max-w-md text-muted-foreground">
        Merchant-уудын олон нийтийн сайт энд харагдана. Одоогоор хоосон.
      </p>
      <Button>packages/ui ажиллаж байна</Button>
    </main>
  )
}
