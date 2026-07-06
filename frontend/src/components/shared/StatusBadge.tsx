import { Badge } from "@/components/ui/badge"
import { STATUS_COLORS, STATUS_LABELS } from "@/lib/constants"
import { cn } from "@/lib/utils"
import type { LeadStatus } from "@/types/lead"

export function StatusBadge({
  status,
  className,
}: {
  status: LeadStatus
  className?: string
}) {
  const colors = STATUS_COLORS[status]

  return (
    <Badge
      variant="outline"
      className={cn(colors.bg, colors.text, colors.border, className)}
    >
      {STATUS_LABELS[status]}
    </Badge>
  )
}
