import { Layers, TrendingDown, TrendingUp } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SkeletonCard } from "@/components/shared/SkeletonCard"
import { cn } from "@/lib/utils"
import type { DashboardSummary } from "@/features/dashboard/hooks/useDashboardSummary"

export function KpiRow({
  summary,
  isLoading,
}: {
  summary?: DashboardSummary
  isLoading: boolean
}) {
  if (isLoading || !summary) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    )
  }

  const total = summary.total || 1
  const qualifiedRate = (summary.byStatus.QUALIFIED / total) * 100
  const lostRate = (summary.byStatus.LOST / total) * 100

  const cards = [
    {
      label: "Total leads",
      value: summary.total.toString(),
      caption: "in the pipeline",
      icon: Layers,
      rail: "border-t-foreground/70",
    },
    {
      label: "Qualified rate",
      value: `${qualifiedRate.toFixed(0)}%`,
      caption: "of leads reach Qualified",
      icon: TrendingUp,
      rail: "border-t-status-qualified",
    },
    {
      label: "Lost rate",
      value: `${lostRate.toFixed(0)}%`,
      caption: "of leads are marked Lost",
      icon: TrendingDown,
      rail: "border-t-status-lost",
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {cards.map((card) => (
        <Card key={card.label} className={cn("gap-3 border-t-2 pt-0", card.rail)}>
          <CardHeader className="grid-cols-[1fr_auto] items-center gap-1.5 space-y-0 pt-5 pb-0">
            <CardTitle className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              {card.label}
            </CardTitle>
            <card.icon className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent className="pb-5">
            <p className="font-display text-3xl font-medium tabular-nums">
              {card.value}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">{card.caption}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
