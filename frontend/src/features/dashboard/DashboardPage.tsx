import { useState } from "react"
import { useQueryClient } from "@tanstack/react-query"

import { PageHeader } from "@/components/shared/PageHeader"
import { LeadFormDialog } from "@/features/leads/components/LeadFormDialog"
import { KpiRow } from "@/features/dashboard/components/KpiRow"
import { LeadsOverTimeChart } from "@/features/dashboard/components/LeadsOverTimeChart"
import { PipelineFunnel } from "@/features/dashboard/components/PipelineFunnel"
import { QuickActions } from "@/features/dashboard/components/QuickActions"
import { RecentActivityList } from "@/features/dashboard/components/RecentActivityList"
import { SourceBreakdownChart } from "@/features/dashboard/components/SourceBreakdownChart"
import { useDashboardSummary } from "@/features/dashboard/hooks/useDashboardSummary"

export function DashboardPage() {
  const { data: summary, isLoading } = useDashboardSummary()
  const queryClient = useQueryClient()
  const [createOpen, setCreateOpen] = useState(false)

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Pipeline health and recent lead activity."
        actions={
          <QuickActions
            onCreate={() => setCreateOpen(true)}
            onRefresh={() => queryClient.invalidateQueries({ queryKey: ["dashboard", "summary"] })}
          />
        }
      />

      <div className="space-y-4">
        <KpiRow summary={summary} isLoading={isLoading} />

        <PipelineFunnel summary={summary} isLoading={isLoading} />

        <div className="grid gap-4 lg:grid-cols-2">
          <LeadsOverTimeChart summary={summary} isLoading={isLoading} />
          <SourceBreakdownChart summary={summary} isLoading={isLoading} />
        </div>

        <RecentActivityList summary={summary} isLoading={isLoading} />
      </div>

      <LeadFormDialog open={createOpen} onOpenChange={setCreateOpen} />
    </div>
  )
}
