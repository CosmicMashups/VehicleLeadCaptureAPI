import { useState } from "react"
import { useQueryClient } from "@tanstack/react-query"

import { PageHeader } from "@/components/shared/PageHeader"
import { LeadFormDialog } from "@/features/leads/components/LeadFormDialog"
import { LeadsOverTimeChart } from "@/features/dashboard/components/LeadsOverTimeChart"
import { QuickActions } from "@/features/dashboard/components/QuickActions"
import { RecentActivityList } from "@/features/dashboard/components/RecentActivityList"
import { SourceBreakdownChart } from "@/features/dashboard/components/SourceBreakdownChart"
import { StatusBreakdownChart } from "@/features/dashboard/components/StatusBreakdownChart"
import { SummaryCards } from "@/features/dashboard/components/SummaryCards"
import { useDashboardSummary } from "@/features/dashboard/hooks/useDashboardSummary"

export function DashboardPage() {
  const { data: summary, isLoading } = useDashboardSummary()
  const queryClient = useQueryClient()
  const [createOpen, setCreateOpen] = useState(false)

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Overview of your vehicle sales lead pipeline."
        actions={
          <QuickActions
            onCreate={() => setCreateOpen(true)}
            onRefresh={() => queryClient.invalidateQueries({ queryKey: ["dashboard", "summary"] })}
          />
        }
      />

      <div className="space-y-4">
        <SummaryCards summary={summary} isLoading={isLoading} />

        <div className="grid gap-4 lg:grid-cols-3">
          <StatusBreakdownChart summary={summary} isLoading={isLoading} />
          <SourceBreakdownChart summary={summary} isLoading={isLoading} />
          <LeadsOverTimeChart summary={summary} isLoading={isLoading} />
        </div>

        <RecentActivityList summary={summary} isLoading={isLoading} />
      </div>

      <LeadFormDialog open={createOpen} onOpenChange={setCreateOpen} />
    </div>
  )
}
