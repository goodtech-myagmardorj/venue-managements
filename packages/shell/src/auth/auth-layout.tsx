import type { PropsWithChildren } from "react"

// Нэвтрэх, бүртгүүлэх хуудсуудын нийтлэг хүрээ: формыг дэлгэцийн голд байрлуулна.
export function AuthLayout({ children }: PropsWithChildren) {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-muted p-6 md:p-10">
      <div className="w-full max-w-sm">{children}</div>
    </div>
  )
}
