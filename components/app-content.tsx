import { PropsWithChildren } from "react"

export default function AppContent({ children }: PropsWithChildren) {
  return <div className="flex flex-1">{children}</div>
}
