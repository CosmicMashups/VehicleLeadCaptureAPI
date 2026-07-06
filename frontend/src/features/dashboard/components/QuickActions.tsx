import { Plus, RefreshCcw } from "lucide-react"

import { Button } from "@/components/ui/button"
import { RoleGate } from "@/components/shared/RoleGate"
import { WRITE_ROLES } from "@/lib/constants"

export function QuickActions({
  onCreate,
  onRefresh,
}: {
  onCreate: () => void
  onRefresh: () => void
}) {
  return (
    <div className="flex items-center gap-2">
      <Button variant="outline" size="sm" onClick={onRefresh}>
        <RefreshCcw />
        Refresh Data
      </Button>
      <RoleGate allow={[...WRITE_ROLES]}>
        <Button size="sm" onClick={onCreate}>
          <Plus />
          Create Lead
        </Button>
      </RoleGate>
    </div>
  )
}
