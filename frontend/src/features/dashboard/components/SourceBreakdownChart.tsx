import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SkeletonChart } from "@/components/shared/SkeletonCard"
import type { DashboardSummary } from "@/features/dashboard/hooks/useDashboardSummary"

export function SourceBreakdownChart({
  summary,
  isLoading,
}: {
  summary?: DashboardSummary
  isLoading: boolean
}) {
  if (isLoading || !summary) return <SkeletonChart />

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium">Leads by source</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={224}>
          <BarChart data={summary.bySource} layout="vertical" margin={{ left: 8 }}>
            <CartesianGrid horizontal={false} strokeDasharray="3 3" className="stroke-border" />
            <XAxis type="number" allowDecimals={false} tickLine={false} axisLine={false} fontSize={12} />
            <YAxis
              type="category"
              dataKey="source"
              tickLine={false}
              axisLine={false}
              fontSize={12}
              width={80}
            />
            <Tooltip cursor={{ fill: "var(--muted)" }} />
            <Bar dataKey="count" fill="var(--primary)" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
