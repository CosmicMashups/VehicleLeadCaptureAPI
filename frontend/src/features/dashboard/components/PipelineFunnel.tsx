import { ChevronRight } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SkeletonChart } from "@/components/shared/SkeletonCard"
import { STATUS_COLORS, STATUS_LABELS } from "@/lib/constants"
import { cn } from "@/lib/utils"
import { LEAD_STATUSES } from "@/types/lead"
import type { DashboardSummary } from "@/features/dashboard/hooks/useDashboardSummary"

const ACTIVE_STAGES = LEAD_STATUSES.filter((s) => s !== "LOST")

/**
 * The pipeline funnel is the dashboard's thesis: a lead moves left to right
 * through New -> Contacted -> Qualified -> Follow-Up. Lost is a real outcome
 * but not a "later" pipeline stage a lead necessarily passes through last, so
 * it's set apart rather than chained onto the end of the flow.
 */
export function PipelineFunnel({
  summary,
  isLoading,
}: {
  summary?: DashboardSummary
  isLoading: boolean
}) {
  if (isLoading || !summary) return <SkeletonChart />

  const total = summary.total || 1

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium">Pipeline</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex h-2 overflow-hidden rounded-full bg-muted">
          {LEAD_STATUSES.map((status, i) => {
            const share = summary.byStatus[status] / total
            if (share === 0) return null
            return (
              <div
                key={status}
                style={{ width: `${share * 100}%` }}
                className={cn(
                  STATUS_COLORS[status].dot,
                  i > 0 && "border-l-2 border-l-background",
                )}
              />
            )
          })}
        </div>

        <div className="mt-6 flex min-w-0 flex-col gap-0 sm:flex-row sm:items-stretch sm:gap-0">
          {ACTIVE_STAGES.map((status, i) => (
            <div key={status} className="flex min-w-0 flex-1 items-stretch">
              <div
                className={cn(
                  "min-w-0 flex-1 border-t-2 px-3 py-3 first:pl-0",
                  STATUS_COLORS[status].top,
                )}
              >
                <p className="truncate font-mono text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                  {STATUS_LABELS[status]}
                </p>
                <p className="font-display mt-1 text-2xl font-medium tabular-nums">
                  {summary.byStatus[status]}
                </p>
                <p className="tabular mt-0.5 truncate text-[11px] text-muted-foreground">
                  {((summary.byStatus[status] / total) * 100).toFixed(0)}% of pipeline
                </p>
              </div>
              {i < ACTIVE_STAGES.length - 1 && (
                <ChevronRight className="mt-3 hidden size-4 shrink-0 self-start text-muted-foreground/40 sm:block" />
              )}
            </div>
          ))}

          <div className="mt-3 min-w-0 shrink-0 border-t-2 border-dashed pt-3 sm:mt-0 sm:ml-6 sm:w-36 sm:border-t-0 sm:border-l sm:border-dashed sm:pt-0 sm:pl-6">
            <p
              className={cn(
                "font-mono text-[11px] font-medium tracking-wide uppercase",
                STATUS_COLORS.LOST.text,
              )}
            >
              {STATUS_LABELS.LOST} · exited
            </p>
            <p className="font-display mt-1 text-2xl font-medium tabular-nums">
              {summary.byStatus.LOST}
            </p>
            <p className="tabular mt-0.5 text-[11px] text-muted-foreground">
              {((summary.byStatus.LOST / total) * 100).toFixed(0)}% of pipeline
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
