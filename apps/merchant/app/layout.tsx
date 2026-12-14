import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"
import { NavigationProgress } from "@venue/shell/navigation-progress"
import { ThemeProvider } from "@venue/shell/theme-provider"
import { cn } from "@venue/ui/lib/utils"
import { TooltipProvider } from "@venue/ui/components/tooltip"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        geist.variable
      )}
    >
      <body>
        <ThemeProvider>
          <NavigationProgress />
          <TooltipProvider>{children}</TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
