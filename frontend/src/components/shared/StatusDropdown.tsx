import { cn } from "@/lib/utils"
import { StatusBadge } from "@/components/shared/StatusBadge"
import { RoleGate } from "@/components/shared/RoleGate"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useUpdateLeadStatus } from "@/features/leads/hooks/useUpdateLeadStatus"
import { LEAD_STATUSES } from "@/types/lead"
import { STATUS_LABELS, WRITE_ROLES } from "@/lib/constants"
import type { LeadStatus } from "@/types/lead"

export function StatusDropdown({
  leadId,
  status,
}: {
  leadId: string
  status: LeadStatus
}) {
  const { mutate, isPending } = useUpdateLeadStatus()

  return (
    <RoleGate
      allow={[...WRITE_ROLES]}
      fallback={<StatusBadge status={status} />}
    >
      <DropdownMenu>
        <DropdownMenuTrigger
          className={cn(
            "cursor-pointer rounded-md transition-opacity outline-none",
            isPending && "opacity-50",
          )}
        >
          <StatusBadge status={status} />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          {LEAD_STATUSES.filter((s) => s !== status).map((s) => (
            <DropdownMenuItem
              key={s}
              onClick={() => mutate({ id: leadId, status: s })}
            >
              {STATUS_LABELS[s]}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </RoleGate>
  )
}
