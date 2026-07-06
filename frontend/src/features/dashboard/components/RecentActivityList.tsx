import { History } from "lucide-react"
import { useNavigate } from "react-router-dom"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EmptyState } from "@/components/shared/EmptyState"
import { StatusBadge } from "@/components/shared/StatusBadge"
import { SkeletonTable } from "@/components/shared/SkeletonTable"
import { STATUS_COLORS } from "@/lib/constants"
import { formatRelative, fullName } from "@/lib/formatters"
import { cn } from "@/lib/utils"
import type { DashboardSummary } from "@/features/dashboard/hooks/useDashboardSummary"

export function RecentActivityList({
  summary,
  isLoading,
}: {
  summary?: DashboardSummary
  isLoading: boolean
}) {
  const navigate = useNavigate()

  return (
    <Card className="gap-4">
      <CardHeader>
        <CardTitle className="text-sm font-medium">Recent activity</CardTitle>
      </CardHeader>
      <CardContent className="px-0">
        {isLoading || !summary ? (
          <div className="px-6">
            <SkeletonTable rows={4} columns={3} />
          </div>
        ) : summary.recent.length === 0 ? (
          <div className="px-6">
            <EmptyState icon={History} title="No recent activity" />
          </div>
        ) : (
          <ul>
            {summary.recent.map((lead) => (
              <li
                key={lead.id}
                onClick={() => navigate(`/leads/${lead.id}`)}
                className={cn(
                  "flex cursor-pointer items-center justify-between gap-3 border-l-3 border-b px-6 py-3 text-sm transition-colors last:border-b-0 hover:bg-muted/50",
                  STATUS_COLORS[lead.status].rail,
                )}
              >
                <div className="min-w-0">
                  <p className="truncate font-medium">
                    {fullName(lead.firstName, lead.lastName)}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {lead.vehicleOfInterest} · {lead.source.name}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="tabular hidden text-[11px] text-muted-foreground sm:inline">
                    {formatRelative(lead.dateReceived)}
                  </span>
                  <StatusBadge status={lead.status} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
