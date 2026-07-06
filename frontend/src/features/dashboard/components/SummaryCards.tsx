import { CircleCheck, TrendingUp, Users, XCircle } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SkeletonCard } from "@/components/shared/SkeletonCard"
import { cn } from "@/lib/utils"
import type { DashboardSummary } from "@/features/dashboard/hooks/useDashboardSummary"

interface SummaryCardsProps {
  summary?: DashboardSummary
  isLoading: boolean
}

export function SummaryCards({ summary, isLoading }: SummaryCardsProps) {
  if (isLoading || !summary) {
    return (
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    )
  }

  const cards = [
    {
      label: "Total leads",
      value: summary.total,
      icon: Users,
      rail: "border-t-foreground/70",
    },
    {
      label: "New leads",
      value: summary.byStatus.NEW,
      icon: TrendingUp,
      rail: "border-t-status-new",
    },
    {
      label: "Qualified leads",
      value: summary.byStatus.QUALIFIED,
      icon: CircleCheck,
      rail: "border-t-status-qualified",
    },
    {
      label: "Lost leads",
      value: summary.byStatus.LOST,
      icon: XCircle,
      rail: "border-t-status-lost",
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.label} className={cn("border-t-2 pt-0", card.rail)}>
          <CardHeader className="flex-row items-center justify-between space-y-0 pt-5 pb-1">
            <CardTitle className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              {card.label}
            </CardTitle>
            <card.icon className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="font-display text-3xl font-medium tabular-nums">
              {card.value}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
