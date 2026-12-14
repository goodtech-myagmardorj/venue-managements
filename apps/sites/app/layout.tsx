import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"
import { cn } from "@venue/ui/lib/utils"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

// Merchant-уудын олон нийтэд харагдах сайт (landing, дэлгүүр, заал захиалга).
// Дараа нь web builder-ийн JSON-оос хуудсыг энд render хийнэ.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        geist.variable
      )}
    >
      <body>{children}</body>
    </html>
  )
}
