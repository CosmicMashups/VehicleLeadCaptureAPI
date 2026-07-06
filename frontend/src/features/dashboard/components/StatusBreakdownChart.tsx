import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SkeletonChart } from "@/components/shared/SkeletonCard"
import { STATUS_HEX, STATUS_LABELS } from "@/lib/constants"
import type { DashboardSummary } from "@/features/dashboard/hooks/useDashboardSummary"

export function StatusBreakdownChart({
  summary,
  isLoading,
}: {
  summary?: DashboardSummary
  isLoading: boolean
}) {
  if (isLoading || !summary) return <SkeletonChart />

  const data = (Object.keys(summary.byStatus) as (keyof typeof summary.byStatus)[]).map(
    (status) => ({
      status: STATUS_LABELS[status],
      count: summary.byStatus[status],
      fill: STATUS_HEX[status],
    }),
  )

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium">Leads by status</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={224}>
          <BarChart data={data}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" className="stroke-border" />
            <XAxis dataKey="status" tickLine={false} axisLine={false} fontSize={12} />
            <YAxis allowDecimals={false} tickLine={false} axisLine={false} fontSize={12} width={28} />
            <Tooltip cursor={{ fill: "var(--muted)" }} />
            <Bar dataKey="count" radius={[4, 4, 0, 0]}>
              {data.map((entry) => (
                <Cell key={entry.status} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
