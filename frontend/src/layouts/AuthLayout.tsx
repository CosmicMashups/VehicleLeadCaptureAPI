import { Outlet } from "react-router-dom"
import { Car } from "lucide-react"

export function AuthLayout() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-muted/40 px-4">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex items-center justify-center gap-2">
          <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Car className="size-5" />
          </div>
          <span className="font-display text-lg font-medium tracking-tight">
            Vehicle Lead Capture
          </span>
        </div>
        <Outlet />
      </div>
    </div>
  )
}
