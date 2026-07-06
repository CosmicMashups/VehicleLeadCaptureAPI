import { History } from "lucide-react"
import { useNavigate } from "react-router-dom"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EmptyState } from "@/components/shared/EmptyState"
import { StatusBadge } from "@/components/shared/StatusBadge"
import { SkeletonTable } from "@/components/shared/SkeletonTable"
import { formatRelative, fullName } from "@/lib/formatters"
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
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium">Recent activity</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading || !summary ? (
          <SkeletonTable rows={4} columns={3} />
        ) : summary.recent.length === 0 ? (
          <EmptyState icon={History} title="No recent activity" />
        ) : (
          <ul className="divide-y">
            {summary.recent.map((lead) => (
              <li
                key={lead.id}
                className="flex cursor-pointer items-center justify-between gap-3 py-2.5 text-sm hover:opacity-80"
                onClick={() => navigate(`/leads/${lead.id}`)}
              >
                <div className="min-w-0">
                  <p className="truncate font-medium">
                    {fullName(lead.firstName, lead.lastName)}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {lead.vehicleOfInterest} · {formatRelative(lead.dateReceived)}
                  </p>
                </div>
                <StatusBadge status={lead.status} />
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
