"use client"

import { Button } from "@/components/ui/button"
import { redirect } from "next/navigation"

export default function Page() {
  return (
    <div className="flex min-h-svh p-6">
      <div className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
        <div>
          <h1 className="font-medium">Project ready!</h1>
          <p>You may now add components and start building.</p>
          <p>We&apos;ve already added the button component for you.</p>
          <div className="flex gap-2">
            <Button
              onClick={() => {
                redirect("/merchant/dashboard")
              }}
              className="mt-2"
            >
              Merchant
            </Button>
            <Button
              onClick={() => {
                redirect("/admin/dashboard")
              }}
              className="mt-2"
            >
              Admin
            </Button>
          </div>
        </div>
        <div className="font-mono text-xs text-muted-foreground">
          (Press <kbd>d</kbd> to toggle dark mode)
        </div>
      </div>
    </div>
  )
}
