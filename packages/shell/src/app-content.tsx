import { PropsWithChildren } from "react"

export function AppContent({ children }: PropsWithChildren) {
  return <div className="flex flex-1">{children}</div>
}
