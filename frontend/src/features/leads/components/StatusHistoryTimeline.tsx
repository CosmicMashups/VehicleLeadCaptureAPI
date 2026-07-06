import { History } from "lucide-react"

import { EmptyState } from "@/components/shared/EmptyState"
import { StatusBadge } from "@/components/shared/StatusBadge"
import { STATUS_COLORS } from "@/lib/constants"
import { formatDateTime, formatRelative } from "@/lib/formatters"
import { cn } from "@/lib/utils"
import type { StatusHistoryEntry } from "@/types/lead"

export function StatusHistoryTimeline({
  history,
}: {
  history: StatusHistoryEntry[]
}) {
  if (history.length === 0) {
    return (
      <EmptyState
        icon={History}
        title="No status history"
        description="Status changes for this lead will appear here."
      />
    )
  }

  return (
    <ol className="relative space-y-6 border-l pl-6">
      {history.map((entry) => (
        <li key={entry.id} className="relative">
          <span
            className={cn(
              "absolute top-1 -left-[29px] size-2.5 rounded-full",
              STATUS_COLORS[entry.toStatus].dot,
            )}
          />
          <div className="flex flex-wrap items-center gap-2 text-sm">
            {entry.fromStatus ? (
              <>
                <StatusBadge status={entry.fromStatus} />
                <span className="text-muted-foreground">→</span>
                <StatusBadge status={entry.toStatus} />
              </>
            ) : (
              <span className="font-medium">Lead created</span>
            )}
          </div>
          <p
            className="tabular mt-1 text-[11px] text-muted-foreground"
            title={formatDateTime(entry.createdAt)}
          >
            {formatRelative(entry.createdAt)}
          </p>
        </li>
      ))}
    </ol>
  )
}
